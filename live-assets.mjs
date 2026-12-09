import {storage} from './asset-storage.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash,timingSafeEqual,randomUUID} from 'node:crypto';
import {catalog,validJPEG} from './ai-assets.mjs';
import {categories} from './game.mjs';
const base=path.join(process.cwd(),'.live-cache'),artBase=path.join(process.cwd(),'.ai-cache'),secret=process.env.DR_WORKER_KEY||'';
let autoHeartbeat=0;
const heartbeat=new Map(),starters=new Map(catalog.filter(x=>x.kind==='background').map(x=>[x.category,x])),approved=new Map(Object.entries(categories).map(([n,c])=>[n,new Map(c.items.map(x=>[x[0],x]))]));
const digest=s=>createHash('sha256').update(s).digest('hex').slice(0,32);
const file=id=>path.join(base,id+'.jpg');
const exists=async f=>{try{await fs.access(f);return true;}catch{return false;}};
const authorized=req=>{const a=Buffer.from(req.headers.authorization||''),b=Buffer.from('Bearer '+secret);return secret.length>=32&&a.length===b.length&&timingSafeEqual(a,b);};
function reply(res,status,data){res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));}
export function liveJobs(r){
 const world=r.customTemplate||r.category;
 if(!approved.has(world)||r.phase==='lobby')return [];
 const starter=starters.get(world),valid=approved.get(world),out=new Map();
 for(const p of r.players){let names=[],previous=null;for(const i of p.items.slice(0,5)){const x=valid.get(i.name);if(!x)break;names.push(x[0]);const signature=JSON.stringify([world,...names]),id=digest('live-v1:'+signature);out.set(id,{id,signature,world,kind:'edit',name:x[0],description:x[1],art:x[2],items:[...names],depth:names.length,reference:previous?'/api/live/image/'+previous:'/api/ai/image/'+starter.id,starter,previous});previous=id;}}
 return [...out.values()].sort((a,b)=>a.depth-b.depth);
}
async function starterReady(id){return await exists(path.join(artBase,id+'.jpg'))||await exists(path.join(artBase,id+'.png'))||!!(await storage.get('static',id));}
async function liveReady(id){return await exists(file(id))||!!(await storage.get('live',id));}
async function trim(){let files=(await fs.readdir(base)).filter(x=>/^[a-f0-9]{32}\.jpg$/.test(x));if(files.length<=500)return;let sorted=await Promise.all(files.map(async n=>({n,t:(await fs.stat(path.join(base,n))).mtimeMs})));sorted.sort((a,b)=>a.t-b.t);for(const x of sorted.slice(0,files.length-500))await fs.rm(path.join(base,x.n),{force:true});}
export async function liveRoute(req,res,u,rooms){
 if(!u.pathname.startsWith('/api/live/'))return false;
 const m=u.pathname.match(/^\/api\/live\/image\/([a-f0-9]{32})$/);
 if(m&&req.method==='GET'){try{let b;try{b=await fs.readFile(file(m[1]));}catch(e){if(e.code!=='ENOENT')throw e;const remote=await storage.read('live',m[1]);if(!remote)throw e;b=remote.bytes;}res.writeHead(200,{'Content-Type':'image/jpeg','Cache-Control':'public,max-age=3600','X-Content-Type-Options':'nosniff'});res.end(b);}catch{reply(res,404,{error:'Render not yet available'});}return true;}
 const code=u.searchParams.get('code')||'',r=rooms.get(code);
 if(req.method==='GET'&&u.pathname==='/api/live/status'){
  if(!r||!r.players.some(p=>p.id===u.searchParams.get('id'))){reply(res,404,{error:'Room unavailable'});return true;}
  const jobs=liveJobs(r),available=[];for(const job of jobs)if(await liveReady(job.id))available.push({signature:job.signature,id:job.id});
  const starter=starters.get(r.customTemplate||r.category);const missingStarter=!!starter&&r.phase!=='lobby'&&!await starterReady(starter.id);reply(res,200,{match:r.match,active:Math.max(autoHeartbeat,heartbeat.get(code)||0)>Date.now()-300000,ready:available,pending:jobs.length-available.length+Number(missingStarter)});return true;
 }
 if(!authorized(req)){reply(res,401,{error:'Worker authentication required'});return true;}
 if(req.method==='GET'&&u.pathname==='/api/live/auto-next'){
  autoHeartbeat=Date.now();
  const active=[...rooms.values()].filter(r=>r.phase!=='lobby'&&r.updated>Date.now()-1800000).sort((a,b)=>b.updated-a.updated).slice(0,20);
  // Interleave rooms by purchase depth; never accept a prompt or arbitrary URL from a player.
  for(const r of active){const starter=starters.get(r.customTemplate||r.category);if(starter&&!await starterReady(starter.id)){reply(res,200,{code:r.code,match:r.match,job:{...starter,kind:'background'}});return true;}}
  const candidates=active.flatMap(r=>liveJobs(r).map(job=>({job,code:r.code,match:r.match}))).sort((a,b)=>a.job.depth-b.job.depth);
  for(const x of candidates){let j=x.job;if(await liveReady(j.id))continue;
   if(j.previous&&!await liveReady(j.previous))continue;
   if(!j.previous&&!await starterReady(j.starter.id)){reply(res,200,{...x,job:{...j.starter,kind:'background'}});return true;}
   reply(res,200,x);return true;
  }
  reply(res,200,{job:null,rooms:active.length});return true;
 }
 if(!r){reply(res,404,{error:'Room not found; create an online room first'});return true;}
 heartbeat.set(code,Date.now());for(const [k,v] of heartbeat)if(v<Date.now()-1800000||!rooms.has(k))heartbeat.delete(k);
 const jobs=liveJobs(r);
 if(req.method==='GET'&&u.pathname==='/api/live/next'){
  for(const j of jobs){if(await liveReady(j.id))continue;
   if(j.previous&&!await liveReady(j.previous))continue;
   if(!j.previous&&!await starterReady(j.starter.id)){reply(res,200,{job:{...j.starter,kind:'background'},match:r.match});return true;}
   reply(res,200,{job:j,match:r.match});return true;
  }reply(res,200,{job:null,match:r.match,phase:r.phase});return true;
 }
 if(m&&req.method==='PUT'){
  if(String(r.match)!==u.searchParams.get('match')||!jobs.some(j=>j.id===m[1])){reply(res,409,{error:'This build is no longer part of the current match'});return true;}
  if(req.headers['content-type']!=='image/jpeg'){reply(res,415,{error:'JPEG required'});return true;}
  let chunks=[],len=0;for await(const chunk of req){len+=chunk.length;if(len>350*1024){reply(res,413,{error:'Image too large'});return true;}chunks.push(chunk);}
  const b=Buffer.concat(chunks);if(!validJPEG(b)){reply(res,400,{error:'Invalid JPEG'});return true;}
  try{await storage.put('live',m[1],b,'image/jpeg');}catch(e){reply(res,503,{error:'Persistent storage unavailable; keep local copy and retry'});return true;}await fs.mkdir(base,{recursive:true});let f=file(m[1]),tmp=f+'.'+randomUUID()+'.tmp';await fs.writeFile(tmp,b);await fs.rename(tmp,f);await trim();reply(res,200,{ok:true,persistent:storage.enabled});return true;
 }
 reply(res,404,{error:'Not found'});return true;
}

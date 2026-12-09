import {createHash} from 'node:crypto';
const prefix='draft-royale-v1/';
export function createStorage(connection,send=fetch){
 const data=new Map();let loaded=0,pending=null,retryAfter=0,lastError='';let config=null;
 if(connection){
  let url;try{url=new URL(connection.trim().replace(/^CLOUDINARY_URL=/,'').replace(/^['"]|['"]$/g,''));}catch{throw Error('Invalid CLOUDINARY_URL format');}
  if(url.protocol!=='cloudinary:'||!url.username||!url.password||!/^[a-z0-9_-]+$/i.test(url.hostname)||url.pathname&&url.pathname!=='/')throw Error('Invalid CLOUDINARY_URL');
  config={cloud:url.hostname,key:decodeURIComponent(url.username),secret:decodeURIComponent(url.password)};
 }
 const valid=(kind,id)=>kind==='static'?/^[a-f0-9]{24}$/.test(id):kind==='live'&&/^[a-f0-9]{32}$/.test(id);
 const keyOf=(kind,id)=>{if(!valid(kind,id))throw Error('Invalid asset ID');return prefix+kind+'/'+id;};
 const endpoint=config?'https://api.cloudinary.com/v1_1/'+config.cloud:'';
 function delivery(k,fmt,version){return 'https://res.cloudinary.com/'+config.cloud+'/image/upload/'+(Number.isSafeInteger(version)&&version>0?'v'+version+'/':'')+k+'.'+fmt;}
 async function refresh(){
  if(!config||loaded&&Date.now()-loaded<600000)return;if(pending)return pending;if(Date.now()<retryAfter)throw Error(lastError);
  pending=(async()=>{let cursor='',seen=new Set();let next=new Map();
   do{let query=new URLSearchParams({prefix,max_results:'500'});if(cursor)query.set('next_cursor',cursor);
    const res=await send(endpoint+'/resources/image/upload?'+query,{headers:{Authorization:'Basic '+Buffer.from(config.key+':'+config.secret).toString('base64')},signal:AbortSignal.timeout(30000)});
    if(!res.ok)throw Error('Cloud asset index unavailable ('+res.status+')');
    const body=await res.json();
    for(const x of body.resources||[]){let m=String(x.public_id).match(/^draft-royale-v1\/(static|live)\/([a-f0-9]+)$/);if(m&&valid(m[1],m[2])&&['png','jpg','jpeg'].includes(x.format))next.set(x.public_id,{format:x.format,url:delivery(x.public_id,x.format,x.version)});}
    cursor=body.next_cursor||'';if(cursor&&seen.has(cursor))throw Error('Repeated cloud asset cursor');seen.add(cursor);
   }while(cursor&&seen.size<200);
   if(cursor)throw Error('Cloud index exceeds supported size');
   for(const [k,v] of data)if(v.uploadedAt&&v.uploadedAt>Date.now()-600000)next.set(k,v);
   data.clear();for(const [k,v] of next)data.set(k,v);loaded=Date.now();
  })();try{await pending;lastError='';}catch(e){lastError=/^Cloud asset index unavailable \(\d{3}\)$/.test(e.message)?e.message:'Cloud asset index request failed';retryAfter=Date.now()+60000;throw Error(lastError);}finally{pending=null;}
 }
 async function list(kind){if(!config)return [];try{await refresh();}catch{}return [...data.keys()].filter(k=>k.startsWith(prefix+kind+'/')).map(k=>k.split('/').at(-1));}
 async function get(kind,id){if(!config)return null;try{await refresh();}catch{}return data.get(keyOf(kind,id))||null;}
 async function put(kind,id,bytes,mime){
  if(!config)return false;const k=keyOf(kind,id);await refresh();if(data.has(k))return true;
  const fields={overwrite:'false',public_id:k,timestamp:String(Math.floor(Date.now()/1000))};
  const signature=createHash('sha256').update(Object.keys(fields).sort().map(x=>x+'='+fields[x]).join('&')+config.secret).digest('hex');
  const form=new FormData();for(const [n,v] of Object.entries(fields))form.set(n,v);form.set('api_key',config.key);form.set('signature',signature);form.set('file',new Blob([bytes],{type:mime}),id+(mime==='image/png'?'.png':'.jpg'));
  const res=await send(endpoint+'/image/upload',{method:'POST',body:form,signal:AbortSignal.timeout(60000)});
  if(!res.ok)throw Error('Cloud asset upload failed ('+res.status+')');
  const x=await res.json();if(x.public_id!==k||!['png','jpg','jpeg'].includes(x.format))throw Error('Unexpected cloud asset response');
  data.set(k,{format:x.format,url:delivery(k,x.format,x.version),uploadedAt:Date.now()});return true;
 }
 async function read(kind,id){
  const entry=await get(kind,id);if(!entry)return null;
  const res=await send(entry.url,{signal:AbortSignal.timeout(30000)});
  if(!res.ok)throw Error('Cloud image unavailable ('+res.status+')');
  const type=entry.format==='png'?'image/png':'image/jpeg';
  const len=Number(res.headers.get('content-length'));if(len>5*1024*1024)throw Error('Cloud image exceeds size limit');
  const bytes=Buffer.from(await res.arrayBuffer());if(bytes.length>5*1024*1024)throw Error('Cloud image exceeds size limit');
  return {bytes,type};
 }
 async function verify(){if(!config)return false;await refresh();return true;}
 return {enabled:!!config,list,get,put,read,verify,ready:()=>!!config&&!!loaded&&!lastError};
}
export const storage=createStorage(process.env.CLOUDINARY_URL||'');

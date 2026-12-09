import {newRoom,player,act,isDraft,isSecret,isDisaster,roundMode,bidCap,availablePrices} from './game.mjs';
import {randomBytes} from 'node:crypto';
export function createDeviceRoom(code,id,name,friend,category,mode,settings,deviceMode,difficulty){
 if(!['local','solo'].includes(deviceMode))throw Error('Invalid device mode.');
 const r=newRoom(code,category,player(id,name),10,mode);
 r.deviceMode=deviceMode;
 r.players.push({...player(randomBytes(24).toString('hex'),deviceMode==='solo'?'Draft CPU':friend),cpu:deviceMode==='solo',difficulty:['easy','normal','hard'].includes(difficulty)?difficulty:'normal'});
 act(r,id,'configure',{...settings,category,mode:r.mode});
 act(r,id,'start');return r;
}
export function deviceAction(r,id,action,value){
 if(!r.deviceMode||id!==r.host)throw Error('Only the device owner can control this game.');
 if(action==='again'){if(r.phase!=='finished')throw Error('Finish the game first.');act(r,id,'reset');return act(r,id,'start');}
 if(!['start','next','reset','configure','bid','pass','pick','ban','reroll','audienceVote'].includes(action))throw Error('Invalid device action.');
 if(action==='audienceVote'){if(r.phase!=='finished'||r.mode!=='audience')throw Error('Voting is available after an Audience Choice draft.');let seat=Number(value);if(!Number.isInteger(seat)||!r.players[seat]||r.ballots.length>=8)throw Error('Invalid vote or local audience limit reached.');r.ballots.push({local:true,seat});r.updated=Date.now();return r;}
 const turnAction=['bid','pass','pick','ban','reroll'].includes(action),actor=turnAction?r.players[r.turn]:r.players.find(p=>p.id===id);
 if(!actor||actor.cpu)throw Error('CPU is choosing.');
 return act(r,actor.id,action,value);
}
export function deviceCpuTurn(r){
 if(r.deviceMode!=='solo'||!['auction','draft'].includes(r.phase)||!r.players[r.turn]?.cpu)return false;
 const bot=r.players[r.turn];
 if(isDraft(r)){
  const opts=r.draftDeck[r.index].filter(o=>availablePrices(r,bot).includes(o.offerPrice));
  if(!opts.length)return false;
  const ranked=opts.map(o=>{let q=r.mode==='blinddraft'?15:o.style+o.utility+o.wow;if(isDisaster(r))q=33-q;return {o,s:q-o.offerPrice*(r.mode==='bargain'?3:1.5)+Math.random()*(bot.difficulty==='hard'?1:bot.difficulty==='easy'?15:6)};}).sort((a,b)=>b.s-a.s);
  act(r,bot.id,'pick',ranked[0].o.offerPrice);
 }else{
  const o=r.deck[r.index];let q=roundMode(r)==='blind'?.55:(o.style+o.utility+o.wow)/30;if(isDisaster(r))q=1-q;
  const target=Math.min(bidCap(r,bot),Math.max(0,Math.floor((bot.budget/Math.max(1,5-bot.items.length))*(.3+q)+(bot.difficulty==='hard'?1:0))));
  if(isSecret(r))act(r,bot.id,'bid',target);else if(r.bid+1<=target)act(r,bot.id,'bid',roundMode(r)==='quick'?o.offerPrice:r.bid+1);else act(r,bot.id,'pass');
 }
 return true;
}

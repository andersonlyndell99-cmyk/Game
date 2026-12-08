const categories = {
  'Dream Bedroom': {icon:'🛏️', subtitle:'Build the ultimate place to crash.', items:[
    ['Zero Gravity Bed','A floating bed with adjustable comfort.','bed',9,9,8,'No hidden downside.'],
    ['Legendary Gaming Setup','Triple screens, a dream PC and ambient lighting.','pc',10,8,9,'The RGB lights can get distracting.'],
    ['Ocean Window','A panoramic window overlooking turquoise waves.','window',10,6,10,'Glare on sunny afternoons.'],
    ['Cloud Couch','A ridiculously soft modular sofa.','sofa',8,8,8,'Takes up a little extra space.'],
    ['The Infinite Wardrobe','An elegant closet with room for everything.','closet',7,10,8,'No hidden downside.'],
    ['The Alarm From Hell','An alarm clock that sings loudly at random.','clock',2,2,1,'Even weekends are not safe from the noise.'],
    ['Mini Cinema','A projector, surround sound and a huge screen.','screen',9,8,9,'Needs a dark room.'],
    ['Living Wall','A lush wall of indoor plants and warm lights.','plant',9,7,9,'Needs regular watering.'],
    ['Cardboard Throne','A questionable chair made entirely of boxes.','box',2,2,3,'Uncomfortable after five minutes.'],
    ['Midnight Snack Bar','A compact fridge and countertop snack station.','fridge',7,9,7,'It hums a little at night.'],
    ['Starfield Ceiling','A ceiling that mimics the night sky.','stars',10,6,10,'No hidden downside.'],
    ['The Endless Carpet','A rug that is always slightly damp.','rug',1,1,2,'The smell is impossible to ignore.'],
    ['Soundproof Studio','A quiet music nook with acoustic panels.','music',8,9,9,'Uses part of the room.'],
    ['Crystal Chandelier','A dramatic piece of sculptural lighting.','light',10,5,8,'A bit too bright sometimes.'] ]},
  'Dream Backyard': {icon:'🌴', subtitle:'Turn an empty yard into a paradise.', items:[
    ['Infinity Pool','A turquoise pool blending into the horizon.','pool',10,9,10,'Needs maintenance.'],
    ['Floating Garden','An airy arrangement of lush plants.','plant',9,8,10,'Needs watering.'],
    ['Outdoor Cinema','A huge outdoor screen under the stars.','screen',9,8,9,'Rain spoils movie night.'],
    ['The Mosquito Magnet','A decorative fountain that attracts bugs.','fountain',2,2,3,'The mosquitoes are relentless.'],
    ['Luxury Cabana','A shaded lounge with plush seating.','sofa',9,9,8,'No hidden downside.'],
    ['Pizza Pavilion','A cozy outdoor cooking and dining space.','kitchen',8,10,8,'Requires cleanup.'],
    ['Private Lagoon','A tranquil pond with stepping stones.','pool',10,7,10,'No hidden downside.'],
    ['Tiny Patch of Gravel','Just a patch of ordinary gravel.','rug',1,2,1,'Not much to do here.'],
    ['Neon Arcade','A sheltered retro game nook.','pc',8,9,8,'Needs electricity.'],
    ['Treehouse Retreat','A cozy elevated reading nook.','house',9,8,10,'Limited space.'],
    ['Starlight Pergola','A dreamy canopy with string lights.','stars',10,8,10,'No hidden downside.'],
    ['The Crooked Shed','A shed that leans and has a squeaky door.','house',2,3,2,'Storage is limited.'],
    ['Zen Water Garden','A peaceful fountain and stone garden.','fountain',9,8,9,'Needs cleaning.'],
    ['Volleyball Court','A beautiful private sand court.','court',8,10,9,'Sand gets everywhere.']]},
  'Superhero': {icon:'✨', subtitle:'Design a fictional hero with extraordinary gifts.',items:[
    ['Astral Flight','Glide through the skies with a shimmering aura.','wing',10,9,10,'Cloudy skies slightly disrupt navigation.'],
    ['The Cosmic Healer','Restore fictional worlds and protect allies.','heart',8,10,10,'Needs time to recharge.'],
    ['Neon Armor','A luminous suit with an iconic silhouette.','armor',10,8,9,'Hard to blend into a crowd.'],
    ['The Squeaky Cape','An otherwise normal cape that squeaks.','cape',2,2,3,'No dramatic entrances.'],
    ['Portal Weaving','Create portals for travel and exploration.','portal',10,10,10,'Destinations must be familiar.'],
    ['Gravity Ballet','Gracefully float objects and move through space.','orb',9,9,10,'Concentration is required.'],
    ['Infinite Snack Pocket','Always have a snack on hand.','box',5,6,7,'Only one flavor at a time.'],
    ['The Glitter Curse','Uncontrollable glitter trails everywhere.','stars',4,2,3,'Impossible to stay tidy.'],
    ['Ocean Chorus','Speak with fantastical sea creatures.','wave',9,7,10,'Limited away from the ocean.'],
    ['Crystal Vision','See hidden paths through magical landscapes.','gem',9,9,9,'Bright lights cause interference.'],
    ['Pocket Dimension','A tiny peaceful sanctuary on demand.','portal',9,10,9,'Guests can only stay briefly.'],
    ['The Endless Monologue','A tendency to narrate everything out loud.','music',2,1,2,'Quiet moments become rare.'],
    ['Solar Radiance','Glow like a miniature sun and illuminate worlds.','light',10,8,10,'Dimmer at night.'],
    ['The Empathy Spectrum','Understand feelings and help people cooperate.','heart',8,10,9,'Needs occasional quiet time.']]},
  'Outfit':{icon:'👟',subtitle:'Curate a legendary look.',items:[
    ['Obsidian Sneakers','Sleek black sneakers with metallic details.','shoe',10,9,9,'No hidden downside.'],
    ['Legendary Cargos','Tailored cargo pants with clever details.','pants',9,10,9,'Lots of pockets to organize.'],
    ['Eclipse Hoodie','A premium oversized midnight hoodie.','hoodie',10,9,9,'Warm in summer.'],
    ['Inflatable Sombrero','An enormous inflatable novelty hat.','hat',2,1,3,'Does not fit through some doors.'],
    ['Timeless Watch','A refined silver watch with a clean dial.','clock',10,8,8,'No hidden downside.'],
    ['Midnight Heirloom','A beautiful sculptural necklace.','gem',9,8,9,'Delicate finish.'],
    ['Phantom Backpack','A minimal structured daypack.','closet',8,10,8,'No hidden downside.'],
    ['The Walking Disco','A wildly reflective jacket.','stars',4,3,5,'Reflects everything.'],
    ['Cloud Jacket','A soft ivory jacket with clean lines.','hoodie',9,9,9,'Shows dirt easily.'],
    ['Forbidden Boots','Clunky oversized novelty boots.','shoe',2,2,3,'Hard to walk comfortably.'],
    ['Silk Scarf','A patterned scarf with rich colors.','cape',8,8,9,'Needs gentle care.'],
    ['The Human Billboard','A shirt covered in fictional advertisements.','hoodie',2,3,2,'Very busy design.'],
    ['Studio Sunglasses','Angular statement sunglasses.','gem',9,8,9,'Not great indoors.'],
    ['Tailored Trousers','Classic trousers with an elegant drape.','pants',9,10,9,'No hidden downside.']]}
};

Object.assign(categories, {
'Monster':{icon:'👾',subtitle:'Build a wonderfully weird fictional creature.',items:[
['Astral Wings','Shimmering butterfly-like wings.','wing',10,8,10,'Too wide for tiny doors.'],['Crystal Crown','A cluster of glowing crystals.','gem',9,8,9,'Difficult to wear a hat.'],['Cosmic Shell','A sturdy iridescent shell.','armor',9,9,10,'Quite bulky.'],['The Shabby Cape','A tiny dusty cape.','cape',2,2,3,'Constantly needs washing.'],['Orbiting Moon','A magical moon that follows the creature.','orb',10,8,10,'Blocks the view sometimes.'],['The Unfortunate Cardboard Box','An awkward box that sticks around.','box',1,2,2,'Not very stylish.'],['Pocket Portal','A little portal to a peaceful garden.','portal',10,10,9,'Closes unexpectedly.'],['Glitter Cloud','A cloud of magical glitter.','stars',5,3,5,'Gets everywhere.'],['Solar Halo','A tiny glowing halo.','light',9,8,9,'Bright at bedtime.'],['Empathy Crystal','A luminous heart-shaped emblem.','heart',8,10,9,'Needs quiet time.'],['Prismatic Fins','Colorful fins.','wing',8,7,8,'Awkward on dry land.'],['The Tattered Mantle','A comically old blanket.','cape',2,3,2,'Never matches anything.']]},
'Sandwich':{icon:'🥪',subtitle:'Build the best or weirdest sandwich.',items:[
['Aged Cheddar','Rich, melty aged cheese.','cheese',9,9,8,'Strong flavor.'],['Garden Lettuce','Fresh crisp lettuce.','lettuce',8,9,7,'Wilts if left out.'],['Heirloom Tomatoes','Juicy red tomatoes.','tomato',9,9,8,'A little messy.'],['Smash Burger Patty','A savory grilled patty.','patty',10,10,9,'Needs a napkin.'],['Dill Pickles','Crunchy tangy pickles.','pickle',8,8,8,'Not for everyone.'],['Mystery Sauce','An odd sauce with a surprising taste.','sauce',3,2,3,'Unpredictable.'],['Sunny Egg','A delicious cooked egg.','egg',9,9,8,'Messy yolk.'],['Maple Bacon','Crispy smoky bacon.','bacon',10,9,9,'Crumbly.'],['Raw Onion Mountain','Way too much onion.','onion',2,2,3,'Strong aftertaste.'],['Extra Bread','Another thick slice of bread.','bread',3,3,2,'Too much bread.'],['Strawberry Ice Cream','A scoop of dessert inside the sandwich.','icecream',4,2,6,'Melts everywhere.'],['Golden Fries','Crispy waffle fries.','fries',8,8,9,'Adds crunch.']]}
});
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b;}
function deckFor(category,rounds){let base=categories[category]?.items;if(!base){base=[['The Crown Jewel','A spectacular centerpiece for your '+category+'.','gem',10,10,10,'No hidden downside.'],['The Essential','A practical, elegant addition.','box',8,10,8,'No hidden downside.'],['The Glitch','A peculiar addition that rarely works as intended.','orb',2,2,3,'Unpredictable behavior.'],['The Dream Upgrade','A premium upgrade with a gorgeous finish.','stars',10,8,9,'Requires extra care.'],['The Unexpected Treasure','A charming little surprise.','heart',8,9,8,'No hidden downside.'],['The Awkward Addition','A mismatched object that looks out of place.','rug',2,3,2,'Hard to integrate.'],['The Collector’s Edition','A beautifully crafted limited edition.','gem',9,8,10,'Delicate.'],['The Midnight Edition','A sleek dramatic variation.','portal',9,8,9,'No hidden downside.'],['The Impossible Bargain','A plain but useful addition.','box',6,9,6,'No hidden downside.'],['The Unfortunate Upgrade','A very impractical novelty.','clock',1,2,3,'Annoying sound.']];}let result=[];while(result.length<rounds){result.push(...shuffle(base));}return result.slice(0,rounds).map((a,i)=>({id:i,name:a[0],description:a[1],art:a[2],style:a[3],utility:a[4],wow:a[5],drawback:a[6]}));}
function newRoom(code,category,host,rounds=10){return {code,category,host:host.id,players:[host],phase:'lobby',rounds,deck:[],index:0,bid:-1,leader:null,passed:[],history:[],turn:0,updated:Date.now()};}
function player(id,name){return {id,name,budget:20,items:[]};}
function eligible(r,p){return p.items.length<5 && p.budget>=0 && !r.passed.includes(p.id) && p.id!==r.leader && p.budget>r.bid;}
function nextTurn(r,start){for(let i=1;i<=r.players.length;i++){let n=(start+i)%r.players.length;if(eligible(r,r.players[n])){r.turn=n;return;}}resolve(r);}
function resolve(r){let item=r.deck[r.index];if(r.leader){let p=r.players.find(x=>x.id===r.leader);p.budget-=r.bid;p.items.push({...item,price:r.bid});r.history.unshift({name:p.name,item:item.name,price:r.bid});}else r.history.unshift({name:null,item:item.name,price:null});r.phase='reveal';}
function beginRound(r){r.bid=-1;r.leader=null;r.passed=[];r.phase='auction';let start=r.index%r.players.length;r.turn=start; if(!eligible(r,r.players[start]))nextTurn(r,start);}
function act(r,id,action,value){let p=r.players.find(x=>x.id===id);if(!p)throw Error('You are not in this room.');if(action==='start'){if(id!==r.host||r.phase!=='lobby'||r.players.length<2)throw Error('Only the host can start with at least two players.');r.rounds=Math.max(r.rounds,r.players.length*5);r.deck=deckFor(r.category,r.rounds);beginRound(r);}
else if(action==='next'){if(id!==r.host||r.phase!=='reveal')throw Error('Only the host can advance.');r.index++;if(r.index>=r.rounds||r.players.every(p=>p.items.length>=5)){r.phase='finished';}else beginRound(r);}
else if(action==='bid'||action==='pass'){if(r.phase!=='auction'||r.players[r.turn].id!==id||!eligible(r,p))throw Error('It is not your turn.');if(action==='bid'){let n=Number(value);if(!Number.isInteger(n)||n<0||n<=r.bid||n>p.budget)throw Error('Enter an affordable higher bid.');r.bid=n;r.leader=id;}else{r.passed.push(id);}nextTurn(r,r.turn);}
else if(action==='reset'){if(id!==r.host||r.phase!=='finished')throw Error('Only the host can restart after judging.');r.phase='lobby';r.index=0;r.deck=[];r.history=[];r.bid=-1;r.leader=null;r.passed=[];r.players.forEach(p=>{p.budget=20;p.items=[]});}
else throw Error('Unknown action.');r.updated=Date.now();return r;}
function results(r){return r.players.map(p=>{let n=p.items.length;let s=k=>Math.round(p.items.reduce((a,b)=>a+b[k],0)*2);let style=s('style'),utility=s('utility'),wow=s('wow');let distinct=new Set(p.items.map(i=>i.art)).size;let synergy=Math.min(10,distinct*2);let total=Math.round((style+utility+wow)/3*.9+synergy);return {...p,style,utility,wow,synergy,total};}).sort((a,b)=>b.total-a.total||b.budget-a.budget);}
function view(r){return {...r,deck:undefined,players:r.players.map(p=>({...p,items:p.items.map(i=>r.phase==='finished'?i:(({style,utility,wow,drawback,...rest})=>rest)(i))})),current:r.deck[r.index]?(({style,utility,wow,drawback,...rest})=>rest)(r.deck[r.index]):null,results:r.phase==='finished'?results(r):null};}


export {categories,shuffle,deckFor,newRoom,player,act,results,view};

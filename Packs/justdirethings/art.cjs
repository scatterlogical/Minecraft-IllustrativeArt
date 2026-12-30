module.exports=kit=>{
 const f=require('../../Workshop/industry.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot}=f
 const levels=[o,a,t,v]
 const color=f.palette({ferricore:'b37459',blazegold:'ffb51c',celestigem:'36dedd',eclipsealloy:'8c4ed7',
  time:'61de92',polymorphic:'e76cb0',voidshift:'412e65',eclipsegate:'8041cb',blazejet:'fb812c',portal:'9141cc'})
 const abilities={
  cauterizewounds:'heal',deathprotection:'death',debuffremover:'no',decoy:'life',dropteleport:'portal',
  earthquake:'spike',elytra:'wing',epicarrow:'arrow',extinguish:'water',flight:'up',glowing:'star',
  groundstomp:'boot',hammer:'gear',homing:'aim',instabreak:'bolt',invulnerability:'shield',jumpboost:'arc',
  lavaimmunity:'fire',lawnmower:'field',leafbreaker:'plant',lingering:'mist',mindfog:'spore',mobscanner:'paw',
  negatefalldamage:'down',nightvision:'eye',noai:'time',oreminer:'gem',orescanner:'spark',orexray:'rays',
  phase:'chain',polymorph_random:'twin',polymorph_target:'pull',potionarrow:'flask',runspeed:'wind',
  skysweeper:'blade',smelter:'item',smoker:'beam',splash:'wave',stepheight:'earth',stupefy:'frost',
  swimspeed:'repel',time_protection:'link',treefeller:'bloom',walkspeed:'yes',waterbreathing:'heart'}
 const machines={blockbreaker:'spike',blockplacer:'earth',blockswapper:'twin',clicker:'aim',dropper:'down',
  fluidcollector:'water',fluidplacer:'wave',generatorfluid:'fire',generator:'bolt',paradoxmachine:'time',
  energytransmitter:'rays',experienceholder:'star',inventory_holder:'chest',itemcollector:'pull',playeraccessor:'life'}
 const cycles=require('./cycles.json')
 const animated=require('../../Workshop/animated_items.cjs')(f)
 return key=>{
  if(Object.hasOwn(cycles,key))return animated(key,cycles[key])
  const n=key.split('/').pop(),has=x=>n.includes(x),tier=Number(n.match(/t(?:ier)?([1-4])/)?.[1]||1)
  const c=has('coal')?levels[tier-1]:color(n,levels[tier-1])
  if(key.includes('abilityupgrades')){
   const ink=/fire|smelt|lava|death|cauterize/.test(n)?a:/swim|water|splash|extinguish/.test(n)?e:t
   return f.chip(d,n==='blank'?'':rune(ink,abilities[n]))
  }
  if(has('bow_'))return f.bow(c,has('pulling')?1+Number(n.slice(-1)):0)
  if(has('canister')){
   const potion=has('potion'),fluid=has('fluid'),level=has('full')?4:has('3quarter')?3:has('half')?2:has('quarter')?1:0
   const bars=(count,ink)=>repeat(count,i=>plate(ink,42,96-i*8,44,8,2))
   if(has('layer'))return f.neutral(bars(Math.round((Number(n.slice(-1))+1)*(potion?1.8:1)),q))
   return plate(d,43,5,42,24)+plate(fluid?u:potion?v:b,26,21,76,99,12)+plate(d,35,30,58,82,7,true)+bars(level*2,a)
  }
  if(has('coal')&&!has('ore'))return (has('block')||has('char')?f.slab(d):f.part(d,'raw'))+
   (has('char')?'':small(f.fire(c),63))
  if(has('_ore'))return f.ore(has('coal')?d:s,c)
  if(has('goo')){
   if(has('dead'))return f.pave(d,'flagstone')+small(rune(c,'death'))
   if(has('side'))return fill(h,3)+plate(c,0,0,128,32)
   return f.strip(has('moist')?d:h,true)+repeat(3,i=>plate(c,17+42*i,6,9,116))
  }
  if(has('cluster'))return f.place(...(has('small')?[39,78,50]:has('medium')?[26,52,76]:has('large')?
   [12,24,104]:[0,0,128]),f.part(c,'crystal'))
  if(has('budding'))return f.slab(c)+f.spin(has('state')?Number(n.slice(-1))+3:2,gem(q,64,24,.81))
  if(has('gateblock'))return f.port(v,t)
  if(has('_block'))return f.slab(c)+small(f.jewel(c))
  if(key.startsWith('block/')){
   const type=Object.keys(machines).find(x=>n.startsWith(x)),icon=rune(c,machines[type])
   if(has('bottom'))return f.slab(d)+f.vent(c)
   if(has('top'))return f.slab(c)+small(icon,89)
   return f.panel(d,icon,tier>1)
  }
  if(has('paxel'))return f.tool(c,'pickaxe')+f.place(47,1,73,f.tool(c,'axe'))
  if(has('wand'))return rot(39,plate(d,56,25,16,106)+plate(c,49,83,30,14)+gem(c,64,20,1.42)+
   (has('v2')?f.ring(b,64,20,.48):''))
  if(has('catcher'))return f.ring(s,64,64,1.56)+small(rune(has('base')?d:l,'paw'))
  if(has('generator'))return f.battery(c,tier)
  if(has('copier'))return f.chip(s,rune(q,'field'))
  if(has('catalyst'))return f.medallion(c,rune(q,'portal'))
  if(has('totem'))return rune(b,'life')+gem(v,64,58,.66)
  if(has('wrench'))return f.wrench(c)
  if(n==='celestigem')return f.jewel(c)
  return f.draw(key,c,s)||f.component(c,n)
 }
}

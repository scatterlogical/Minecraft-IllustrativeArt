module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const material=f.palette({...f.rock,...f.timber,ash:'766f80',ashen:'544f62',daub:'e4d5b7',salt:'efdbde',
  brittlestone:'af8871',cupric:'419990',ender:'2c8875',soul:'3ae6e6',spectacle:'ba66cb',glow:'fce486',
  arcane_edelwood:'755378',cherrywood:'a0544b',edelwood:'523935',fungyss:'6778ae',mysterywood:'5d6888',
  dreadwood:'423644',painted_acacia:'dbab72',enigma:'cc6a71',light_green:'acd379',breeze:'96cddd',blaze:'f7ae42'})
 const bunting=c=>line(h,'M0 10Q62 27 128 10',5)+path(c,3,'M17 17L109 19 67 113Z',5)+
  path(c,5,'M27 25L67 29 45 36 59 77Z')
 const hourglass=c=>path(e,4,'M29 17H99L86 48 69 64 92 87 98 111H30L38 87 58 64 40 48Z',4)+
  path(c,3,'M44 37H85L64 62Z M37 105L64 81 92 105Z',2)+repeat(2,i=>plate(h,17,7+i*98,94,17))
 const lantern=c=>ring(c,64,22,.45)+plate(c,25,31,78,89,10)+plate(a,36,42,56,65)+small(f.fire(q),51)
 const bell=c=>ring(h,64,18,.33)+gem(d,64,103,.96)+path(c,3,'M14 97L29 74 35 33 60 22 89 29 98 76 114 97Z',5)+
  path(c,5,'M39 43L58 32 46 72 36 78Z')+plate(c,10,87,108,16)
 const arrows=c=>path(c,3,'M4 34H94L124 63 94 94H4Z',4)+line(c,'M12 45H84',3)+f.pin(19,75,.8)
 const cycles=require('./cycles.json')
 const animated=require('../../Workshop/animated_items.cjs')(f)
 const landmarks=require('./landmarks.json')
 const marker=require('../../Workshop/landmarks.cjs')(f)
 const gauges=require('./gauges.json')
 const gauge=require('../../Workshop/gauges.cjs')
 return key=>{
  if(key.startsWith('block/'))throw Error(key)
  if(Object.hasOwn(gauges,key))return gauge(key,gauges[key])
  if(Object.hasOwn(landmarks,key))return marker(key)
  if(Object.hasOwn(cycles,key))return animated(key,cycles[key])
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=material(n,h)
  const trim=has('gold')?b:has('netherite')?d:has('iron')?s:c
  if(folder('way_signs'))return plate(c,55,49,17,70)+arrows(c)
  if(folder('buntings'))return small(rot(18,bunting(c)),97)
  if(has('sconce')){
   const metal=has('brass')?b:has('lever')?h:s
   return plate(metal,22,68,22,44)+plate(metal,27,83,65,17)+plate(h,66,46,19,46)+
    place(42,5,65,f.fire(has('green')?l:has('soul')?e:has('ender')?t:has('glow')?q:a))
  }
  if(has('hourglass'))return hourglass(has('gunpowder')?d:has('glowstone')?b:has('blaze')?a:has('redstone')?j:q)
  if(has('spikes'))return rune(has('tipped')?t:b,'spike')
  if(has('timber')||has('daub')){
   const structure=has('frame')?frame(h):rot(has('_f')?90:0,line(h,'M1 2L127 126',14)+
    (has('cross')?line(h,'M1 126L126 1',14):''))
   return small(structure,103)
  }
  if(has('door'))return f.draw(key,trim,s)
  if(has('flax')){
   if(has('seeds'))return f.dust(h)
   return small(f.sprig(l,u),115)
  }
  if(has('pancake'))return repeat(3,i=>plate(b,11,81-i*23,106,26,12))+plate(q,44,25,37,18)
  if(has('bell')&&!has('bellows'))return bell(has('cracked')?o:b)
  if(has('goblet'))return plate(b,57,53,14,56)+plate(b,33,103,62,15)+path(has('silver')?s:b,3,'M17 12H111L90 69H39Z',5)
  if(has('faucet'))return line(s,'M23 110V33Q23 12 57 15H82Q107 16 106 51',20)+plate(b,87,46,34,16)
  if(has('wind_vane'))return plate(s,58,11,12,109)+arrows(b)
  if(has('crank'))return f.wrench(o)
  if(has('basket'))return has('cloth')?small(f.cushion(j),96):f.bag(h,!has('open'))
  if(has('fire_pit'))return f.place(22,4,84,f.fire(a))+plate(d,10,86,108,24)
  if(has('flower_box'))return small(f.sprig(l,j),93)+plate(h,10,78,108,37)
  if(has('shelf'))return f.board(h,5,39,118,39)
  if(has('pignata'))return f.box(m)
  if(item||key.startsWith('mob_effect')){
   if(has('altimeter'))return f.dial(s,-18)
   if(has('dagger'))return f.tool(c,'dagger')
   if(folder('candle_holders'))return has('base')?plate(has('_m')?b:s,13,88,102,23):place(25,13,78,f.candle(c))
   if(folder('cannon_boat'))return f.draw('item/oak_boat',c,s)+plate(d,35,31,81,34)+ring(s,98,47,.4)
   if(has('cannonball'))return round(d,64,64,1.18)
   if(has('cannon'))return f.wheel(h)+rot(-20,plate(d,16,35,103,39))
   if(has('ash'))return has('brick')?f.ingot(c):f.dust(c)
   if(has('map'))return f.paper(q)+small(rune(h,has('slice')?'field':'aim'))
   if(has('ink'))return f.flask(d)
   if(has('bandage'))return rot(32,plate(q,38,8,52,112)+small(rune(j,'heal'),46))
   if(has('binding'))return f.part(b,'shard')
   if(has('bomb'))return line(h,'M60 38L79 12 99 20')+round(has('blue')?u:d,60,76,1.02)+f.spark(a,103,22,.55)
   if(has('blower'))return rot(39,plate(h,54,49,20,82)+ring(s,64,36,.75)+(has('using')?round(e,64,35,.54):''))
   if(has('candy'))return path(q,3,'M9 31L67 64 118 32V98L61 65 10 100Z',4)+round(has('christmas')?j:
    has('halloween')?o:m,64,64,.69)
   if(has('quill'))return leaf(q,31,111,34,2.51)
   if(has('popper'))return rune(o,'spike')+spin(4,gem(m,64,18,.7))
   if(has('arrow'))return rot(-42,rune(h,'arrow'))+small(f.link(has('crossbow')?s:h),52)
   if(has('flesh'))return f.part(w,'raw')
   if(has('minecart'))return small(port(s,d),79)+plate(d,9,81,110,31)
   if(has('banner'))return f.paper(q)+small(f.skull(d))
   if(has('flute'))return rot(38,plate(b,53,5,22,118)+repeat(5,i=>gem(d,64,33+i*15,.38)))
   if(has('globe'))return ring(b,64,55,1.29)+round(has('sepia')?h:u,64,55,.84)+
    small(rune(has('sepia')?q:l,'earth'),54)+plate(b,27,104,74,13)
   if(has('stand'))return plate(h,55,15,18,100)+plate(h,10,28,108,16)+plate(h,26,101,76,17)
   if(has('key'))return rot(37,plate(b,55,31,18,86)+plate(b,37,87,28,18)+ring(b,64,29,.61))
   if(has('lumisene'))return has('bucket')?f.bucket(s,t):f.flask(t)
   if(has('lantern'))return lantern(s)
   if(has('disc'))return f.disc(t)
   if(has('party_hat'))return path(has('christmas')?j:v,3,'M15 111L64 14 111 111Z',5)+gem(q,64,22,.87)+
    repeat(3,i=>plate(b,50-i*10,46+i*24,28+i*20,9))
   if(has('quiver'))return f.bag(h,true)+repeat(3,i=>place(24+i*26,1,30,rune(q,'up')))
   if(n==='rope')return f.spool(h)
   if(has('salt'))return f.dust(q)
   if(has('slingshot')){
    const y=has('pulling')?43+index*17:26
    return line(h,'M25 17L62 73 101 17M62 73V114',13)+line(d,'M25 17L63 '+y+' 101 17',6)+gem(s,63,y,.82)
   }
   if(has('soap'))return plate(e,14,40,100,64,14)+round(q,88,29,.4)
   if(has('statue'))return rune(s,'life')
   if(has('book'))return f.book(h)
   if(has('wrench'))return f.wrench(s)
   if(has('template'))return f.seal(s,rune(j,'spike'))
   if(has('bleeding'))return f.drop(j)
   if(has('flammable'))return f.fire(a)
   if(has('overencumbered'))return f.bag(d,true)
   throw Error(key)
  }
  throw Error(key)
 }
}

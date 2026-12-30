module.exports=f=>{
 const {plate,path,rot,ring,gem,round,place,pin,repeat,tool}=f
 const {h,b,s,d,e,q,a,v,t,j,u,l,m}=f.c
 const colors={...f.metals,wooden:'995e34',stone:'7f7b83',golden:'eeb337',enchanted:'e1cf66',demon:'bc3448',
  unstable:'ddeef0',evil_infused_iron:'5e406c',bedrockium:'443d4a',creative:'c734ef',squid:'407896',bat:'624555',
  feather:'f8efe8',butterfly:'e35e94',chicken:'e6c99f',redstone:'c42d3e',cursed:'594267',ender:'209889'}
 const sprout=(c,n)=>place(48-n*6,96-n*12,32+n*12,path(l,3,'M58 118L12 51 59 72 78 8 74 82 116 62 71 118Z',4)+
  round(c,67,34,.59)+f.spark(q,59,28,.39))
 return (key,kind,name)=>{
  const has=word=>key.includes(word)
  const c=f.match(colors,key)?f.color(colors,key):s
  if(kind==='angel_ring'||kind==='angel_wings')return f.wings(c,name)+
   (kind==='angel_ring'?ring(b,64,78,1.13)+gem(c,64,48,.72):'')
  if(kind==='compound_bow')return f.bow(d,name==='base'?0:Number(name.slice(-1))+.5)
  if(has('sickle')||has('wrench')||kind==='unstable_tools'&&!has('shears'))return tool(c,key)
  if(has('shears'))return (has('glow')?'':ring(j,34,92,.67)+ring(j,94,92,.67))+
   path(c,3,'M15 12L63 48 115 12 79 64 94 82 65 71 34 82 51 63Z',4)+pin(64,62,1.2)
  if(has('nugget'))return gem(c,64,64,2)
  if(has('ingot'))return f.ingot(c)
  if(has('wand'))return rot(42,(has('outline')?'':plate(d,54,26,20,94)+plate(b,49,44,30,13))+
   gem(has('destruction')?j:t,64,24,1.67)+(has('creative')?f.spark(v,45,21,.52):''))
  if(has('boomerang'))return rot(has('not_thrown')?20:-24,path(has('magical')?v:h,3,
   'M14 104L19 68 60 20 104 59 109 91 66 55Z',4)+gem(b,62,39,.7))
  if(has('lasso'))return ring(c,55,49,1.19)+(has('internal')?'':rot(-36,plate(c,47,78,12,44)))
  if(has('watering'))return plate(c,37,48,79,62,8)+ring(c,75,39,.83)+plate(c,37,48,79,22)+
   path(c,3,has('broken')?'M43 75L22 69 28 82 43 97Z':'M45 73L8 39 10 64 43 99Z',4)
  if(has('filter'))return f.filter(has('advanced')?b:s,has('fluid')?f.drop(u):has('gas')?f.flask(l):f.box(h))
  if(has('upgrade')){
   if(has('outline'))return f.four(plate(q,13,11,102,9))
   const grade=has('ultimate')?v:has('magical')?t:has('creative')?m:b
   const icon=has('speed')?f.bolt(grade):has('world')?f.eye(t):has('stack')?f.box(h):
    has('depth')?f.drop(s):has('breadth')?f.link(s):has('round')?f.gear(b,64,64):f.jewel(grade)
   return f.seal(grade,icon)
  }
  if(has('ender_shard'))return f.gem(t,64,64,1+Number(name)*.22)
  if(has('flat_transfer'))return f.seal(d,has('fluid')?f.drop(u):has('items')?f.box(h):f.eye(q))
  if(has('biome_marker'))return f.label(has('active')?l:s)+(has('blank')?'':gem(l,64,64,1.2))
  if(has('sapling')||has('orchid')||has('lily'))return sprout(has('dead')?h:has('orchid')?j:v,7)
  if(has('kikoku'))return has('sheath')?rot(41,plate(d,51,7,26,114)+plate(j,46,15,36,11)):tool(v,'sword')
  if(has('paintbrush'))return rot(36,has('brush')?plate(q,43,8,42,48,6):plate(h,56,48,16,76)+plate(s,42,45,44,19))
  if(has('coil'))return f.coil(has('glow')?a:d)
  if(has('sun_crystal'))return has('outline')?ring(b,64,64,1.48):has('glow')?f.spark(q):f.jewel(a)
  const art={
   bag_of_holding:()=>plate(v,22,38,84,76,16)+plate(b,31,22,66,25)+f.spark(q),
   chicken_wing_ring:()=>f.wings(q,'')+ring(b),contract:()=>f.paper(q)+gem(j,76,82,.8),
   division_sigil:()=>f.seal(j,f.bolt(q)),drop_of_evil:()=>f.drop(v),enchanted_book_skeleton:()=>f.book(v),
   ender_receiver:()=>f.seal(t,f.drop(t)),ender_transmitter:()=>f.seal(t,f.bolt(t)),eye_of_redstone:()=>f.eye(j),
   fire_axe:()=>tool(a,'axe'),glass_cutter:()=>tool(e,'dagger'),indexer_remote:()=>f.filter(d,f.eye(l)),
   lunar_reactive_dust:()=>f.dust(e),magical_apple:()=>round(v,64,72,1.13)+gem(l,74,23,.93)+f.spark(q,41,49,.51),
   manual:()=>f.book(h),moon_stone:()=>f.jewel(e),portable_scanner:()=>f.magnify(s,f.eye(t)),
   power_manager:()=>f.filter(d,f.bolt(b)),red_coal:()=>f.jewel(j),redstone_gear:()=>f.gear(j,64,64,1.33),
   resonating_redstone_crystal:()=>f.jewel(j)+f.spark(q,84,84,.82),ring_of_the_flying_squid:()=>ring(b)+f.wings(u,''),
   sonar_goggles:()=>plate(h,4,46,120,30)+ring(t,35,62,.89)+ring(t,93,62,.89),soul_fragment:()=>f.fire(t),
   trowel:()=>tool(s,'shovel'),wardens_wake:()=>f.eye(t),doom:()=>f.eye(j),gravity:()=>f.drop(d),
   greek_fire:()=>f.fire(l),love:()=>f.heart(m),oily:()=>f.drop(d),purging:()=>f.flask(q),
   relapse:()=>f.heart(v),second_chance:()=>f.heart(j)+f.spark(q)
  }
  if(!art[name])throw Error(key)
  return art[name]()
 }
}

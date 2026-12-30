module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 const {path,paint,repeat,rot,at,place,plate,gem,ring,round,fill,frame,slab,boards,pin}=f
 const {b,q,d,s,a,j,v,l,t,e,h,m,u,w}=f.c
 const hues={...f.dyes,...f.metals,bronze:'be7843',amethyst:'8e4db9',amythest:'9b60c8',sapphire:'386adb',
  deepblue:'294689',electric:'69d0df',silver:'c7d9e9',teal:'1e959c',lightning:'9c73ea',fire:'eb5825',
  ice:'69cce7',frost:'8abed7',dread:'53536e',forest:'6a7b3c',mountain:'856656',dragonsteel_fire:'b53222',
  dragonsteel_ice:'3699c7',dragonsteel_lightning:'694888',ghost:'73d5c8',hydra:'68a642',cyclops:'bc8a54',
  leather:'915236',hippogryph:'9d7358',cockatrice:'a4af35',seaserpent:'318990',
  lich:'853aa8',wither:'443543',amphithere:'408b57',dragonbone:'e5d3b0',pixie:'fb8ac8',
  deathworm:'e5af3f',stymphalian:'ad7649',
  fire_dragon:'e4512b',ice_dragon:'69cce7',lightning_dragon:'8664cb',dreadwood:'474052',sea_serpent:'24849a'}
 const scale=c=>paint(c,[
  [3,'M0 22L-18 2 -13 -14 0 -21 13 -13 18 2Z',3],[1,'M-15 1L1 11 16 -2 15 3 0 19Z'],
  [4,'M-13 2L-10 -11 0 -18 7 -12 -4 -10Z'],[2,'M0 -9L11 -1 2 9Z']
 ])
 const scales=c=>fill(c,1)+repeat(6,row=>repeat(5,i=>at(32*i+row%2*16-16,26*row-3,scale(c))))
 const horn=c=>paint(c,[[3,'M15 9L36 42 67 63 111 68 98 113 59 101 23 70 9 32Z',5],
  [1,'M17 34L38 65 77 87 103 86 95 109 62 97 26 68Z'],[5,'M39 50L69 68 99 71 65 77Z']])+
  rot(16,plate(b,87,63,15,52),95,89)
 const skull=(c,dragon)=> (dragon?place(0,1,52,horn(c))+f.mirror(128,place(0,1,52,horn(c))):'')+
  paint(q,[[3,'M19 52L35 21 91 20 110 46 99 82 85 84 83 113H44L41 86 25 80Z',4],
   [1,'M23 58L54 64 49 82 31 76Z M103 56L71 64 76 82 94 75Z M57 95L64 77 71 95Z'],
   [4,'M29 48L40 26H83L51 34Z']])+repeat(3,i=>plate(q,44+14*i,98,13,18,3))+gem(c,64,41,.8)
 const egg=c=>paint(c,[[3,'M64 6L83 13 103 46 112 82 101 104 78 119 45 119 19 98 15 68 32 28Z',5],
  [1,'M19 84L46 100 83 93 106 63 109 84 97 103 77 116 46 116 22 96Z'],
  [5,'M27 70L36 33 56 16 47 34Z']])+at(69,61,scale(c),1.2)
 const flower=c=>path(l,3,'M59 125L50 92 14 69 56 80 65 35 70 95 113 71 76 112Z',4)+
  at(13,-7,f.spin(6,gem(c,64,33,1.33))+gem(b,64,64,.93),.8)
 const dragonArmor=(c,name)=>{
  if(name.endsWith('head'))return f.helm(c)+path(c,3,'M16 52L5 7 45 33 81 33 123 7 111 52 64 78Z',4)+gem(b,64,42,.82)
  if(name.endsWith('body'))return f.chest(c)+repeat(3,i=>at(34+i*30,61,scale(c),.92))+at(64,79,scale(c))
  if(name.endsWith('neck'))return repeat(4,i=>at(64,30+i*21,scale(c),1.17+i*.06))+ring(b,64,24,.45)
  return rot(35,repeat(5,i=>at(64,28+i*19,scale(c),1.29-i*.19)))
 }
 const terrain=(key,c)=>{
  const has=id=>key.includes(id)
  if(has('dragonforge')){
   if(has('grill'))return f.vent(c)
   if(has('brick'))return f.pave(c,'running_bond')
   if(has('input'))return slab(d)+f.flange(c)+gem(has('active')?b:d,64,64,1.2)
   return f.machine(d,has('disabled')?f.jewel(s):has('ice')?f.spark(e):has('fire')?f.fire(a):f.bolt(v))
  }
  if(has('scale'))return scales(c)
  if(has('pile'))return fill(c,1)+repeat(22,i=>plate(c,i*47%138-11,i*23%128-4,36,22,9))
  if(has('_ore'))return f.ore(has('deepslate')?d:s,c)
  if(has('spikes')||has('splinters'))return repeat(4,i=>at(i*30,0,path(e,3,'M0 127L27 12 32 127Z',3)))
  if(has('lily')||has('sapling'))return flower(c)
  if(has('torch'))return plate(h,54,23,20,105)+plate(d,47,10,34,28)+(has('dread')?place(36,0,56,f.fire(t)):'')
  if(has('lectern')||has('log')||has('planks'))return rot(has('log')?90:0,boards(has('lectern')?h:d,5))+
   (has('lock')?ring(b)+gem(b,64,64,.72):'')
  if(has('spawner'))return f.four(repeat(3,i=>plate(d,11+39*i,0,10,128)))+place(26,26,76,skull(t,false))
  if(has('overlay'))return has('face')?f.eye(t):path(v,3,'M5 0L69 62 48 71 117 128 39 70 61 62Z')
  if(has('jar'))return f.alpha(.23,fill(e,3))+frame(s)
  if(has('nest'))return boards(h,8)+ring(h,64,64,1.67)
  if(has('skull')||has('face'))return slab(d)+(has('top')||has('bottom')?ring(d):skull(t,false))
  if(has('block'))return slab(c)+(has('dragonsteel')?frame(d)+gem(c,64,64,2):'')
  const rock=has('chared')?f.ramp('4f4349'):has('frozen')?e:has('crackled')?v:has('dread')?d:has('soil')?h:c
  if(has('bricks'))return f.pave(rock,'running_bond')+(has('chiseled')?ring(s):has('mossy')?f.four(gem(l,29,21,.86)):
   has('cracked')?path(d,0,'M13 0L74 66 42 70 87 119 31 68 65 65Z'):'')
  if(has('gravel')||has('tile'))return f.pave(rock,'square_paving')
  if(has('cobble'))return f.pave(rock,'flagstone')
  return f.ashlar(rock,0,0,128,128)+(has('side')?fill(rock,1,0,0,128,26):'')
 }
 return key=>{
  const [type,name]=key.split('/'),has=id=>name.includes(id)
  const dye=f.match({...f.dyes,teal:hues.teal,deepblue:hues.deepblue,bronze:hues.bronze},name)
  const fur=f.match({forest:1,frost:1,mountain:1},name)
  const gear=has('hippogryph_armor')?name.split('_')[0]:null
  const c=gear?f.ramp(hues[gear]):dye?f.ramp(hues[dye]):fur?f.ramp(hues[fur]):
   f.match(hues,name)?f.color(hues,name):has('gold')?b:has('silver')?s:has('troll')?h:q
  if(type==='block')return terrain(name,c)
  if(type==='mob_effect')return has('siren')?f.heart(m):has('frozen')?f.spark(e):f.eye(l)
  if(has('dragonarmor'))return dragonArmor(c,name)
  if(/helmet|leggings|boots|chestplate|hippogryph_armor/.test(name)){
   const accent=has('deathworm')?d:has('dragonsteel')?b:has('tide')?t:has('troll')?h:has('metal')?s:c
   if(has('helmet'))return f.helm(c)+at(64,32,scale(accent),.86)
   if(has('leggings'))return f.legs(c)+repeat(2,i=>at(32+i*63,78,scale(accent),.8))
   if(has('boots'))return f.boot(c)+at(74,40,scale(accent),.93)
   return f.chest(c)+at(64,62,scale(accent),1.15)
  }
  if(name==='hippocampus_slapper')return rot(42,plate(h,55,52,18,70)+plate(b,50,82,28,11)+
   path(t,3,'M31 58L12 12 51 22 64 40 79 20 115 13 98 59 64 80Z',5)+
   path(e,4,'M19 19L42 27 61 63Z M105 20L83 25 70 63Z')+gem(u,64,64,.72))
  if(name==='dread_knight_sword')return f.tool(u,'sword')+place(25,62,39,skull(e,false))+f.spark(e,89,36,.6)
  if(name==='dragon_debug_stick')return rot(41,plate(v,56,16,16,106)+ring(m,64,29,.73)+gem(t,64,29,.74))
  if(/sword|hoe|axe|shovel|dagger|spear|macuahuitl/.test(name))return f.tool(c,name)+
   (has('dragonsteel')?f.spark(c,86,33,.48):'')
  if(has('egg'))return has('giant')?egg(c):place(11,11,106,egg(c))
  if(has('gorgon'))return f.spin(8,gem(l,64,29,1.23))+place(22,25,83,skull(l,false))
  if(has('skull'))return skull(c,has('dragon')||has('hydra'))
  if(has('horn')||/tooth|talon|tusk|fang|tounge/.test(name))return horn(c)
  if(has('chitin'))return repeat(3,i=>at(64,35+i*28,scale(c),1.34-i*.13))
  if(has('scale'))return at(64,63,scale(c),2.58)+(has('serpent')?gem(t,64,64,.72):'')
  if(has('ingot')||has('nugget')||has('raw_silver')||has('shard'))return f.part(c,key)
  if(has('arrow'))return rot(44,plate(h,60,11,8,106)+
   path(c,3,'M39 40L64 4 89 40 64 32Z M43 119L44 90 64 78 84 90V119L64 108Z',3))
  if(has('bow'))return f.bow(c,has('pulling')?Number(name.slice(-1))+1:0)
  if(has('heart'))return f.heart(c)
  if(name==='ambrosia')return plate(h,13,49,102,50,22)+plate(m,8,32,112,38,16)+
   repeat(5,i=>gem(i%2?q:b,24+i*20,46+i%2*9,.56))+f.spark(b,85,27,.61)
  if(has('venom')||has('blood')||has('tea'))return f.flask(c)
  if(has('jar'))return f.jar([q,e,l,m,v,b][Number(name.slice(-1))+1]||s)
  if(has('leather'))return path(c,3,'M21 7L53 26H77L109 8 118 33 96 57 115 103 85 96 59 118 36 94 9 101 27 53 8 27Z',4)
  if(has('seeker'))return ring(has('godly')?b:has('epic')?v:has('legendary')?a:s,64,64,1.6)+place(29,27,70,f.eye(t))
  if(has('eye'))return f.eye(c)
  if(name.endsWith('_stick')||has('_stick_')||has('wand')||has('staff')||has('scepter'))return rot(41,
   plate(h,55,14,18,108)+
   ring(c,64,30,.66)+gem(has('queen')?m:c,64,30,.77))
  if(name==='cooked_rice_with_ice_dragon_meat')return plate(h,15,49,98,60,22)+plate(e,8,32,112,37,16)+
   repeat(8,i=>gem(q,22+i*12,40+i%3*7,.57))+rot(-28,plate(w,51,29,38,47,8)+plate(q,58,12,20,26,6))
  if(has('meal')||has('rice')||has('stew'))return plate(h,15,49,98,60,22)+plate(c,8,32,112,37,16)+
   repeat(5,i=>gem(has('sickly')?l:has('creative')?v:b,24+i*20,46+i%2*9,.66))
  if(has('meat'))return rot(28,plate(c,14,29,100,64,28)+round(q,83,62,.31))
  if(has('chain'))return has('link')?ring(s,64,64,1.44):f.link(has('sticky')?l:s)
  if(has('dust')||has('cream'))return f.dust(c)
  if(has('bone'))return rot(41,plate(c,56,23,16,82)+repeat(4,i=>round(c,54+20*(i%2),22+84*(i>>1),.33)))
  if(name==='stymphalian_bird_feather_bundle')return rot(34,repeat(3,i=>rot(i*21-21,
   path(c,3,'M64 113L44 42 64 7 85 42Z',4)+path(c,5,'M64 99L51 44 63 16Z'),64,108))+plate(h,41,85,48,19))
  if(has('feather')||has('fin'))return rot(33,
   path(c,3,'M57 119L55 96 34 68 38 20 74 6 95 37 83 58 92 52 83 77 64 97Z',4)+
   path(c,1,'M57 115L71 19 64 99Z'))
  if(has('crystal')||has('gem')||has('sapphire'))return f.jewel(c)+(has('active')?f.spark(q,89,80,.8):'')
  if(has('flute'))return rot(43,plate(has('siren')?e:h,53,5,22,118)+repeat(5,i=>pin(64,32+i*16,.71)))
  if(has('trident'))return rot(36,plate(t,56,33,16,89)+plate(b,26,38,76,12)+repeat(3,i=>plate(t,29+i*28,12,14,31)))
  const single={bestiary:f.book(h),blindfold:f.belt(d),cannoli:rot(33,plate(b,39,10,50,108,15)+round(q,64,23,.43)),
   dread_key:ring(b,64,36,.81)+plate(b,57,57,14,62)+plate(b,66,97,22,13),earplugs:f.link(q),
   ectoplasm:f.drop(t),manuscript:f.paper(q),pixie_wings:f.wings(m,'butterfly'),queen_icon:f.helm(v),
   rattle:rot(32,plate(h,55,44,18,78)+round(b,64,41,.81)),siren_tear:f.drop(e),stone_statue:f.figure(s),
   deathworm_white:horn(q)}
  if(!single[name])throw Error(key)
  return single[name]
 }
}

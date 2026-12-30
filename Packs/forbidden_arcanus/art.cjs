module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const {s,d,b,h,v,q,e,t,l,u,j,m,a,k,w}=f.c
 const {plate,gem,ring,round,rot,fill,repeat,path,slab,frame,ashlar,place,small}=f
 const materials={...f.metals,aurum:'e7b655',deorum:'f7b544',fungyss:'7288bb',edelwood:'633f4c',
  arcane_edelwood:'81578f',arcane:'7ed3ee',corrupted:'bd4c58',darkstone:'483c55',arcane_polished_darkstone:'46627a',
  gilded:'d89e4b',soulless:'b7af95',stellarite:'d8708f',obsidiansteel:'43395c',draco:'784da8',mortem:'433541',
  tyr:'c48742',wooden:'a47a51',golden:'e2b348',stone:'938b84',silver:'c1c9d1',aquatic:'4dadbb'}
 const cycles=require('./cycles.json')
 const animated=require('../../Workshop/animated_items.cjs')(f)
 const gauges=require('./gauges.json')
 const gauge=require('../../Workshop/gauges.cjs')
 return key=>{
  if(Object.hasOwn(gauges,key))return gauge(key,gauges[key])
  if(Object.hasOwn(cycles,key))return animated(key,cycles[key])
  const name=key.split('/').pop(),has=x=>key.includes(x),n=Number(name.at(-1))||0
  const c=f.match(materials,key)?f.color(materials,key):d
  if(has('orchid_stage'))return place(50-n*8,102-n*16,26+n*16,f.sprig(l,n>=5?b:null))
  if(has('blood_test_tube')||has('aureal_tank')||has('test_tube')){
   const tank=has('tank'),x=tank?29:45,width=128-2*x,level=tank?(has('max')?43:0)+11*n:16*n
   return plate(s,x,17,width,98,12)+plate(d,x+6,25,width-12,83,8,true)+
    (level?plate(tank?v:j,x+7,106-level,width-14,level,3):'')+plate(b,x-4,11,width+8,18)
  }
  if(has('quantum_catcher')){
   const dye=f.match(f.dyes,key)?f.color(f.dyes,key):v
   if(name.endsWith('side'))return f.glass(dye)+frame(dye)+f.four(gem(b,64,10,.6))
   if(name.endsWith('top'))return slab(dye)+ring(b)+gem(v,64,64,1.22)
   return f.seal(dye,f.eye(e))
  }
  if(has('forge/tier')){
   const tier=Number(key.match(/tier_(\d)/)[1]),trim=[s,h,b,t,v,j][tier]
   const studs=repeat(tier,i=>gem(trim,64+(i-(tier-1)/2)*22,64,.72))
   if(has('layer'))return has('top')?f.four(gem(trim,64,17,1)):studs
   if(has('cloth'))return f.cushion(trim)+f.spark(q)
   if(has('bottom'))return slab(d)
   return slab(d)+frame(trim)+(has('top')?ring(trim,64,64,1.35):plate(trim,0,51,128,26))
  }
  if(has('clibano'))return has('front')?slab(d)+f.furnace(h,false):slab(d)+frame(has('corner')?h:s)
  if(has('desk'))return f.boards(has('research')?k:h)+(has('front')?plate(b,42,37,44,17):'')
  if(has('forbiddenomicon'))return has('inside')?f.boards(q,8):f.cushion(j)+(has('front')?f.eye(b):'')
  if(has('obelisk')){
   if(key.startsWith('item/'))return plate(d,24,91,80,24)+f.part(c,'shard')
   return has('base')?slab(d):has('top')?slab(d)+gem(c,64,64,2.1):
    rot(90,f.boards(c,4))+plate(d,0,has('upper')?5:has('lower')?100:54,128,19)
  }
  if(has('pedestal'))return slab(d)+(has('top')?ring(has('magnet')?t:s):frame(has('magnet')?t:s))
  if(has('runic_stone'))return has('layer')?f.spark(e):ashlar(has('deepslate')?k:has('dark')?d:s,0,0,128,128)
  if(has('ore_layer'))return repeat(5,i=>gem(e,24+21*i,38+i*39%64,1))
  if(has('_ore/'))return ashlar(has('deepslate')?d:s,0,0,128,128)
  if(has('utrem_jar'))return has('side')?f.glass(e):slab(has('top')?h:s)
  if(has('chain'))return repeat(3,i=>ring(b,64,25+i*39,.62))+plate(b,60,21,8,86)
  if(has('lantern'))return f.lantern(b,has('soul')?t:a)
  if(has('nuggety'))return f.canopy(b)+f.four(gem(a,45,22,1))
  if(has('log_face'))return rot(90,f.boards(c,7))+f.eye(b)
  if(has('log_inside'))return f.boards(h)
  if(has('pillar')||has('rod_'))return has('top')?slab(c)+ring(t):rot(90,f.boards(c,has('rod')?3:6))
  if(has('gilded'))return ashlar(d,0,0,128,128)+frame(b)+(has('chiseled')?f.star(b):'')
  if(has('ladder'))return plate(c,9,0,13,128)+plate(c,106,0,13,128)+repeat(4,i=>plate(c,10,i*32+8,108,13))
  if(has('tiled'))return f.pave(c,'square_paving')
  if(has('overlay'))return gem(q,64,has('boots')?68:has('helmet')?31:has('leggings')?22:57,.74)
  if(has('black_hole'))return has('aura')?f.rot(n*23,f.spin(5,gem(v,64,19,.81))):round(d,64,64,1.23)
  if(has('dragon_egg'))return key.startsWith('item/')?round(v,64,64,1.14)+f.spark(e):
   f.pave(has('top')?v:d,'honeycomb_paving')
  if(has('fungyss_stem'))return f.draw(key.replace('stem','log'),c,c)
  if(has('fungyss_block'))return fill(c,has('inside')?4:2)+f.four(gem(e,42,18,1))
  if(has('dark_rune'))return has('block')?slab(d)+f.star(v):f.medallion(d,f.star(v))
  if(['runic_glass','dark_runic_glass','deorum_glass'].includes(name)){
   const metal=has('dark')?d:has('deorum')?c:t
   const lead=f.four(fill(metal,1,0,0,128,8)+fill(metal,4,0,1,128,3)+fill(metal,3,0,4,128,3))
   const etching=has('deorum')?f.four(gem(b,64,11,.57)):path(metal,5,'M20 48L43 20H51L20 57Z M83 106L107 82V91Z')
   return lead+etching
  }
  if(name==='soulless_sand')return fill(c,3)+repeat(38,i=>gem(c,6+i*37%116,7+i*23%114,.23))
  const base=f.draw(key,c,c)
  if(base)return base
  if(key.startsWith('block/')){
   if(has('branch'))return f.leaf(h,28,124,36,2.63)
   if(has('rune'))return slab(s)+f.star(t)
   if(has('_block'))return slab(c)
   if(has('sand'))return has('cut')?f.pave(c,'running_bond'):ashlar(c,0,0,128,128)
   if(has('darkstone'))return ashlar(c,0,0,128,128)
   if(has('farmland'))return f.boards(has('moist')?d:k,6)
   if(has('dirt'))return f.pave(k,'flagstone')
   if(has('mortar'))return f.pottery(s,name)
   if(has('nipa')||has('orchid')||has('growing'))return f.sprig(has('growing')?h:l,has('orchid')?b:null)
   if(has('fungyss'))return plate(q,55,56,18,72)+round(c,64,53,1.02)+gem(e,47,46)
   throw Error(key)
  }
  if(has('armor'))return f.mantle(c,name)
  if(has('gavel'))return has('head')?plate(s,10,42,108,44):small(f.tool(c,'hammer'),104)
  if(has('bucket'))return f.bucket(c,has('water')?u:has('milk')?q:has('snow')?e:has('lava')?a:null)
  if(has('arrow'))return rot(39,plate(h,59,21,10,111)+f.arrow(has('boom')?a:v,64,22,1,-90))
  if(has('scale'))return path(c,3,'M14 46L43 10H87L114 46 93 95 64 119 34 95Z',5)+path(c,5,'M23 48L48 17H73L36 62Z')
  if(has('bottle'))return f.flask(has('splash')?m:v)
  if(has('tentacle'))return f.line(has('cooked')?w:m,'M17 103C77 108 33 8 87 18Q129 27 94 57',19)
  if(has('stick'))return f.part(h,'rod')
  if(has('wand')||has('staff'))return f.wand(c,f.spark(t))
  if(has('eye'))return f.pendant(d,f.eye(s))
  if(has('star'))return f.star(d)
  if(has('wing'))return f.wings(d,'bat')
  if(has('soup'))return f.jar(h)
  if(has('meter'))return f.aim(t)
  if(has('oil'))return f.drop(d)
  if(has('seeds'))return repeat(3,i=>gem(b,32+32*i,51+i%2*33,.8))
  if(has('nipa'))return f.leaf(l,32,110,35,2.3)
  if(has('arcoin'))return f.medallion(b,f.star(q))
  if(has('orb'))return round(l,64,64,1.14)
  if(has('rune'))return f.medallion(s,f.star(t))
  if(has('lens')||has('vision'))return f.eye(t)
  if(has('darkened'))return f.eye(d)
  if(has('frozen'))return f.rune(e,'frost')
  if(has('scrap'))return f.part(d,'raw')
  if(has('crescent'))return round(q,64,64,1.12)+round(d,78,51,.89)
  if(has('crimson'))return f.jewel(has('soul')?m:j)
  if(has('mixture'))return f.dust(s)
  if(has('wax'))return f.ingot(q)
  if(has('wardstone'))return f.seal(v,f.rune(q,'shield'))
  if(has('piece')||has('fragment'))return f.part(has('piece')?m:t,'shard')
  if(has('elementarium'))return f.medallion(v,f.bud(t))
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/armory.cjs')(kit)
 const item=require('./items.cjs')(f)
 const {slab,plate,pin,fill,repeat,at,place,path,rot,round,gem,ring,frame,gear,boards,pave,ashlar}=f
 const {d,h,s,b,u,j,l,a,t,v,q,e,m,y}=f.c
 const metals={...f.metals,...f.rock,creative:'c554ee',bedrockium:'524e55',demonic:'ad2435',demon:'be3549',
  reinforced:'607687',golden:'ffbd36',wooden:'9c683c',ender:'228c89',enchanted:'fae577',evil_infused_iron:'715577',
  unstable:'dee6ed',magical:'c58050',rainbow:'de6ea6',quartzburnt:'dbc9c5',stoneburnt:'625150',obsidian:'483753',
  frosted:'aacaee',dark:'302938',redstone:'d71a36',lapis:'405cbc',moon:'95adec',cursed:'653d79',sandy:'e0ca94'}
 const paintwork=(c,name)=>{
  switch(name){
   case 'bricks':return pave(c,'running_bond')
   case 'stone_bricks':return pave(c,'flagstone')
   case 'planks':return boards(c,4)
   case 'stone':return ashlar(c,0,0,128,128)
   case 'cobblestone':return pave(c,'square_paving')
   case 'quartz':return slab(c)+path(c,5,'M4 86L40 6 73 6Z')
   case 'redstone_lamp':case 'redstone_lamp_on':return slab(d)+f.repeatGrid(2,2,()=>
    plate(name.endsWith('on')?c:d,3,3,58,58,8)+gem(c,32,32,1.27))
   case 'coal_block':case 'obsidian':case 'soul_sand':return pave(c,name==='obsidian'?'flagstone':'honeycomb_paving')+
    f.alpha(name==='soul_sand'?.27:.61,fill(d,1))+(name==='soul_sand'?f.four(round(c,31,29,.28)):'')
   case 'glowstone':return pave(c,'honeycomb_paving')+f.repeatGrid(4,4,()=>f.spark(c,9,13,.32))
   case 'lapis_block':return slab(c)+repeat(11,i=>gem(b,14+i*41%103,14+i*31%101,.24))
   case 'redstone_block':return slab(c)+f.four(plate(c,23,20,82,9))+gem(c,64,64,2.33)
   default:throw Error(name)
  }
 }
 const generator=(fuel,side)=>{
  const fuels={culinary:[h,f.box],death:[d,f.eye],disenchantment:[v,f.book],ender:[t,f.eye],
   explosive:[j,f.bolt],frosty:[e,f.jewel],furnace:[h,f.fire],halitosis:[m,f.drop],heated_redstone:[j,f.fire],
   magmatic:[a,f.drop],nether_star:[q,f.spark],overclocked:[b,f.bolt],pink:[m,f.heart],potion:[v,f.flask],
   slimy:[l,f.drop],survival:[s,f.fire]}
  const [c,icon]=fuels[fuel]
  if(side==='top')return slab(c)+f.flange(s)+gem(c,64,64,1.69)
  if(side==='bottom')return slab(d)+frame(c)
  if(side==='side')return f.vent(d)+frame(c)
  return f.machine(c,icon(c))+plate(side==='front_on'?l:d,35,99,58,12)
 }
 function clearPanel(c,kind,name){
  // The connected renderer chooses horizontal, vertical, centre and standalone faces separately.
  const edged=kind.includes('edged'),width=kind==='obsidian_glass'?15:8
  const outer=fill(c,1,0,0,128,width)+fill(c,4,0,1,128,3)+fill(c,3,0,4,128,width-5)
  const border=outer+(edged?plate(c,0,16,128,5,1):'')
  const rails=border+rot(180,border)
  const corners=f.four(plate(c,0,0,edged?17:8,edged?17:8,1))
  const trim=name==='horizontal'?rails:name==='vertical'?rot(90,rails):name==='center'?corners:rails+rot(90,rails)
  if(kind==='glass_bricks')return trim+plate(c,0,58,128,12,2)+plate(c,57,0,14,61)+
   plate(c,0,67,8,61,1)+plate(c,120,67,8,61,1)
  if(kind==='square_glass')return trim+railsAtCenter(c)+rot(90,railsAtCenter(c))+f.four(pin(22,22,.78))
  if(kind.includes('ethereal'))return trim+f.spark(kind.includes('inverted')?v:e,64,64,1.5)
  if(kind.includes('ineffable'))return trim+f.four(gem(kind.includes('inverted')?d:e,64,19,.37))
  if(kind.includes('heart'))return trim+place(34,34,60,f.heart(m))
  if(kind.includes('swirling'))return trim+f.spin(3,path(e,4,'M64 64Q0 39 70 14L49 38Z',3))
  if(kind.includes('patterned'))return trim+f.four(rot(45,plate(s,22,22,84,5,1)))
  if(kind.includes('carved'))return trim+f.four(gem(e,64,27,.86))
  if(kind.includes('redstone'))return trim+f.four(gem(j,64,13,.68))+path(j,3,'M9 42H29V20H37V50H9Z')
  return trim
 }
 const railsAtCenter=c=>plate(c,0,58,128,12,2)
 const panel=(c,kind,name)=>{
  if(kind.includes('glass')&&!kind.includes('dark')&&kind!=='sandy_glass'&&kind!=='glowing_glass'){
   return clearPanel(c,kind,name)
  }
  const glass=kind.includes('glass'),base=glass?f.alpha(kind.includes('dark')?.65:.14,fill(c,4)):
   kind.includes('brick')?pave(c,'running_bond'):kind.includes('plank')?boards(c,4):ashlar(c,0,0,128,128)
  const band=plate(c,0,58,128,12,3)
  if(name==='horizontal')return base+band
  if(name==='vertical')return base+rot(90,band)
  if(name==='particle')return base+frame(c)
  if(kind.includes('thickened'))return base+frame(c)
  if(kind.includes('patterned'))return base+f.four(rot(45,plate(s,22,22,84,5)))
  if(kind.includes('carved'))return base+f.four(gem(e,64,11,.88))
  if(kind.includes('ethereal'))return base+f.spark(kind.includes('inverted')?v:e)
  if(kind.includes('ineffable'))return base+f.alpha(.53,ring(kind.includes('inverted')?d:e,64,64,.77))
  if(kind.includes('heart'))return base+place(34,34,60,f.heart(m))
  if(kind.includes('crossed'))return base+rot(45,band+rot(90,band))
  if(kind.includes('diagonal'))return rot(45,at(-64,-64,boards(h,8),2))
  if(kind.includes('glowing'))return base+f.spark(q)
  if(kind.includes('swirling'))return base+ring(e)
  if(kind.includes('brick')&&glass)return base+f.alpha(.38,pave(c,'running_bond'))
  return base+(glass?path(c,5,'M9 59L45 11 69 7Z M69 111L106 70 96 91Z'):plate(c,22,22,84,84,8,true))
 }
 return key=>{
  const [type,kind,part]=key.split('/'),name=key.split('/').pop(),has=t=>key.includes(t)
  if(type!=='block')return item(key,kind,name)
  const c=f.match(metals,key)?f.color(metals,key):s
  if(kind==='colored')return paintwork(f.ramp(f.dyes[part]),name)
  if(kind==='generator')return generator(part,name)
  if(kind==='drum')return name==='top'?slab(c)+ring(d,64,64,1.48)+gem(c,64,64,2):
   fill(c,2)+repeat(4,i=>plate(c,i*32,-8,32,144,5))+repeat(2,i=>plate(d,0,12+i*93,128,11))
  if(kind==='compressed')return f.neutral(f.four(repeat(1+Math.floor((+name-1)/4),i=>plate(y,0,i*6,128,5,2)))+
   repeat((+name-1)%4+1,i=>gem(y,28+i*24,64,.82)))
  if(kind==='spike')return name==='base'?slab(c):fill(c,2)+path(c,4,'M0 128L64 0 82 128Z')
  if(kind==='red_orchid'||kind==='ender_lily'){
   const k=.15+.118*Number(name)
   return at(64,124,path(l,3,'M-4 0L-9 -48 -43 -85 -5 -64 0 -107 6 -41 43 -76 28 -32 7 -19 5 0Z',4)+
    (k>.6?round(kind==='red_orchid'?j:v,0,-87,Math.min(.54,k-.4)):''),k)
  }
  if(kind==='blackout_curtain')return f.curtain(d,'')
  if(has('ore_overlay'))return repeat(6,i=>gem(e,19+i*17,17+i*47%92,.84))
  if(kind==='filing_cabinet')return has('front')?f.cabinet(has('advanced')?v:s,key,3):slab(s)
  if(kind==='ender_quarry_upgrade'){
   const badge=has('fortune')?f.jewel(e):has('speed')?f.bolt(b):has('silk')?f.spark(q):
    has('arm')?f.tool(s,'pickaxe'):has('hole')?ring(v):f.flange(s)
   const grade=has('three')?3:has('two')?2:has('one')?1:0
   return f.machine(t,badge)+repeat(grade,i=>plate(b,38+18*i,96,15,12,2))
  }
  if(kind==='terraformer'&&part!=='antenna'){
   const symbols={cooler:f.spark(e),heater:f.fire(a),controller:f.gear(b,64,64),dehostilifier:f.heart(j),
    dehumidifier:f.drop(q),humidifier:f.drop(u),magic_absorption:ring(v),magic_infuser:f.jewel(v)}
   return symbols[name]?f.machine(t,symbols[name]):name==='top'?slab(t)+f.flange(s):f.vent(t)
  }
  if(kind==='mechanical')return name==='user'?f.machine(s,f.figure(b)):name==='scanner'?f.machine(s,f.eye(l)):
   name==='miner'?f.machine(s,f.tool(t,'pickaxe')):f.vent(d)
  if(kind==='transfer_node'&&name!=='back')return f.machine(d,name==='energy'?f.bolt(b):
   name==='fluid'?f.drop(u):f.box(h))+f.arrow(t,64,101,.48,has('retrieval')?180:0)
  if(kind==='trash_can')return name==='top'?slab(d)+plate(s,13,44,102,40,5,true):
   name==='bottom'?slab(d):f.machine(d,part==='fluid'?f.drop(u):part==='energy'?f.bolt(b):f.box(s))
  if(kind==='mill'&&name==='wind')return slab(d)+f.four(plate(h,58,9,22,51))+pin(64,64,1.6)
  if(kind==='mill'&&name==='lava')return f.machine(d,f.drop(a))
  if(kind==='ender_marker')return f.four(f.arrow(t,64,24,.83))+gem(v,64,64,1.32)
  if(kind==='ender_porcupine')return f.machine(t,f.spin(8,gem(v,64,25,1.17)))
  if(kind==='indexer'&&name==='front')return f.machine(s,f.book(h))
  if(kind==='rain_muffler')return f.machine(d,f.drop(e))+rot(45,plate(j,59,3,10,122))
  if(has('chest'))return has('front')||!part?f.cabinet(c,key,1):boards(h,5)+frame(c)
  if(kind==='conveyor_belt')return repeat(6,i=>plate(d,0,i*22,128,22,4))
  if(kind==='mill'&&part==='panel')return fill(d,2)+f.repeatGrid(4,4,()=>plate(name==='lunar'?e:u,0,0,32,32))
  if(kind==='magical_wood')return boards(h,5)+frame(b)
  if(has('glass')||['center','particle','horizontal','vertical'].includes(name))return panel(c,kind,name)
  if(has('portal'))return fill(v,1)+f.spin(8,gem(v,64,18,1.18))
  if(has('cursed_earth'))return pave(v,'flagstone')
  if(has('chandelier'))return f.four(plate(b,58,6,12,58)+gem(a,64,15,1.11))+ring(b)
  if(kind==='angel_block')return slab(q)+f.wings(b,'')
  if(kind.startsWith('block_of_'))return slab(c)+plate(c,15,15,98,98,12)
  if(kind==='lapis_caelestis')return paintwork(u,'lapis_block')
  if(kind==='rainbow_generator'||kind==='rainbow_generator_slab')return slab(d)+
   repeat(6,i=>plate([j,a,b,l,u,v][i],8+i*19,10,18,108))
  if(kind==='resturbed_mob_spawner')return f.four(repeat(3,i=>plate(d,13+36*i,0,9,128)))+f.eye(v)
  if(kind==='redstone_clock')return slab(d)+ring(j,64,64,1.46)+rot(name==='on'?45:-45,plate(q,59,25,10,46))
  if(kind==='magical_snow_globe')return round(e,64,55,1.15)+f.spark(q)+plate(b,19,98,90,21)
  const icon=/fluid|pump|humid|rain|water/.test(key)?f.drop(u):/energy|power|speed|wireless|flux/.test(key)?f.bolt(b):
   /fire|lava|torch|heater|furnace/.test(key)?f.fire(a):/magic|enchant/.test(key)?f.book(v):
   /mill|crusher|quarry|miner/.test(key)?f.wheel(c):has('item')?f.box(h):has('ender')?f.eye(t):
   has('transfer_pipe')?ring(s,64,64,1.7):has('sound')?f.spin(4,plate(d,56,12,16,43)):f.jewel(c)
  if(name==='bottom')return slab(d)+frame(c)
  if(name==='side'||name==='back')return f.vent(c)
  if(name==='top')return slab(c)+f.flange(d)
  return f.machine(c,icon)+(/on$|off$/.test(name)?plate(name.endsWith('on')?l:j,46,104,36,9):'')
 }
}

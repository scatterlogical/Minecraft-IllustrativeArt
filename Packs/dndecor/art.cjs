// Riveted steel, enamel and lapidary work. Colours apply to the enamel, leaving hardware unpainted.
module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {fill,at,rot,plate,repeat,pin,ring,gem,frame,boards,board,path,four,round,ashlar,gear,place}=f
 const {d,b,h,q,s,a,u,t}=f.c
 const swatches={...f.dyes,...f.extra,...f.rock,...f.metals,aluminum:'c3cdd0',aqua:'28bcd6',beige:'ecd6ac',
  brass:'d99f46',bronze:'be7642',cast_iron:'544e5d',constantan:'ce774b',coral:'fa7061',electrum:'ead379',
  forest:'285e47',ginger:'d16331',indigo:'493d96',industrial:'7b8780',invar:'b3c2ad',lead:'5b638c',
  nickel:'c7b68f',olive:'868c43',platinum:'88dbe8',silver:'c1d7ed',slate:'475365',steel:'657688',
  tan:'c18d5c',tarnished_gold:'a47a42',teal:'24857f',tin:'94b6c3',tungsten:'625d6e',uranium:'739b48',
  verdant:'4daa56',wrought_iron:'7a747e',zinc:'8da49f',exposed_copper:'ac775c',weathered_copper:'639080',
  oxidized_copper:'55b497',amethyst:'9559cc',asurine:'446e9a',basalt:'574e60',crimsite:'9d3a43',
  dolomite:'f2d0c0',gabbro:'47505d',limestone:'ded0a6',netherrack:'813641',ochrum:'ca8732',packed_mud:'936345',
  scorchia:'513e42',scoria:'844138',veridium:'549e82',weathered_limestone:'bbb493',rubber:'c38858',
  smoked:'574043',spirit:'4c94a5',dark_metal:'47404e',small_deepslate_tiles:'575069'}
 const skin=m=>fill(m,2)+plate(m,0,0,128,128,5)+path(m,4,'M9 83L62 9H96Z M55 112L102 61 73 99Z')
 const pins=four(pin(11,11,1))
 const ribs=m=>repeat(4,i=>plate(m,9+29*i,7,23,114,5,true))
 const grill=m=>repeat(6,i=>rot(45,plate(m,-58,i*32-16,244,8,2),64))+
  repeat(6,i=>rot(-45,plate(m,-58,i*32-16,244,8,2),64))
 const container=(m,key)=>{
  const vault=key.includes('/vault/')
  const face=key.includes('_front_'),side=key.includes('_side_'),top=key.includes('_top_')
  const trim=vault?b:s
  const tile=skin(m)+(side?ribs(m):top?rot(90,ribs(m)):plate(m,13,13,102,102,9,true))+
   (face?(vault?f.flange(trim,64,64,.8)+gear(m,64,64,.73):plate(d,23,30,82,64,5)+
    plate(trim,29,37,70,50,4)+plate(d,38,45,52,12,3)+pin(64,71,1.22)):!side&&!top?ring(d,64,64,1.1):'')+
   (vault?frame(d):pins)
  if(key.endsWith('_small'))return tile
  // Uniform detailing on every cell keeps the sheet usable independently of which neighbour is selected.
  const body=tile+(key.endsWith('_large')?four(plate(trim,0,0,32,12,2)+pin(8,6,.62)):'')
  return {w:256,h:256,body:repeat(16,i=>place(i%4*64,Math.floor(i/4)*64,64,body))}
 }
 const masonry=(m,name)=>{
  if(name.endsWith('_pillar'))return fill(m,1)+repeat(4,i=>plate(m,i*32,-6,32,140,6,true))
  if(name.endsWith('_cap'))return ashlar(m,0,0,128,128)+plate(m,15,15,98,98,13,true)+plate(m,28,28,72,72,8)
  if(name.endsWith('_polished'))return skin(m)
  if(name.endsWith('_slab'))return repeat(2,i=>ashlar(m,0,i*64,128,64,i))
  if(name.endsWith('_layered'))return repeat(5,i=>ashlar(m,0,i*26,128,26,i))
  if(name.endsWith('_basketweave'))return f.pave(m,'basket_weave_paving')
  if(name.endsWith('_herring'))return f.pave(m,'windmill_weave')
  if(name.endsWith('_indented'))return f.pave(m,'square_paving')+f.repeatGrid(4,4,()=>plate(m,7,7,18,18,4,true))
  if(name.endsWith('_small_brick'))return f.repeatGrid(2,2,()=>at(0,0,f.pave(m,'running_bond'),.5))
  if(name.endsWith('_brick'))return f.pave(m,'running_bond')
  if(name.endsWith('_bond'))return f.pave(m,'flagstone')
  return ashlar(m,0,0,128,128)
 }
 const woodwork=(m,name)=>{
  if(name.endsWith('_log_top'))return fill(m,1)+repeat(5,i=>plate(m,i*12+4,i*12+4,120-i*24,120-i*24,10,i%2===1))
  if(name.endsWith('_log'))return rot(90,boards(m,name.startsWith('stripped')?4:9))
  if(name.endsWith('_trapdoor'))return frame(m)+four(plate(m,59,11,10,58))+gem(b,64,64,1.24)
  if(name.endsWith('door_top'))return frame(m)+ring(m,64,64,1.51)+plate(m,60,26,8,76)+plate(m,26,60,76,8)
  if(name.endsWith('door_bottom'))return boards(m,5)+frame(m)+plate(m,23,23,82,82,9,true)+pin(109,22,1.38)
  return boards(m,4)
 }
 const connected=require("./connected.cjs")(f,swatches)
 const layouts=require("./layouts.json")
 return key=>{
  if(Object.hasOwn(layouts,key))return connected(key,layouts[key])
  const [,family,part]=key.split('/'),name=key.split('/').pop()
  const label=part?family+'_'+name:name
  const material=part&&family!=='palettes'&&family!=='crushing_wheels'?name:key
  const m=f.match(swatches,material)?f.color(swatches,material):s
  if(family==='palettes'){
   if(part==='stone_types')return masonry(m,name)
   if(part==='wood_types')return woodwork(m,name)
   return name.endsWith('pane_top')?plate(s,0,56,128,16):frame(s)+four(gem(b,64,6,.55))+ring(s)
  }
  if(label.includes('container'))return container(m,key)
  if(label.includes('catwalk')||label.includes('grate')){
   if(label.endsWith('side'))return plate(m,0,0,128,32)+repeat(4,i=>pin(16+i*32,16,.87))
   return grill(label.includes('bottom')?d:m)+(label.includes('inner')||label.endsWith('inside')?'':frame(m))
  }
  if(family==='millstones'||family==='crushing_wheels')return ashlar(m,0,0,128,128)+
   (name==='plates'?ribs(m):name==='insert'?frame(m):f.spin(8,plate(m,55,2,18,52,5,true))+ring(d,64,64,.77))
  if(label.includes('bolt'))return plate(m,10,10,108,108,28)+plate(m,21,21,86,86,22)+rot(45,plate(d,22,57,84,14))
  if(label.includes('boiler'))return skin(m)+repeat(name.endsWith('large')?3:name.endsWith('medium')?2:1,
   i=>plate(d,0,11+i*46,128,14,2)+repeat(4,k=>pin(16+k*32,18+i*46,.72)))+
   (/_(large|medium|small)$/.test(name)?'':f.flange(b,64,74,.8))
  if(label.includes('large_chain'))return plate(m,44,-10,40,148,6)+plate(m,17,6,94,116,26)+plate(d,39,26,50,76,11,true)
  if(label.includes('fan_blades'))return four(path(m,3,'M59 63L12 37 22 7 56 15Z',4)+
   path(m,5,'M19 33L24 12 50 18 27 18Z'))+ring(s,64,64,.59)+pin(64,64,1.55)
  if(label.includes('flywheel'))return ring(m,64,64,1.76)+f.spin(6,plate(m,57,16,14,52))+ring(s,64,64,.72)
  if(label.includes('cogwheel'))return (label.startsWith('large')?f.wheel(m):gear(m,64,64,1.4))+
   (label.includes('dark')?ring(d):ring(b))+gem(m,64,64,1.25)
  if(label.includes('text_plate'))return skin(m)+pins+plate(m,7,30,114,68,5,true)
  if(label.includes('display_board'))return fill(d,0)+frame(m)+repeat(2,i=>plate(d,12,14+i*51,104,49,3))
  if(label.includes('lamp')||label.includes('frontlight')){
   const light=name.endsWith('_lit')||label.includes('frontlight')?q:d
   return skin(m)+ring(m,64,64,1.67)+round(light,64,64,.86)+path(light,5,'M38 56L54 34 68 35Z')+pins
  }
  if(/girder|support|beam/.test(label))return /top|down|up/.test(name)?skin(m)+f.inset(m)+pins:
   plate(m,0,-6,18,140)+plate(m,110,-6,18,140)+rot(36,plate(m,53,-24,22,176))+pins
  if(name==='belt_connector')return rot(36,plate(h,33,9,62,110,9)+plate(b,24,43,80,42,7)+pin(64,64,1.34))
  if(label.includes('belt'))return name.endsWith('casing')?skin(m)+frame(d):
   rot(name.includes('diagonal')?45:0,repeat(10,i=>plate(d,-40,i*24-48,208,24,3)))
  if(/lever|switch/.test(name))return skin(s)+plate(d,35,6,58,116,12,true)+plate(h,53,24,22,76)+plate(b,28,14,72,28)
  if(label.includes('deepslate_tiles'))return f.pave(m,'running_bond')+four(pin(8,8,.67))
  if(label.includes('bricks'))return f.pave(m,'running_bond')
  if(label.includes('checker_tiles'))return f.pave(m,'square_paving')
  if(name.endsWith('floor'))return skin(m)+f.repeatGrid(4,4,i=>rot(i%2?45:-45,plate(m,13,4,6,24,2),16))
  if(label.includes('sheet_metal'))return skin(m)+(name.endsWith('top')?pins:ribs(m)+frame(m))
  if(label.includes('stone_metal'))return ashlar(d,0,0,128,128)+frame(m)+gem(m,64,64,1.8)
  if(label.includes('dark_metal')||label.includes('plating'))return skin(m)+pins+
   (name.endsWith('side')?ribs(m):plate(m,20,20,88,88,11,true))
  throw Error(key)
 }
}

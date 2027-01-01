'use strict';
const keys=require('../../Backlog/wave2f.json').chisel;
function coverage(key) {
  if(key.endsWith('_tool'))return key.endsWith('mini_mosaic_tool')?'mapped':'cutout';
  if(key.includes('/glass')) return key.endsWith('-ctm')?'mapped':'cutout';
  if(key.includes('/ice')) return 'translucent';
  return 'opaque';
}
const kit=require('../../Workshop/fittings.cjs')(require('../../Workshop/base.cjs'));
let draw;
function render({use},key) {
  const components=use('decor/components');
  if(!draw) {
    const shared=components.bind(require('../../Workshop/finishes.cjs')(components.toolkit(kit)));
    draw=compose(shared,components.fit,use('rock'),use('masonry'));
  }
  let sprite=draw(key);
  // Atlas overview cells use fractional sizes. Give opaque faces a continuous mortar underlay.
  if(coverage(key)==='opaque'&&typeof sprite==='string') {
    sprite=use('core').rectangle(0,0,128,128,'514a48')+sprite;
  }
  return animated(key)?{...sprite,mcmeta:{animation}}:sprite;
}
const animation={interpolate:true,frametime:10};
const animated=key=>/^block\/(ctm\/)?log_bordered\/crimson_planks(\/[0234])?$/.test(key);
module.exports=keys.filter(key=>key.startsWith('block/')).map(key=>({
  key,alpha:coverage(key),draw:render,...(animated(key)?{animation,frameCount:5}:{})
}));

// Ordinary and connected faces share surface scale, stipple and reflections.
function compose(f,fit,rockFace,masonry) {
 const {plate,path,fill,gem,repeat,at,rot,alpha,ring,boards,board,flange,
  four,spin,pin,ashlar,pave,repeatGrid,timber,dyes,rock,pulse}=f
 const {b,s,h,q}=f.c
 const swatches={...rock,...timber,...dyes,iron_block:'adbcc5',gold_block:'f0ba3c',
  bricks:'a55849',nether_brick:'532935',coal_block:'383441',
  diamond_block:'5ee5e4',emerald_block:'32cd79',end_stone:'d7d794',glowstone:'ebbf6c',ice:'9dc3f0',
  lapis_block:'274cad',prismarine:'5aaf9c',purpur:'bf8dbc',redstone_block:'b82324',glass:'a7dfe9'}
 // NeoForge uses the cutout layer here. A translucent wash on the whole pane blocks the view.
 const glints=m=>path(m,5,'M8 39L39 8H46L8 46Z M22 42L43 21 39 31Z M92 113L116 89 112 99Z')
 function polish(material,m,sprite){
  if(material==='ice')return alpha(158/255,sprite)
  if(!/^(diamond|emerald|gold|iron)_block$/.test(material))return sprite
  return sprite+alpha(.43,path(m,5,'M0 78L78 0H101L0 101Z M31 128L128 31V39L39 128Z'))+
   alpha(.23,path(m,1,'M82 128L128 82V128Z M0 18L18 0H28L0 28Z'))
 }
 const rough=m=>rockFace({color:m[3],depth:16,seed:23})
 function face(style,material,index){
  const m=f.color(swatches,material)
  // Athena consumes 1 for four-way interiors and 4 for a missing diagonal inside a joint.
  const horizontal=index===3,vertical=index===2
  const rails=(width=10,metal=m)=>{
   if(index===1)return ''
   const trim=(length,r)=>fill(metal,1,0,0,length,width)+plate(metal,0,0,length,width-1,r)
   if(index===4)return four(trim(width,1))
   const top=trim(128,2)
   const pair=top+rot(180,top)
   return (vertical?'':pair)+(horizontal?'':rot(90,pair))
  }
  const base=fill(m,3)
  const strips=(count,code)=>repeat(count,i=>board(m,0,i*128/count,128,128/count,i+code))
  const grit=repeat(6,j=>at((index*31+j*17)%107+10,(j*47+index*7)%106+10,
   path(m,j%2?4:1,'M-5 1L4 -3 7 -1 1 1Z')))
  const cross=rot(45,plate(m,-24,54,176,20,4))+rot(-45,plate(m,-24,54,176,20,4))
  const braid=repeatGrid(2,2,i=>rot(i===0||i===3?0:90,plate(m,0,6,64,22,4)+plate(m,0,36,64,22,4),32))
  if(material==='glass'){
   const bubble=i=>at(20+i*22,19+i*41%89,
    '<circle r="15" fill="none" stroke="#73bdcc" stroke-width="4"/>'+
    path(m,5,'M-13 1L-9 -10 -3 -13 -8 -7Z M8 9L11 2 13 6Z'),.48+i*.075)
   const ornaments={
    bubble:()=>repeat(5,bubble),
    chrono:()=>flange(b,64,64,.78)+path(b,3,'M61 33H68V61L86 74 82 80 60 68Z',2),
    light:()=>four(path(q,4,'M16 22L35 8 25 25 13 33Z')),
    noborder:()=>'',
    ornatesteel:()=>four(path(s,3,'M8 8H50L33 15 16 33 9 55Z',3))+four(pin(17,17,1)),
    shale:()=>repeatGrid(2,2,i=>rot(i===0||i===3?0:90,plate(m,0,10,64,11,3)+plate(m,0,42,64,11,3),32)),
    steelframe:()=>plate(s,60,0,8,128,2)+plate(s,0,60,128,8,2),
    stone:()=>four(plate(f.ramp('888589'),39,2,50,9,2))
   }
   const edging=rails(style==='noborder'?3:6,style==='steelframe'?s:m)
   return glints(m)+ornaments[style]()+edging
  }
  const diagonal=repeat(7,i=>at((i-3)*128/3,0,path(m,2,'M0 0H24L152 128H128Z',3)+path(m,4,'M4 0H9L134 128Z')))
  const mark=path(m,4,'M1 1H39L1 39Z')+path(m,1,'M127 127H89L127 89Z')
  const tile=rot(90*(index%4),mark)
  const styles={
   array:()=>pave(m,'running_bond')+rails(5),
   cells:()=>pave(m,'honeycomb_paving'),
   braid:()=>base+braid+rails(6)+(material==='coal_block'?grit:''),
   chaotic_bricks:()=>rot(90*(index%4),pave(m,'flagstone'))+grit,
   circular:()=>rough(m)+ring(m,64,64,1.45)+spin(8,gem(m,64,21,.45))+ring(m,64,64,.79)+rails(10),
   cobble:()=>pave(m,'flagstone')+rails(8),
   crude_horizontal:()=>strips(4,1)+rails(7),
   crude_vertical:()=>rot(90,strips(4,1))+rails(7),
   cut:()=>base+ashlar(m,0,0,128,128,index)+grit+
    at(22+index*13%74,19+index*23%74,path(m,2,'M0 0L17 10 26 9 19 15 12 13Z')),
   dent:()=>base+repeatGrid(3,3,i=>plate(m,3,3,37,37,5,true))+rails(6),
   encased:()=>boards(m,5)+rails(14)+four(pin(12,12,.88)),
   encased_bricks:()=>pave(m,'running_bond')+rails(11),
   encased_large:()=>boards(m,3)+rails(18),
   encased_smooth:()=>base+alpha(.39,strips(2,1))+rails(12),
   french:()=>pave(m,'running_bond')+grit+tile,
   jellybean:()=>base+repeatGrid(3,4,i=>plate(m,2,3,39,27,10)),
   large:()=>strips(2,2)+rails(8),
   large_tile:()=>base+alpha(.46,mark)+rails(8),
   legacy:()=>f.wool(m)+repeatGrid(4,4,i=>path(m,i%2?2:4,'M0 6L7 3 22 11 9 10Z'))+rails(6),
   llama:()=>f.wool(m)+four(repeat(6,i=>at(i*16+16,10,
    path(m,4,'M0 6L7 0 16 6V12L7 6 0 12Z'))))+gem(m,64,64,.52)+rails(6),
   log_bordered:()=>boards(m,4)+rails(16,h),
   masonry:()=>pave(m,'square_paving')+grit,
   mosaic:()=>pave(m,'windmill_weave')+rails(6),
   paneling:()=>rot(90,boards(m,3))+rails(12),
   reinforced:()=>base+grit+cross+rails(9,s),
   reinforcedcobble:()=>pave(m,'flagstone')+cross+rails(10,s),
   shipping_crate:()=>boards(m,5)+cross+rails(13)+four(pin(10,10,1)),
   slant:()=>base+diagonal,
   smooth:()=>base+alpha(.4,boards(m,3))+rails(5),
   sunken:()=>base+plate(m,11,11,106,106,12,true)+plate(m,21,21,86,86,6,true)+rails(8),
   tiles_medium:()=>pave(m,'square_paving')+grit,
   vertical:()=>rot(90,strips(4,index)+grit),
   weaver:()=>base+braid+four(gem(m,64,32,.52))+rails(7),
   zag:()=>base+repeat(4,i=>at(0,32*i,path(m,2,'M0 0L64 18 128 0V12L64 30 0 12Z',2)))+rails(6)
  }
  const art=styles[style]()
  return polish(material,m,art)
 }
 // Athena GiantBlockModel reads quadrants in rows of two. The non-giant granite and diorite
 // arrays are regular connected edges, so they go through face() instead.
 function connected(style,material,index){
  const array=style==='array'&&material!=='granite'&&material!=='diorite'
  if(!array&&!['slant','masonry','jellybean','cells','zag'].includes(style))return face(style,material,index)
  const m=f.color(swatches,material)
  const wall=(rows,columns,stagger,corner)=>masonry({
   bounded:true,rows,columns,stagger,corner,edge:1.6,color:m[3],mortar:m[1],variation:14,seed:52
  })
  function design(){
   if(array)return wall(8,3,.5,1.5)
   if(style==='masonry')return wall(8,4,.5,1)
   if(style==='jellybean')return wall(6,3,.5,5)
   if(style==='cells')return pave(m,'honeycomb_paving')
   if(style==='slant'){
    // A break every 64 units, staggered on alternating courses.
    const course=path(m,2,'M0 0L32 0 160 128H128Z',2)+path(m,4,'M4 0H8L136 128H132Z')
    const joint=path(m,1,'M24 24L56 24V26L26 26Z M88 88L120 88V90L90 90Z')
    return fill(m,3)+repeat(6,i=>at(64*(i-3),0,course+joint))
   }
   return fill(m,2)+repeat(6,i=>at(0,32*i-32,
    path(m,4,'M0 0L64 18 128 0V17L64 35 0 17Z',2)+path(m,3,'M4 3L64 19 124 3 65 23Z')))
  }
  const drawing=polish(material,m,design())
  return fit(-128*(index%2),-128*Math.floor(index/2),256,256,drawing)
 }
 function guide(mini){
  const m=f.ramp('686267')
  return alpha(mini?.38:1,four(path(m,1,'M0 24H24V0H30V30H0Z M32 65V32H65V38H38V65Z')))
 }
 const direct=require('./direct.cjs')({...f,polish,rough},swatches,face,glints)
 return key=>{
  if(!key.startsWith('block/ctm/'))return direct(key)
  const [,,style,material,id]=key.split('/')
  if(!id)return guide(material.startsWith('mini'))
  if(/^\d+$/.test(id)){
   const sprite=connected(style,material,Number(id))
   if(style==='log_bordered'&&material==='crimson_planks'&&id!=='1'){
    return pulse(5,i=>sprite+alpha(.12+.08*i,path(b,4,'M0 16L46 21 99 16 64 25Z')))
   }
   return sprite
  }
  const grid=id.match(/-(\d)x\d$/)
  if(!grid&&!id.endsWith('ctm'))return face(style,material,0)
  const count=grid?Number(grid[1]):2
  // Use individual viewports to keep off-tile bevels and joins out of adjacent cells.
  return repeatGrid(count,count,i=>fit(0,0,128/count,128/count,connected(style,material,grid?i:i+1)))
 }
}

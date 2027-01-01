// Preserve Athena's paths. Individual faces and overview sheets are generated from the same drawings.
module.exports=(kit,components)=>{
 const base=require('../../Workshop/finishes.cjs')(components?components.toolkit(kit):kit)
 const f=components?components.bind(base):base
 const {plate,path,paint,fill,gem,repeat,at,rot,mirror,group,frame,alpha,ring,boards,board,flange,
  four,spin,pin,ashlar,pave,repeatGrid,slab,match,ramp,timber,dyes,rock,pulse,gear,place,neutral}=f
 const {d,b,s,h,q}=f.c
 const swatches={...rock,...timber,...dyes,iron_block:'adbcc5',gold_block:'f0ba3c',
  bricks:'a55849',nether_brick:'532935',coal_block:'383441',
  diamond_block:'5ee5e4',emerald_block:'32cd79',end_stone:'d7d794',glowstone:'ebbf6c',ice:'9dc3f0',
  lapis_block:'274cad',prismarine:'5aaf9c',purpur:'bf8dbc',redstone_block:'b82324',glass:'a7dfe9'}
 // NeoForge uses the cutout layer here. A translucent wash on the whole pane blocks the view.
 const glints=m=>path(m,5,'M8 39L39 8H46L8 46Z M22 42L43 21 39 31Z M92 113L116 89 112 99Z')
 function face(style,material,index){
  const m=f.color(swatches,material)
  // Athena consumes 1 for four-way interiors and 4 for a missing diagonal inside a joint.
  const horizontal=index===3,vertical=index===2
  const rails=(width=10,metal=m)=>{
   if(index===1)return ''
   if(index===4)return four(plate(metal,0,0,width,width,1))
   const top=plate(metal,0,0,128,width,2)
   const pair=top+rot(180,top)
   return (vertical?'':pair)+(horizontal?'':rot(90,pair))
  }
  const base=fill(m,3)
  const dots=repeatGrid(4,4,i=>gem(m,16,16,.51))
  const strips=(count,code)=>repeat(count,i=>board(m,0,i*128/count,128,128/count,i+code))
  const grit=repeat(6,j=>at((index*31+j*17)%107+10,(j*47+index*7)%106+10,
   path(m,j%2?4:1,'M-5 1L4 -3 7 -1 1 1Z')))
  const beam=plate(m,0,53,128,22,3)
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
    stone:()=>four(plate(h,40,2,48,8,2))
   }
   const edging=style==='noborder'?'':rails(6,style==='steelframe'?s:m)
   return glints(m)+ornaments[style]()+edging
  }
  const diagonal=repeat(7,i=>at(43*i-129,0,path(m,2,'M0 0H24L152 128H128Z',3)+path(m,4,'M4 0H9L134 128Z')))
  const mark=path(m,4,'M1 1H39L1 39Z')+path(m,1,'M127 127H89L127 89Z')
  const tile=rot(90*(index%4),mark)
  const styles={
   array:()=>base+plate(m,4,4,120,120,10,true)+repeatGrid(3,3,i=>plate(m,11,11,21,21,3))+tile,
   cells:()=>pave(m,'honeycomb_paving')+tile,
   braid:()=>base+braid+rails(6)+(material==='coal_block'?grit:''),
   chaotic_bricks:()=>rot(90*(index%4),pave(m,'flagstone'))+grit,
   circular:()=>base+spin(8,gem(m,64,23,.49))+ring(m,64,64,1.54)+ring(m,64,64,.89)+rails(6),
   cobble:()=>pave(m,'flagstone')+rails(8),
   crude_horizontal:()=>strips(index%2?4:5,index)+grit,
   crude_vertical:()=>rot(90,strips(index%2?4:5,index)+grit),
   cut:()=>base+ashlar(m,0,0,128,128,index)+grit+
    at(22+index*13%74,19+index*23%74,path(m,2,'M0 0L17 10 26 9 19 15 12 13Z')),
   dent:()=>base+repeatGrid(3,3,i=>plate(m,3,3,37,37,5,true))+rails(6),
   encased:()=>boards(m,5)+rails(14)+four(pin(12,12,.88)),
   encased_bricks:()=>pave(m,'running_bond')+rails(11),
   encased_large:()=>boards(m,3)+rails(18),
   encased_smooth:()=>base+alpha(.39,strips(2,1))+rails(12),
   french:()=>pave(m,'running_bond')+grit+tile,
   jellybean:()=>base+repeatGrid(3,4,i=>plate(m,2,3,39,27,10))+tile,
   large:()=>strips(2,2)+rails(8),
   large_tile:()=>base+alpha(.46,mark)+rails(8),
   legacy:()=>base+repeatGrid(8,8,i=>path(m,i%2?2:4,'M0 2L7 0 16 7 9 6Z'))+rails(6),
   llama:()=>base+repeat(4,i=>at(0,i*32,path(m,4,'M0 0L32 16 64 0 96 16 128 0V9L96 25 64 9 32 25 0 9Z')))+rails(5),
   log_bordered:()=>boards(m,4)+rails(16,h),
   masonry:()=>pave(m,'square_paving')+grit,
   mosaic:()=>pave(m,'windmill_weave')+rails(6),
   paneling:()=>rot(90,boards(m,3))+rails(12),
   reinforced:()=>base+grit+cross+rails(9,s),
   reinforcedcobble:()=>pave(m,'flagstone')+cross+rails(10,s),
   shipping_crate:()=>boards(m,5)+cross+rails(13)+four(pin(10,10,1)),
   slant:()=>base+diagonal+tile,
   smooth:()=>base+alpha(.4,boards(m,3))+rails(5),
   sunken:()=>base+plate(m,11,11,106,106,12,true)+plate(m,21,21,86,86,6,true)+rails(8),
   tiles_medium:()=>pave(m,'square_paving')+grit,
   vertical:()=>rot(90,strips(4,index)+grit),
   weaver:()=>base+braid+four(gem(m,64,32,.52))+rails(7),
   zag:()=>base+repeat(4,i=>at(0,32*i,path(m,2,'M0 0L64 18 128 0V12L64 30 0 12Z',2)))+rails(6)
  }
  const art=styles[style]()
  return material==='ice'?alpha(.74,art):art
 }
 const direct=require('./direct.cjs')(f,swatches,face,glints)
 return key=>{
  if(!key.startsWith('block/ctm/'))return direct(key)
  const [,,style,material,id]=key.split('/')
  if(!id)return place(4,4,120,gear(b,64,64,material.startsWith('mini')?.84:1.35))
  if(/^\d+$/.test(id)){
   const sprite=face(style,material,Number(id))
   if(style==='log_bordered'&&material==='crimson_planks'&&id!=='1'){
    return pulse(5,i=>sprite+alpha(.12+.08*i,path(b,4,'M0 16L46 21 99 16 64 25Z')))
   }
   return sprite
  }
  const grid=id.match(/-(\d)x\d$/)
  if(!grid&&!id.endsWith('ctm'))return face(style,material,0)
  const count=grid?Number(grid[1]):2
  return repeatGrid(count,count,i=>at(0,0,face(style,material,grid?i:i+1),1/count))
 }
}

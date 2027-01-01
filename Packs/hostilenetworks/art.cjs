module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {seal, filter, figure, arrow}=f
 const {s, b, v, k}=f.c
 const dir=(color,angle)=>arrow(color,64,64,1.84,angle)
 const fab=(color,angle)=>seal(color,dir(color,angle))
 const art={
  'gui/sprites/widget/fab_left':()=>
   fab(s,180),
  'gui/sprites/widget/fab_left_hovered':()=>
   fab(b,180),
  'gui/sprites/widget/fab_right':()=>
   fab(s,0),
  'gui/sprites/widget/fab_right_hovered':()=>
   fab(b,0),
  'gui/sprites/widget/left':()=>
   dir(s,180),
  'gui/sprites/widget/left_hovered':()=>
   dir(b,180),
  'gui/sprites/widget/right':()=>
   dir(s,0),
  'gui/sprites/widget/right_hovered':()=>
   dir(b,0),
  'item/fab_directive':()=>
   filter(k,figure(v)),
 }
 return key=>art[key]?.()
}

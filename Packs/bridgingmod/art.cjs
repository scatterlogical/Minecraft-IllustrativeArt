module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {path, plate, gem, arrow, four}=f
 const {s, l, r, v, q}=f.c
 const frame=color=>four(path(color,3,'M5 41V5H45L40 15H15V36Z',4))
 const dir=angle=>arrow(q,64,64,1.75,angle)
 const art={
  'gui/config/bridging_outline':()=>
   frame(l),
  'gui/config/non_bridging_outline':()=>
   frame(r),
  'gui/config/outline_colour':()=>
   frame(s)+gem(v,64,64,1.4),
  'gui/config/show_crosshair':()=>
   four(plate(q,58,8,12,42,3)),
  'gui/sprites/indicator/down':()=>
   dir(90),
  'gui/sprites/indicator/horizontal':()=>
   dir(0),
  'gui/sprites/indicator/up':()=>
   dir(-90),
 }
 return key=>art[key]?.()
}

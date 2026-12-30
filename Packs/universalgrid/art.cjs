module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {rot, plate}=f
 const {s, d}=f.c

 const art={
  'gui/sprites/selected_tab':()=>
   plate(s,0,0,128,128,9),
  'gui/sprites/selected_tab_bottom':()=>
   rot(180,plate(s,0,0,128,128,9)),
  'gui/sprites/unselected_tab':()=>
   plate(d,0,0,128,128,9),
 }
 return key=>art[key]?.()
}

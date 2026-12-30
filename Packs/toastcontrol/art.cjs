module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {plate, alpha}=f
 const {b, t, v, y, d}=f.c
 const toast=color=>alpha(.79,plate(color,0,0,128,128,6)+plate(d,3,10,122,108,4,true))
 const art={
  'gui/sprites/toast/translucent/advancement':()=>
   toast(b),
  'gui/sprites/toast/translucent/recipe':()=>
   toast(t),
  'gui/sprites/toast/translucent/system':()=>
   toast(y),
  'gui/sprites/toast/translucent/tutorial':()=>
   toast(v),
 }
 return key=>art[key]?.()
}

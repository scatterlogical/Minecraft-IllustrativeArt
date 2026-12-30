module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {handle, rot, plate, grid}=f
 const {w, h}=f.c

 const art={
  'item/curios_on_a_stick':()=>
   rot(39,handle(h)+plate(w,24,6,80,77,6)+grid(37,17,3,3)),
 }
 return key=>art[key]?.()
}

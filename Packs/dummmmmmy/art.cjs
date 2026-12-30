module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {round, rod, rot, plate, ring, gem, pin}=f
 const {b, w, r, q, h}=f.c
 const dummy=plate(h,54,56,20,65,3)+plate(w,9,55,110,16,4)+plate(b,39,11,50,45,8)+
  pin(53,35,.84)+pin(76,35,.84)+round(q,64,75,.67)+ring(r,64,75,.62)+gem(r,64,75,.54)
 const art={
  'item/target_dummy':()=>
   dummy,
  'particle/straw_0':()=>
   rot(42,rod(b,56,14,14,94)),
  'particle/straw_1':()=>
   rot(-38,rod(q,60,24,10,59)),
 }
 return key=>art[key]?.()
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spin, plate, ring, gear}=f
 const {b, w, h}=f.c

 const art={
  'block/starbuncle_wheel':()=>
   spin(8,plate(h,55,4,18,60,3))+ring(w,64,64,1.72)+gear(b,64,64,.77),
 }
 return key=>art[key]?.()
}

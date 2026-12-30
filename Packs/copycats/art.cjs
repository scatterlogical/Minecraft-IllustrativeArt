module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {slab, plate, gear, four}=f
 const {s, b, t}=f.c

 const art={
  'block/identifiable_texture':()=>
   slab(s)+four(plate(t,5,5,45,16,4))+gear(b,64,64,1.1),
 }
 return key=>art[key]?.()
}

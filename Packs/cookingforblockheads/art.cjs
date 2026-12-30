module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {slab}=f
 const {d}=f.c

 const art={
  'block/toaster_feet':()=>
   slab(d),
 }
 return key=>art[key]?.()
}

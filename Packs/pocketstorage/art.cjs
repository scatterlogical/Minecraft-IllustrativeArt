module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {box, filter}=f
 const {b, v}=f.c

 const art={
  'item/psu':()=>
   filter(v,box(b)),
 }
 return key=>art[key]?.()
}

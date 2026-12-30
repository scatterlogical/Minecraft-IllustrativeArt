module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {seal, ring, arrow}=f
 const {s, t, v}=f.c

 const art={
  'item/module_gravitational_modulating_additional_unit':()=>
   seal(s,ring(v,64,64,1.4)+arrow(t,64,64,1,-90)),
 }
 return key=>art[key]?.()
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, mark, pulse}=f
 const {b, a}=f.c

 const art={
  'items/immolation_blade':()=>
   pulse(10,(i,x)=>mark(a,"sword")+spark(b,90,34,.52+.29*x)),
 }
 return key=>art[key]?.()
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {figure, machine}=f
 const {b, t}=f.c

 const art={
  'block/contraption_claim_block':()=>
   machine(b,figure(t)),
 }
 return key=>art[key]?.()
}

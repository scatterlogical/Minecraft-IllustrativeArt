module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {round, spark}=f
 const {q, e}=f.c

 const art={
  'item/frozen_pearl':()=>
   round(e,64,64,1.05)+spark(q),
 }
 return key=>art[key]?.()
}

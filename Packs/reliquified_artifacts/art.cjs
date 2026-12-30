module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, dust}=f
 const {q, m}=f.c

 const art={
  'item/mimi_dust':()=>
   dust(m)+spark(q,81,52,.44),
 }
 return key=>art[key]?.()
}

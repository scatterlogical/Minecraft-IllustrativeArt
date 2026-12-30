module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {path, neutral}=f
 const {e}=f.c

 const art={
  'particle/rain':()=>
   neutral(path(e,4,"M58 1H70L67 117 63 127 59 118Z")),
 }
 return key=>art[key]?.()
}

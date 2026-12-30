module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {gear, neutral}=f
 const {s}=f.c

 const art={
  'slot/curios':()=>
   neutral(gear(s,64,64,1.14)),
 }
 return key=>art[key]?.()
}

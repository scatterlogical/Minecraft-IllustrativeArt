module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {plate}=f
 const {d}=f.c

 const art={
  'gui/sprites/background':()=>
   plate(d,0,0,128,128,5),
 }
 return key=>art[key]?.()
}

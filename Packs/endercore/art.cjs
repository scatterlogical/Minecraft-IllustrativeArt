module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {mark}=f
 const {l}=f.c

 const art={
  'gui/sprites/icon/checkmark':()=>
   mark(l,"yes"),
 }
 return key=>art[key]?.()
}

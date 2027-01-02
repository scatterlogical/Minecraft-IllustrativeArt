module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {boot, alpha}=f
 const {e}=f.c

 const art={
  'item/glassboots':()=>
   alpha(.75,boot(e)),
 }
 return key=>art[key]?.()
}

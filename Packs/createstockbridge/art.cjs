module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {filter, arrow}=f
 const {b, t}=f.c

 const art={
  'gui/remote_item':()=>
   filter(t,arrow(b,64,64,1.6)),
 }
 return key=>art[key]?.()
}

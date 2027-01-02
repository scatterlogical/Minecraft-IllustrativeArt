module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {machine, link, at, pin}=f
 const {s, b, w, d, h}=f.c

 const art={
  'item/transmission_chain':()=>
   link(s)+pin(64,64,1.4),
  'item/transmission_chain_old':()=>
   link(h),
 }
 return key=>art[key]?.()
}

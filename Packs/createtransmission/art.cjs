module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {machine, link, at, pin}=f
 const {s, b, w, d, h}=f.c

 const art={
  'block/andesite_chain_casing':()=>
   machine(s,link(d)),
  'block/brass_chain_casing':()=>
   machine(b,link(d)),
  'block/chain':()=>
   link(s),
  'block/chain_scroll':()=>
   ({w:128,h:256,body:link(s)+at(0,128,link(s))}),
  'block/transmission_chain':()=>
   link(d),
  'item/transmission_chain':()=>
   link(s)+pin(64,64,1.4),
  'item/transmission_chain_old':()=>
   link(h),
 }
 return key=>art[key]?.()
}

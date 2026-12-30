module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {magnify, gear, arrow}=f
 const {b, t}=f.c

 const art={
  'item/network_analyser':()=>
   magnify(t,gear(b,64,64,1.2)),
  'item/tick_analyser':()=>
   magnify(b,arrow(t,64,65,1.38,-50)),
 }
 return key=>art[key]?.()
}

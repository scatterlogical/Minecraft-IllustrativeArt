module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {drop, flask, seal, arrow}=f
 const {s, b, t, l, v}=f.c

 const art={
  'item/module/chemical_module_mk1':()=>
   seal(s,flask(t)),
  'item/module/chemical_module_mk2':()=>
   seal(b,flask(t)),
  'item/module/chemical_refill_module':()=>
   seal(t,flask(l)+arrow(b,97,80,.74,-90)),
  'item/upgrade/chemical_upgrade':()=>
   seal(v,drop(t)),
 }
 return key=>art[key]?.()
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {drop, slab, vent, machine, ring}=f
 const {s, t, d}=f.c

 const art={
  'block/pump_bottom':()=>
   slab(d)+ring(s,64,64,1.33),
  'block/pump_side':()=>
   vent(s),
  'block/pump_top':()=>
   machine(s,drop(t)),
 }
 return key=>art[key]?.()
}

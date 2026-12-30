module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, drop, seal, jewel, slab, vent, ring, arrow}=f
 const {s, b, t, v, d, u, e}=f.c

 const art={
  'block/machine_bottom':()=>
   slab(d),
  'block/machine_divider':()=>
   vent(d),
  'block/machine_side':()=>
   vent(s),
  'block/machine_top':()=>
   slab(s)+ring(s,64,64,1.25),
  'item/dripping_upgrade':()=>
   seal(s,drop(u)),
  'item/max_storage_upgrade':()=>
   seal(v,arrow(b,64,64,1.65,-90)),
  'item/obsidian_upgrade':()=>
   seal(d,jewel(v)),
  'item/water_generator_upgrade':()=>
   seal(t,drop(e)+spark(b,74,60,.58)),
 }
 return key=>art[key]?.()
}

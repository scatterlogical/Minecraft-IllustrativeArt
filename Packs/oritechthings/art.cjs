module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {drop, bolt, gun, box, machine, eye, ring, gear, arrow}=f
 const {b, t, l, r, a, v, d, m, j, g, o}=f.c

 const art={
  'block/addon_block_acceptor':()=>
   machine(t,arrow(g,64,64,1.7)),
  'block/addon_block_capacitor':()=>
   machine(o,bolt(b)),
  'block/addon_block_cross_dimensional':()=>
   machine(v,ring(m,64,64,1.36)),
  'block/addon_block_efficiency':()=>
   machine(l,drop(g)),
  'block/addon_block_efficient_speed':()=>
   machine(t,bolt(l)),
  'block/addon_block_processing':()=>
   machine(o,gear(b,64,64,1.2)),
  'block/addon_block_speed':()=>
   machine(r,bolt(a)),
  'item/advanced_target_designator':()=>
   gun(d,eye(j)),
  'item/frame_placer':()=>
   gun(o,box(b)),
 }
 return key=>art[key]?.()
}

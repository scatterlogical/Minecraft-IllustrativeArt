module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {round, bolt, rod, box, slab, vent, machine, rot, repeat:n, plate, gear, pin, place}=f
 const {s, b, t, d, u, e}=f.c
 const sail=rot(45,plate(b,24,24,80,80,4)+n(4,i=>plate(u,28+18*i,27,18,73,2))+pin(64,64,1.4))
 const art={
  'block/em_railejector_controller':()=>
   machine(d,gear(t,64,64,1.2)),
  'block/em_railejector_gun':()=>
   vent(d),
  'block/particle':()=>
   slab(s),
  'block/ray_receiver_base':()=>
   slab(d),
  'block/ray_receiver_lens':()=>
   slab(s)+round(t,64,64,1.23),
  'block/ray_receiver_plate':()=>
   slab(s),
  'item/beam':()=>
   rot(45,rod(e,55,3,18,122)),
  'item/beam_package':()=>
   box(s)+place(19,16,90,bolt(e)),
  'item/solar_sail':()=>
   sail,
  'item/solar_sail_package':()=>
   box(b)+place(24,17,82,sail),
 }
 return key=>art[key]?.()
}

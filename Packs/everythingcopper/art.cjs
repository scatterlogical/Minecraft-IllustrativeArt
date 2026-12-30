module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {bucket, inset, fire, slab, vent, paint:p, plate, ring, place, ramp}=f
 const {t, a, d, u, g, o}=f.c
 const aged=ramp('ae775d'),oxide=ramp('4aa895'),worn=ramp('669983')
 const lamp=(color,flame)=>ring(color,64,23,.49)+plate(color,21,32,86,84,11)+plate(d,30,42,68,62,4,true)+
  place(27,34,74,fire(flame))+plate(color,13,28,102,15,6)+plate(color,17,101,94,15,6)
 const hopper=color=>p(color,[[2,'M7 20H121V54L78 87V118H50V87L7 54Z',5],
  [3,'M10 36H72L62 114H53V84L10 53Z'],[5,'M15 43H26L39 73 16 52Z']])+plate(color,5,13,118,26,7)
 const pot=bucket(o)+plate(o,22,99,25,22)+plate(o,81,99,25,22)+plate(d,6,26,116,15)
 const art={
  'block/copper_cauldron_bottom':()=>
   slab(o),
  'block/copper_cauldron_inner':()=>
   inset(o,1),
  'block/copper_cauldron_side':()=>
   vent(o),
  'block/oxidised_copper_hopper_inside':()=>
   inset(t,1),
  'item/copper_bucket':()=>
   bucket(o),
  'item/copper_cauldron':()=>
   pot,
  'item/copper_hopper':()=>
   hopper(o),
  'item/copper_lantern':()=>
   lamp(o,a),
  'item/copper_lava_bucket':()=>
   bucket(o,a),
  'item/copper_soul_lantern':()=>
   lamp(o,g),
  'item/copper_water_bucket':()=>
   bucket(o,u),
  'item/exposed_copper_hopper':()=>
   hopper(aged),
  'item/exposed_copper_lantern':()=>
   lamp(aged,a),
  'item/exposed_copper_soul_lantern':()=>
   lamp(aged,g),
  'item/oxidized_copper_hopper':()=>
   hopper(oxide),
  'item/oxidized_copper_lantern':()=>
   lamp(oxide,a),
  'item/oxidized_copper_soul_lantern':()=>
   lamp(oxide,g),
  'item/weathered_copper_hopper':()=>
   hopper(worn),
  'item/weathered_copper_lantern':()=>
   lamp(worn,a),
  'item/weathered_copper_soul_lantern':()=>
   lamp(worn,g),
 }
 return key=>art[key]?.()
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {bolt, slab, vent, machine, ring}=f
 const {s, b, a, y, d}=f.c

 const art={
  'block/charging_station_bottom':()=>
   vent(d),
  'block/charging_station_frontoff':()=>
   machine(s,bolt(y)),
  'block/charging_station_fronton':()=>
   machine(s,bolt(a)),
  'block/charging_station_side':()=>
   vent(s),
  'block/charging_station_top':()=>
   slab(s)+ring(d,64,64,1.52)+bolt(b),
 }
 return key=>art[key]?.()
}

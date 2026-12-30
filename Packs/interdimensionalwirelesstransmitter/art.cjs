module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {flange, slab, plate, gem, four, ramp}=f
 const {s, d}=f.c
 const band=color=>four(plate(color,44,11,40,11,3))+gem(color,64,64,1.46)
 const art={
  'block/interdimensional_wireless_transmitter/base':()=>
   slab(d)+flange(s),
  'block/interdimensional_wireless_transmitter/cutouts/black':()=>
   band(ramp("252431")),
  'block/interdimensional_wireless_transmitter/cutouts/blue':()=>
   band(ramp("3755b8")),
  'block/interdimensional_wireless_transmitter/cutouts/brown':()=>
   band(ramp("79462e")),
  'block/interdimensional_wireless_transmitter/cutouts/cyan':()=>
   band(ramp("1495a3")),
  'block/interdimensional_wireless_transmitter/cutouts/gray':()=>
   band(ramp("696065")),
  'block/interdimensional_wireless_transmitter/cutouts/green':()=>
   band(ramp("517c39")),
  'block/interdimensional_wireless_transmitter/cutouts/inactive':()=>
   band(ramp("40394a")),
  'block/interdimensional_wireless_transmitter/cutouts/light_blue':()=>
   band(ramp("69bdef")),
  'block/interdimensional_wireless_transmitter/cutouts/light_gray':()=>
   band(ramp("b8b2ac")),
  'block/interdimensional_wireless_transmitter/cutouts/lime':()=>
   band(ramp("8ddb25")),
  'block/interdimensional_wireless_transmitter/cutouts/magenta':()=>
   band(ramp("c441bd")),
  'block/interdimensional_wireless_transmitter/cutouts/orange':()=>
   band(ramp("eb8329")),
  'block/interdimensional_wireless_transmitter/cutouts/pink':()=>
   band(ramp("f689aa")),
  'block/interdimensional_wireless_transmitter/cutouts/purple':()=>
   band(ramp("7937b6")),
  'block/interdimensional_wireless_transmitter/cutouts/red':()=>
   band(ramp("b52d32")),
  'block/interdimensional_wireless_transmitter/cutouts/white':()=>
   band(ramp("f4eee2")),
  'block/interdimensional_wireless_transmitter/cutouts/yellow':()=>
   band(ramp("f7dc39")),
 }
 return key=>art[key]?.()
}

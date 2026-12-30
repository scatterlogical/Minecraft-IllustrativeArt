module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {round, spark, drop, rod, machine, rot, repeat:n, plate, gear, gem, pin, place}=f
 const {s, b, a, q, d, u, e, h, o}=f.c
 const cake=color=>round(color,64,73,1.17)+plate(color,13,46,103,38,9)+
  rot(-7,plate(q,12,24,104,45,18))+n(5,i=>gem(color,31+i*16,42+i%2*9,.42))
 const plug=color=>rot(38,plate(d,28,80,72,29,5)+rod(color,50,10,28,76)+
  n(3,i=>plate(q,35,25+i*18,58,16,5))+plate(color,25,79,78,17,6))
 const art={
  'block/electric_pump/block':()=>
   machine(o,drop(u)),
  'block/servo_motor/block':()=>
   machine(s,gear(o,64,64,1.2)),
  'item/chocolate_cake':()=>
   cake(h),
  'item/connector':()=>
   plug(o),
  'item/connector_gold':()=>
   plug(b),
  'item/honey_cake':()=>
   cake(a),
  'item/large_connector':()=>
   place(0,0,128,plug(s))+pin(64,87,1.1),
  'item/small_light_connector':()=>
   place(12,12,104,plug(e))+spark(q,76,20,.59),
 }
 return key=>art[key]?.()
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {round, spark, fire, slab, machine, plate, boards}=f
 const {b, t, a, q, e, h}=f.c

 const art={
  'block/feral_flare_lantern':()=>
   machine(b,fire(t)),
  'block/megatorch':()=>
   boards(h,4)+plate(b,0,18,128,18,3),
  'block/megatorch_top':()=>
   slab(h)+fire(a),
  'item/frozen_pearl':()=>
   round(e,64,64,1.05)+spark(q),
 }
 return key=>art[key]?.()
}

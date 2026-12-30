module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, fire, handle, machine, glass, pulse, rot, place}=f
 const {b, t, a, d, e}=f.c
 const lamp=color=>pulse(4,i=>fire(color,[-2,1,3,0][i]))
 const art={
  'block/allamp':()=>
   machine(b,spark(a)),
  'block/fire_lit_l':()=>
   lamp(a),
  'block/fire_lit_s':()=>
   place(20,28,88,fire(a)),
  'block/glass':()=>
   glass(e),
  'block/soul_fire_lit_l':()=>
   lamp(t),
  'block/soul_fire_lit_s':()=>
   place(20,28,88,fire(t)),
  'item/soul_wand':()=>
   rot(38,handle(d)+place(23,1,82,fire(t))),
 }
 return key=>art[key]?.()
}

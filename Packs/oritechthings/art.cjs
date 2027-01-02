module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {drop, bolt, gun, box, machine, eye, ring, gear, arrow}=f
 const {b, t, l, r, a, v, d, m, j, g, o}=f.c

 const art={
  'item/advanced_target_designator':()=>
   gun(d,eye(j)),
  'item/frame_placer':()=>
   gun(o,box(b)),
 }
 return key=>art[key]?.()
}

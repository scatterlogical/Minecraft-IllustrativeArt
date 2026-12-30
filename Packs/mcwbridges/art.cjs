module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {fire, rod, rot, plate, ring, boards, place}=f
 const {b, w, r, a, d}=f.c

 const art={
  'block/red_stripped_wood':()=>
   rot(90,boards(r,3)),
  'item/bridge_lantern':()=>
   ring(b,64,24,.51)+plate(d,25,27,78,88,8)+place(27,33,75,fire(a))+plate(b,22,102,84,14,3),
  'item/bridge_torch':()=>
   rod(w,53,42,23,79)+place(30,2,68,fire(a)),
 }
 return key=>art[key]?.()
}

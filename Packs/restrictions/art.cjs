module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {boot, slab, vent, machine, arrow, four, alpha}=f
 const {s, b, w, t, l, d, e}=f.c

 const art={
  'block/attractor':()=>
   machine(t,four(arrow(b,64,38,.57,90))),
  'block/onewayn':()=>
   machine(s,arrow(l,64,64,1.45,-90)),
  'block/oneways':()=>
   machine(s,arrow(l,64,64,1.45,90)),
  'block/pusher':()=>
   machine(w,four(arrow(b,64,32,.62,-90))),
  'block/side':()=>
   slab(d),
  'block/sideone':()=>
   vent(s),
  'item/glassboots':()=>
   alpha(.75,boot(e)),
 }
 return key=>art[key]?.()
}

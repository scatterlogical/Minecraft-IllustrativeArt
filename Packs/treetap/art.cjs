module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {inset, slab, rot, plate, boards}=f
 const {s, w, q, d, h}=f.c
 const side=color=>rot(90,boards(color,5))+plate(d,0,9,128,13,3)+plate(d,0,101,128,13,3)
 const art={
  'block/bucket_bottom':()=>
   slab(s),
  'block/bucket_side':()=>
   side(s),
  'block/bucket_top':()=>
   inset(s,1),
  'block/ceramic_bucket_bottom':()=>
   slab(q),
  'block/ceramic_bucket_side':()=>
   side(q),
  'block/ceramic_bucket_top':()=>
   inset(q,1),
  'block/tap':()=>
   boards(h,4)+plate(s,0,44,128,40,4),
  'block/wooden_bucket_bottom':()=>
   boards(w,4),
  'block/wooden_bucket_side':()=>
   side(w),
  'block/wooden_bucket_top':()=>
   inset(h,1),
 }
 return key=>art[key]?.()
}

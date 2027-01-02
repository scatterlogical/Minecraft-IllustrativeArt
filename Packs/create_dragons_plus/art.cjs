module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {liquid, bucket, flange, frame, inset, fire, seal, box, slab, glass, fill, path, plate, ring,
  pin, place, alpha, neutral}=f
 const {s, b, t, r, a, v, y, q, d, m, e, k}=f.c
 const art={
  'fluid/dragon_breath_flow':()=>
   liquid(m,true),
  'fluid/dragon_breath_still':()=>
   glass(m)+alpha(.54,fill(m,2)),
  'fluid/dye_flow':()=>
   liquid(y,true),
  'fluid/dye_still':()=>
   liquid(y),
  'item/blaze_upgrade_smithing_template':()=>
   seal(k,fire(a)),
  'item/dragon_breath_bucket':()=>
   bucket(s,m),
  'item/dye_bucket':()=>
   bucket(s),
  'item/dye_bucket_overlay':()=>
   neutral(path(y,4,"M18 30L39 24H94L110 30 95 37 88 74 75 68 74 39H36Z")),
  'item/package/rare_blaze':()=>
   box(r)+place(41,37,62,fire(a)),
  'item/package/rare_marble_gate':()=>
   box(q)+place(36,35,64,ring(b,64,64,1.5)),
 }
 return key=>art[key]?.()
}

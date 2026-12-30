module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {spark, fire, disc, jewel, slab, rot, repeat:n, fill, ring, gem, four, boards}=f
 const {b, w, t, a, u, e, h, k, o}=f.c

 const art={
  'block/burning_sand':()=>
   fill(h,3)+n(21,i=>gem(a,5+i*43%118,5+i*31%118,.28)),
  'block/burning_wood_side':()=>
   rot(90,boards(h,5))+fire(a),
  'block/burning_wood_top':()=>
   boards(w,4)+ring(o,64,64,1.52),
  'block/creepvine_seed':()=>
   jewel(a),
  'block/crown_stone':()=>
   slab(k)+four(gem(b,64,23,.71)),
  'item/music_disc_seafoam':()=>
   disc(t)+spark(e),
  'item/music_disc_snells_window':()=>
   disc(u)+spark(b),
 }
 return key=>art[key]?.()
}

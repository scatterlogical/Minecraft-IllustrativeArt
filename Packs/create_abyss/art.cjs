module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {spark, fire, disc, jewel, slab, rot, repeat:n, fill, ring, gem, four, boards}=f
 const {b, w, t, a, u, e, h, k, o}=f.c

 const art={
  'item/music_disc_seafoam':()=>
   disc(t)+spark(e),
  'item/music_disc_snells_window':()=>
   disc(u)+spark(b),
 }
 return key=>art[key]?.()
}

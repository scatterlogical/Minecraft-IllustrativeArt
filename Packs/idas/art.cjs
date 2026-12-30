module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {disc, paint:p}=f
 const {t, l, a, d}=f.c

 const art={
  'item/disc_fragment_slither':()=>
   p(d,[[3,"M16 22L91 45 102 92 67 109 34 78Z",4],[4,"M20 26L83 47 52 46Z"]]),
  'item/music_disc_calidum':()=>
   disc(a),
  'item/music_disc_slither':()=>
   disc(l),
  'item/music_disc_slither_old':()=>
   disc(t),
 }
 return key=>art[key]?.()
}

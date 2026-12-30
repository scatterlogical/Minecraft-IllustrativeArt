module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {round, disc, rot, plate, pin, place}=f
 const {b, w, q, e, h}=f.c
 const cake=round(h,64,69,1.24)+round(b,64,58,1.18)+rot(30,plate(q,45,37,40,30,5))+pin(87,72,1.62)
 const art={
  'block/music_discs/aeronautics/music_disc_cloud_skipper':()=>
   disc(e),
  'block/music_discs/supplementaries/music_disc_heave_ho':()=>
   disc(b),
  'block/music_discs/supplementaries/pancake':()=>
   cake,
  'block/music_discs/supplementaries/pancake_disc':()=>
   disc(w)+place(19,19,90,cake),
 }
 return key=>art[key]?.()
}

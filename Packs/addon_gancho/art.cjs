module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {drop, rod, handle, hook, gun, link, rot, repeat:n, plate, ring, gear, pin}=f
 const {s, b, w, r, h}=f.c
 const spool=rot(-22,plate(s,29,26,70,76,8)+n(6,i=>plate(w,23,27+12*i,82,13,5))+
  plate(b,14,15,100,17,6)+plate(b,14,97,100,17,6)+pin(93,107,1))
 const art={
  'item/conector':()=>
   link(s),
  'item/grapple_swing':()=>
   rot(36,hook(s)+plate(b,35,58,53,27,6)+ring(w,62,91,.8)),
  'item/plunger_launcher_test':()=>
   gun(w,drop(r)),
  'item/plunger_tether':()=>
   rot(35,handle(h)+plate(r,22,22,84,31,7)+plate(r,14,44,100,14,4)),
  'item/spool_joint':()=>
   gear(s,64,64,1.2)+ring(b,64,64,.77),
  'item/tether_spool':()=>
   spool,
  'item/tube':()=>
   rot(42,rod(s,42,6,44,116)+plate(b,37,10,54,18,4)+plate(b,37,100,54,18,4)),
 }
 return key=>art[key]?.()
}

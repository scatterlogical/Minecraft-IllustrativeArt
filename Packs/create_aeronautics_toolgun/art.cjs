module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {bolt, gun, box, mark, gear, pin}=f
 const {s, b, w, t, v}=f.c

 const art={
  'item/aesub_gun':()=>
   gun(s,bolt(b)),
  'item/container':()=>
   box(w),
  'item/container2':()=>
   box(v),
  'item/creative_magnetic_gun':()=>
   gun(v,mark(t,"add")),
  'item/portable_structure_container':()=>
   box(t)+pin(45,79,2),
  'item/survival_structure_tool':()=>
   gun(b,gear(s,64,64,1)),
  'item/text_gun':()=>
   gun(t,mark(b,"info")),
 }
 return key=>art[key]?.()
}

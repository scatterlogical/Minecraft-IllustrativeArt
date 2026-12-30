module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {bolt, seal, rod, mark, rot, path, plate, gem, arrow, place}=f
 const {s, b, w, t, r, v, q, d, e, o}=f.c
 const stick=color=>rot(42,rod(color,54,8,20,112)+plate(b,46,23,36,13)+plate(b,46,87,36,13)+gem(color,64,19,.93))
 const badge=icon=>place(67,68,57,icon)
 const wing=path(e,5,'M14 110L24 42 114 9 89 51 66 55 88 63 57 84 39 84 36 107Z',6)
 const art={
  'item/copper_stick':()=>
   stick(o),
  'item/diamond_stick':()=>
   stick(t),
  'item/iron_stick':()=>
   stick(s),
  'item/netherite_stick':()=>
   stick(d),
  'item/overlay_angel':()=>
   badge(wing),
  'item/overlay_battery':()=>
   badge(bolt(b)),
  'item/overlay_destruction':()=>
   badge(mark(r,"no")),
  'item/template_angel':()=>
   seal(q,wing),
  'item/template_battery':()=>
   seal(q,bolt(b)),
  'item/template_destruction':()=>
   seal(q,mark(r,"no")),
  'item/template_replacement':()=>
   seal(q,arrow(t,64,64,1.7)),
  'item/template_unbreakable':()=>
   seal(q,gem(v,64,64,2.56)),
  'item/wooden_stick':()=>
   stick(w),
 }
 return key=>art[key]?.()
}

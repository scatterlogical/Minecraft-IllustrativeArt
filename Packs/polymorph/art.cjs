module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {path, plate, arrow, four}=f
 const {s, b, t, d}=f.c
 const frame=color=>four(path(color,4,'M2 36V2H44L34 12H13V26Z',3))
 const button=color=>plate(color,2,2,124,124,9)+plate(d,9,9,110,110,6,true)
 const select=color=>button(color)+arrow(color,65,42,1.27)+arrow(color,63,85,1.27,180)
 const art={
  'gui/sprites/current_output':()=>
   frame(t),
  'gui/sprites/current_output_highlighted':()=>
   frame(b),
  'gui/sprites/output_button':()=>
   button(s),
  'gui/sprites/output_button_highlighted':()=>
   button(b),
  'gui/sprites/selector_button':()=>
   select(s),
  'gui/sprites/selector_button_highlighted':()=>
   select(b),
 }
 return key=>art[key]?.()
}

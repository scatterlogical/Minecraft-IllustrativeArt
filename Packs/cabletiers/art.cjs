module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {paper, seal, book, box, mark, arrow}=f
 const {s, b, t, r, v, y, q, d, e, g}=f.c

 const art={
  'gui/sprites/widget/side_button/dont_import':()=>
   mark(r,"no"),
  'gui/sprites/widget/side_button/import_everything':()=>
   arrow(g,64,64,1.7,180),
  'gui/sprites/widget/side_button/import_pattern_outputs':()=>
   box(t),
  'gui/sprites/widget/side_button/import_requested_resources':()=>
   paper(q),
  'gui/sprites/widget/side_button/import_requested_resources_deep':()=>
   book(v),
  'gui/sprites/widget/sided_input':()=>
   seal(s,arrow(e,64,64,1.6)),
  'gui/sprites/widget/sided_input_disabled':()=>
   seal(d,arrow(y,64,64,1.6)),
  'gui/sprites/widget/sided_input_focused':()=>
   seal(b,arrow(g,64,64,1.6)),
 }
 return key=>art[key]?.()
}

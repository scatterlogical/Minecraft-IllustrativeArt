module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {terminal, paper, seal, book, box, mark, link, arrow}=f
 const {s, b, t, r, v, y, q, d, m, e, g}=f.c

 const art={
  'block/interface/creative_active':()=>
   terminal(m,link(g)),
  'block/interface/creative_inactive':()=>
   terminal(m,link(y)),
  'block/interface/elite_active':()=>
   terminal(b,link(g)),
  'block/interface/elite_inactive':()=>
   terminal(b,link(y)),
  'block/interface/mega_active':()=>
   terminal(v,link(g)),
  'block/interface/mega_inactive':()=>
   terminal(v,link(y)),
  'block/interface/ultra_active':()=>
   terminal(t,link(g)),
  'block/interface/ultra_inactive':()=>
   terminal(t,link(y)),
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

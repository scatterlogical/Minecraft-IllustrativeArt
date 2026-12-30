module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {heart, seal, hook, box, jewel, arrow}=f
 const {s, b, t, y, m, h}=f.c
 const fold=(color,angle)=>seal(color,arrow(color,64,64,1.45,angle))
 const art={
  'gui/collapse_button/collapsed_button':()=>
   fold(y,0),
  'gui/collapse_button/collapsed_button_highlight':()=>
   fold(b,0),
  'gui/collapse_button/expanded_button':()=>
   fold(y,90),
  'gui/collapse_button/expanded_button_highlight':()=>
   fold(b,90),
  'gui/fancy_tab_section/decently_dirty_tools':()=>
   hook(h),
  'gui/fancy_tab_section/dirt':()=>
   box(h),
  'gui/fancy_tab_section/pretty_things':()=>
   heart(m),
  'gui/fancy_tab_section/shiny_things':()=>
   jewel(t),
  'gui/index_panel/toggle_collapsed':()=>
   fold(s,0),
  'gui/index_panel/toggle_expanded':()=>
   fold(s,90),
 }
 return key=>art[key]?.()
}

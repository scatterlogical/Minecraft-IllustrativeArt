module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {mark, path, plate}=f
 const {s, l, y, q, d}=f.c
 const face=color=>plate(color,0,0,128,128,8)
 const art={
  'gui/blockui_sprites/button':()=>
   face(s),
  'gui/blockui_sprites/button_mini':()=>
   face(y),
  'gui/blockui_sprites/button_mini_disabled':()=>
   face(d),
  'gui/blockui_sprites/overlay_mini_check':()=>
   mark(l,"yes"),
  'gui/test_cursor':()=>
   path(q,5,"M11 4L112 75 69 77 86 109 65 119 47 85 21 112Z",6),
 }
 return key=>art[key]?.()
}

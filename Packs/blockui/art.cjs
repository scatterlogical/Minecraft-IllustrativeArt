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
   // GLFW takes the hotspot in physical pixels. Keep the reticle centred at (12,12).
   ({w:24,h:24,fixedResolution:true,body:
    path(q,5,'M12 1L15 8 23 12 15 15 12 23 9 15 1 12 9 8Z',1.5)+
    path(y,3,'M12 7L17 12 12 17 7 12Z',1)+path(q,5,'M12 10L14 12 12 14 10 12Z')}),
 }
 return key=>art[key]?.()
}

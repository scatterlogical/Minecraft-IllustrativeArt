module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {vent, plate, arrow}=f
 const {s, b, y, d}=f.c
 const face=color=>plate(color,0,0,128,128,6)
 const art={
  'gui/bns/vanilla/button':()=>
   face(y),
  'gui/bns/vanilla/button_disabled':()=>
   face(d),
  'gui/bns/vanilla/button_highlighted':()=>
   face(b),
  'gui/bns/vanilla/move_down':()=>
   arrow(s,64,64,1.7,90),
  'gui/bns/vanilla/move_up':()=>
   arrow(s,64,64,1.7,-90),
  'gui/bns/vanilla/scroller':()=>
   vent(y),
 }
 return key=>art[key]?.()
}

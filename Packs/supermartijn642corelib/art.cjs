module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {vent, plate}=f
 const {s, y, d}=f.c

 const art={
  'gui/background':()=>
   plate(y,0,0,128,128,4),
  'gui/scrollbar_background':()=>
   plate(d,0,0,128,128,6,true),
  'gui/scroller':()=>
   vent(s),
  'gui/slot':()=>
   plate(y,0,0,128,128,8,true),
 }
 return key=>art[key]?.()
}

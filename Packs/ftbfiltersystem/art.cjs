module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {rod, mark, filter, rot, path, plate, gear}=f
 const {s, b, t, r, y, q}=f.c
 const edit=color=>rot(40,rod(color,48,10,32,84)+plate(r,48,10,32,13)+path(q,4,'M48 93H80L64 120Z',4))
 const art={
  'gui/sprites/background':()=>
   plate(y,0,0,128,128,4),
  'gui/sprites/edit':()=>
   edit(s),
  'gui/sprites/edit_hi':()=>
   edit(b),
  'gui/sprites/info':()=>
   mark(t,"info"),
  'item/smart_filter':()=>
   filter(t,gear(b,64,64,1.2)),
 }
 return key=>art[key]?.()
}

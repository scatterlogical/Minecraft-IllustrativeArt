module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {handle, vent, pulse, at, rot, repeat:n, fill, plate, gear, boards, neutral}=f
 const {s, b, w, q, d, h}=f.c
 const tool=color=>pulse(2,i=>rot(42,handle(h)+at(64,34,gear(color,0,0,.77),1,i*20)))
 const art={
  'item/anchor_style_tool':()=>
   tool(s),
  'item/coaster_style_tool':()=>
   tool(b),
 }
 return key=>art[key]?.()
}

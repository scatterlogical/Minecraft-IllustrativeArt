module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {handle, vent, pulse, at, rot, repeat:n, fill, plate, gear, boards, neutral}=f
 const {s, b, w, q, d, h}=f.c
 const rail=fill(d,1)+n(4,i=>plate(w,0,32*i,128,21,3))+plate(s,14,0,21,128,3)+plate(s,93,0,21,128,3)
 const mesh=n(8,i=>plate(s,16*i,0,3,128,1)+plate(s,0,16*i,128,3,1))
 const tool=color=>pulse(2,i=>rot(42,handle(h)+at(64,34,gear(color,0,0,.77),1,i*20)))
 const art={
  'block/track/bm_steel_center_beam':()=>
   vent(s),
  'block/track/bm_steel_rail':()=>
   rail,
  'block/track/standard_track_dyed':()=>
   neutral(rail),
  'block/track/standard_track_dyed_s':()=>
   neutral(rot(90,rail)),
  'block/track/track_netting':()=>
   mesh,
  'block/track/white_planks':()=>
   boards(q,4),
  'item/anchor_style_tool':()=>
   tool(s),
  'item/coaster_style_tool':()=>
   tool(b),
 }
 return key=>art[key]?.()
}

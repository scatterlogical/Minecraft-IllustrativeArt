module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, fire, seal, handle, box, mark, filter, pulse, link, rot, ring, gear, place}=f
 const {s, b, t, l, r, a, v, y, e}=f.c

 const art={
  'block/machines/multi_processing_array/overlay_front':()=>
   place(12,12,104,gear(s,64,64,1.2)),
  'block/machines/multi_processing_array/overlay_front_active':()=>
   place(12,12,104,gear(t,64,64,1.2)),
  'block/machines/pyrolyse_oven/overlay_front':()=>
   place(17,17,94,fire(y)),
  'block/machines/pyrolyse_oven/overlay_front_active':()=>
   place(17,17,94,fire(a)),
  'item/terminal_build':()=>
   filter(b,mark(l,"add")),
  'item/terminal_copy_paste':()=>
   filter(t,link(s)),
  'item/terminal_tear_down':()=>
   filter(r,mark(r,"no")),
  'item/upgrade_stacker':()=>
   seal(s,box(y)),
  'item/upgrade_stacker_filled':()=>
   seal(b,box(t)),
  'item/vajra':()=>
   pulse(6,i=>rot(39,handle(b)+ring(v,64,39,1)+rot(i*60,spark(e,64,39),64,39))),
 }
 return key=>art[key]?.()
}

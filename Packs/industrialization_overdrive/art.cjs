module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, seal, handle, box, mark, filter, pulse, link, rot, ring}=f
 const {s, b, t, l, r, a, v, y, e}=f.c

 const art={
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

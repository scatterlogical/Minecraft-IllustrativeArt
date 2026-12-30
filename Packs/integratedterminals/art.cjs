module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {terminal, frame, box, filter, slab, glass, gear}=f
 const {s, b, t, v, d}=f.c

 const art={
  'block/chorus_glass':()=>
   glass(v),
  'block/menril_glass':()=>
   glass(t),
  'item/terminal_storage_portable':()=>
   filter(t,box(s)),
  'part/terminal_back':()=>
   slab(d)+frame(t),
  'part/terminal_crafting_job':()=>
   terminal(t,gear(b,64,64,1.23)),
  'part/terminal_storage':()=>
   terminal(t,box(s)),
 }
 return key=>art[key]?.()
}

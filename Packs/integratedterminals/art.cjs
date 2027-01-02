module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {terminal, frame, box, filter, slab, glass, gear}=f
 const {s, b, t, v, d}=f.c

 const art={
  'item/terminal_storage_portable':()=>
   filter(t,box(s)),
 }
 return key=>art[key]?.()
}

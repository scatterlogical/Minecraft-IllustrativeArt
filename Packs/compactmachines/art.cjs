module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {slab, plate, four, boards, grid}=f
 const {s, h}=f.c

 const art={
  'block/workbench/sides':()=>
   boards(h)+four(plate(s,0,0,128,12,3)),
  'block/workbench/top':()=>
   slab(h)+grid(10,10,6,6),
 }
 return key=>art[key]?.()
}

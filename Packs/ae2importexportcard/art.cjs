module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {seal, box, mark, filter, arrow}=f
 const {s, b, t, l, r, g, o}=f.c

 const art={
  'gui/checkmark':()=>
   mark(l,"yes"),
  'gui/mass_select':()=>
   seal(t,mark(l,"yes")),
  'gui/xmark':()=>
   mark(r,"no"),
  'item/block_picker_card':()=>
   filter(b,box(t)),
  'item/export_card':()=>
   filter(s,arrow(o,64,64,1.71)),
  'item/import_card':()=>
   filter(s,arrow(g,64,64,1.71,180)),
 }
 return key=>art[key]?.()
}

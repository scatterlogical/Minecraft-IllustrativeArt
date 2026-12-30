module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {seal, box, mark, filter, repeat:n, gem, arrow}=f
 const {s, b, t, l, r, j, g, o}=f.c

 const art={
  'gui/checkmark':()=>
   mark(l,"yes"),
  'gui/mass_select':()=>
   seal(t,mark(l,"yes")),
  'gui/upgrade_0':()=>
   filter(s,n(1,j=>gem(t,64,23+24*j,.69))),
  'gui/upgrade_1':()=>
   filter(s,n(2,j=>gem(t,64,23+24*j,.69))),
  'gui/upgrade_2':()=>
   filter(s,n(3,j=>gem(t,64,23+24*j,.69))),
  'gui/upgrade_3':()=>
   filter(s,n(4,j=>gem(t,64,23+24*j,.69))),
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

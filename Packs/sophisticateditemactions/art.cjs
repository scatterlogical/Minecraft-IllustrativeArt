module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {box, arrow, place}=f
 const {b, t, h}=f.c
 const restock=arrow(t,64,42,1.6)+arrow(b,64,88,1.6,180)
 const art={
  'gui/emi_restock_button':()=>
   restock,
  'gui/restock':()=>
   box(h)+place(35,33,91,restock),
 }
 return key=>art[key]?.()
}

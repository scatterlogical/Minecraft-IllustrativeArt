module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {rot, plate}=f
 const {y}=f.c

 const art={
  'gui/vertical_footer_separator':()=>
   plate(y,0,0,128,128,2),
  'gui/vertical_header_separator':()=>
   rot(180,plate(y,0,0,128,128,2)),
 }
 return key=>art[key]?.()
}

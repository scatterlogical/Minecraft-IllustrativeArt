module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {path, plate, ring, gem}=f
 const {b, t, h}=f.c
 const cup=ring(b,30,44,.73)+ring(b,98,44,.73)+plate(b,57,70,14,38)+plate(h,31,99,66,21,6)+
  path(b,3,'M22 16H106L97 65 74 85H54L31 65Z',4)+path(b,5,'M30 22H48L47 63 36 54Z')+
  plate(b,16,9,96,16,6)+gem(t,64,50,.86)
 const art={
  'gui/trophy':()=>
   cup,
 }
 return key=>art[key]?.()
}

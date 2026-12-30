module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {at, repeat:n, path, plate, ring, gear, gem}=f
 const {t, q, e, h}=f.c
 const cup=ring(q,93,67,.83)+plate(q,11,43,81,67,14)+plate(h,17,45,69,13,4)+
  n(2,i=>at(32+26*i,3,path(q,5,'M5 36L0 20 13 0 9 21 14 36Z',2)))
 const reset=path(t,3,'M20 58L6 11 24 21 58 7 99 17 119 51 113 90 81 117 38 112 14 85 36 72 '+
  '51 90 75 94 91 77 94 57 80 36 59 32 44 38 58 51Z',5)
 const art={
  'gui/coffee_cup':()=>
   cup,
  'gui/config-icon':()=>
   gear(t,64,64,1.38)+gem(e,64,64,1),
  'gui/reset_button':()=>
   reset,
 }
 return key=>art[key]?.()
}

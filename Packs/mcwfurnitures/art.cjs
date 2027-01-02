module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {inset, plate, pin}=f
 const {b, w, h}=f.c
 const art={
  'item/cabinet_door':()=>
   plate(w,18,4,92,120,6)+inset(h,29)+pin(96,61,1),
  'item/cabinet_drawer':()=>
   plate(w,5,26,118,76,6)+plate(b,37,54,54,20,5),
 }
 return key=>art[key]?.()
}

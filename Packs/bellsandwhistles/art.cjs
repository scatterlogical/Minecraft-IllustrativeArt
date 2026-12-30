module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {at, repeat:n, plate, pin}=f
 const {b, w, e}=f.c
 const door=count=>plate(b,16,4,96,120,6)+n(count,i=>at(22+i*84/count,9,
  plate(w,0,0,84/count,109,3)+plate(e,4,8,84/count-8,47,3,true)+pin(84/count-8,67,.7)))
 const art={
  'item/folding_metro_door':()=>
   door(3),
  'item/sliding_metro_door':()=>
   door(2),
 }
 return key=>art[key]?.()
}

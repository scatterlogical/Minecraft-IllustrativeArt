module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {at, repeat:n, plate, pin}=f
 const {q, h}=f.c
 const sign=(width,height)=>at(64-width/2,64-height/2,plate(h,0,0,width,height,4)+
  n(Math.floor(height/22),i=>plate(q,9,13+i*19,width-18,7,1))+pin(5,5,.69)+pin(width-6,height-6,.69))
 const art={
  'item/signboard_1x1':()=>
   sign(75,75),
  'item/signboard_1x2':()=>
   sign(52,100),
  'item/signboard_2x1':()=>
   sign(107,54),
  'item/signboard_2x2':()=>
   sign(92,92),
  'item/signboard_4x4':()=>
   sign(112,112),
 }
 return key=>art[key]?.()
}

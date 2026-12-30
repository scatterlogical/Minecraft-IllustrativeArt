module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spin, plate, ring, gem}=f
 const {y}=f.c

 const art={
  'misc/magic/rune_circle':()=>
   spin(8,gem(y,64,13,.53))+ring(y,64,64,1.2)+spin(6,plate(y,61,22,6,38,2)),
 }
 return key=>art[key]?.()
}

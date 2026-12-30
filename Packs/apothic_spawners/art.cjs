module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spin, fill, plate, gear, gem, alpha}=f
 const {v, d, k}=f.c

 const art={
  'advancements/bg/apoth':()=>
   fill(d,1)+spin(4,plate(k,8,8,54,5,2))+alpha(.32,gear(k,64,64,1.07)+gem(v,64,64,.7)),
 }
 return key=>art[key]?.()
}

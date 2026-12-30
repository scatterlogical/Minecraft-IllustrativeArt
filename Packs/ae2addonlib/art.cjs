module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {glass, pulse, at, repeat:n, fill, path, alpha}=f
 const {y, k}=f.c
 const water=flow=>pulse(32,(i,phase)=>{
  const body=fill(y,3)+n(4,row=>n(3,col=>{
   const offset=(row*53+col*41+phase*5)%128
   const level=(row*32+col*13+(flow?4*i:phase*3))%128
   const ripple=path(y,4,'M0 4L13 0 33 3 13 3Z')+path(y,2,'M5 7L25 5 38 7 18 11Z')
   return n(4,k=>at(offset-k%2*128,level-Math.floor(k/2)*128,ripple,1+.21*Math.sin(i*Math.PI/16+row)))
  }))
  return alpha(.71,body)
 },flow?1:2)
 const art={
  'block/water_flowing':()=>
   water(true),
  'block/water_overlay':()=>
   alpha(.42,fill(y,4))+alpha(.24,glass(y)),
  'block/water_still':()=>
   water(false),
 }
 return key=>art[key]?.()
}

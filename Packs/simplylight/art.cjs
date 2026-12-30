module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {dyes,color,match,ramp,plate,path,fill,four,gem,repeat,alpha,rot,frame}=f
 const neighbours=require('../../Workshop/neighbours.cjs')
 return (key,rule)=>{
  const m=match(dyes,key)?color(dyes,key):ramp(dyes.white)
  const on=key.endsWith('_on')||key.includes('omni')&&!key.includes('omni2')||key.includes('lightface')
  const body=fill(m,on?4:3)+four(path(m,on?5:4,'M8 60L9 9 91 8 37 14 17 23Z'))
  if(rule){
   const depth=key.includes('/panel/')?5:8
   return neighbours(f,'simplylight',key,rule,body,plate(m,0,0,128,depth,1),plate(m,0,0,depth,depth,1))
  }
  if(key==='block/black')return fill(m,2)
  if(key.includes('slab_sides'))return fill(m,2)+plate(m,0,2,128,124,4)
  if(key.includes('omni'))return body+four(gem(m,64,14,.42))+plate(m,27,27,74,74,17)+
   fill(m,on?5:2,42,42,44,44)
  if(key.includes('lightface'))return body+repeat(4,i=>plate(m,2+i*32,2,28,124,4))
  if(key.includes('/panel/'))return body+four(plate(m,0,0,128,5,1))
  if(key.includes('/slab/'))return body+four(plate(m,0,0,128,8,2))
  return body+frame(m)+four(path(m,on?5:2,'M18 35L18 18H35L31 24H24V30Z'))
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 const {plate,gem,path}=f
 const {d,b,v,e,t,j,l}=f.c
 return key=>{
  const c=f.metal(key)
  if(key.endsWith('hat'))return path(c,3,'M9 93L37 70 58 7 103 14 77 29 91 71 119 94 65 115Z',5)+
   plate(d,29,65,70,15)+gem(b,64,70,1)
  if(key.endsWith('leggings'))return f.legs(c)
  if(key.endsWith('boots'))return f.boot(c)+gem(b,75,43,1.24)
  if(key.endsWith('robes'))return path(c,2,'M31 57L15 119H113L91 55Z',5)+f.chest(c)+gem(b,64,54,.88)
  if(key.endsWith('book'))return f.book(key.includes('creative')?v:c)+f.spark(b,66,58,.88)
  const m=key.endsWith('flight')?e:key.endsWith('vitality')?j:key.endsWith('truesight')?t:l
  return f.rot(23,f.coil(m)+plate(b,31,21,66,13)+plate(b,31,94,66,13))
 }
}

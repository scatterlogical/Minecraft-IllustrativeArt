module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 const {d,s,a,u}=f.c
 return key=>{
  const m=f.metal(key)
  if(key.endsWith('bottom'))return f.slab(d)+f.frame(m)
  if(key.endsWith('top'))return f.pave(s,'flagstone')+f.frame(m)
  return f.slab(m)+f.plate(d,9,16,110,96,7,true)+f.plate(u,15,23,49,82)+f.plate(a,64,23,49,82)+
   f.ashlar(s,31,40,66,54)
 }
}

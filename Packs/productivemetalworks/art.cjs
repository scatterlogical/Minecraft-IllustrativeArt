module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 const {d,b,s,a}=f.c
 return key=>{
  if(key.includes('capacitor'))return f.machine(f.color(f.dyes,key),f.bolt(b))
  if(key.endsWith('power_level'))return f.repeat(5,i=>f.plate(s,8,6+24*i,112,19))
  const c=key.endsWith('_on')?a:d
  return f.slab(s)+(key.includes('_top')?f.ring(c,64,64,1.56)+f.ring(c,64,64,.94):f.coil(c))
 }
}

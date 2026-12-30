module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {v,e,d}=f.c
 return key=>{
  if(key.includes('glass'))return f.alpha(.22,f.fill(e,4))+f.frame(e)
  if(key.includes('drive'))return f.slab(d)+f.repeat(3,i=>f.plate(v,13,17+i*36,102,23,6,true))
  if(key.includes('fluix'))return f.slab(v)+f.gem(e,64,64,1.27)
  if(key.includes('cube'))return f.slab(d)+f.frame(v)+f.spark(e)
  throw Error(key)
 }
}

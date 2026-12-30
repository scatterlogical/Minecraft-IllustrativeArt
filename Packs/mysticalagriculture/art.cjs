module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {h,e,v,k,t,j,l,d}=f.c
 return key=>{
  if(key.includes('accelerator'))return f.machine(j,f.arrowAt(l,-90))
  if(key.includes('furnace'))return f.slab(d)+f.furnace(j,key.endsWith('_on'))
  const c={armadillo:h,breeze:e,entro:v,phantom:k,sculk:t}[key.split('/').pop().split('_')[0]]
  if(key.includes('flower'))return f.sprig(l,c)
  if(key.includes('essence'))return f.bud(c)
  return f.repeat(3,i=>f.gem(c,29+i*35,46+i%2*36,1.04))
 }
}

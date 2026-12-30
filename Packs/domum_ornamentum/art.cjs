module.exports=kit=>{
 const f=require('../../Workshop/joinery.cjs')(kit)
 const {h,d,q}=f.c
 return key=>{
  const m=f.match(f.dyes,key)?f.color(f.dyes,key):key.includes('cobble')?f.c.s:f.c.w
  if(key.includes('overlay'))return f.alpha(.44,f.pave(key.endsWith('dark')?d:q,'running_bond'))
  if(key.includes('paper'))return f.fill(q,4)+f.frame(h)
  if(key.includes('extra'))return f.pave(m,key.includes('cobble')?'flagstone':'running_bond')
  const inner=key.includes('upper')?f.four(f.plate(h,58,4,12,65)):f.plate(h,16,16,96,96,8,true)
  if(key.endsWith('outer'))return f.neutral(f.frame(h))
  return f.neutral(inner+(key.endsWith('inner')?'':f.frame(h)))
 }
}

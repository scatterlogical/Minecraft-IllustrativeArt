module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {s,d,t,b,u,v}=f.c
 return key=>{
  const [,kind,face]=key.split('/')
  const c=kind.includes('crafting')?b:kind.includes('pattern')?v:kind.includes('disk')?t:u
  if(kind==='portable_grid')return f.drive('item',Number(face.slice(-1)),'portable')
  if(face==='front')return f.terminal(c,kind.includes('crafting')?f.gear(b,64,64):kind==='grid'?f.box(t):f.eye(c))
  if(face==='back')return f.port(s,f.bolt(c))
  if(face==='top'||face==='bottom'||face==='end')return f.slab(s)+f.inset(d)+f.plate(c,20,59,88,10)
  return f.vent(d)+f.plate(c,face==='right'?102:10,10,16,108)
 }
}

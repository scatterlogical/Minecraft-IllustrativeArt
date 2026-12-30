module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const {b,d,v,s,t,q,l,h}=f.c
 return key=>{
  const has=x=>key.includes(x)
  if(has('axis'))return f.slab(has('arcane')?b:v)+f.gear(s,64,64,1.33)
  if(has('cannon'))return f.slab(b)+f.ring(d,64,64,1.54)
  if(has('relay')||has('motor'))return f.machine(b,has('relay')?f.link(v):f.gear(v,64,64))
  if(has('tint'))return f.neutral(f.mantle(q,key))
  if(has('brass')){
   const y=has('hat')||has('cap')||has('helmet')?42:has('boots')||has('shoes')?56:has('leggings')||has('pants')?24:62
   return f.gear(b,64,y,.51)+f.gem(has('techno')?t:has('machinaguard')?d:v,64,y,.61)
  }
  if(has('disc'))return f.disc(s)
  if(has('mechanism'))return f.gear(b,64,64,1.31)+f.gem(v,64,64,1.08)
  if(has('experience'))return f.gem(l,64,64,has('giant')?1.93:2.81)
  if(has('mark'))return f.medallion(v,f.gear(b,64,64))
  if(has('factory'))return f.box(b)+f.gear(s,64,62,.71)
  if(has('spanner'))return f.tool(b,'wrench')
  if(has('monocle'))return f.ring(b,53,54,1.15)+f.repeat(4,i=>f.ring(h,90+i%2*9,76+i*12,.26))
  if(has('focus'))return f.medallion(t,f.rune(v,'twin'))
  return f.spell(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 return key=>{
  const c=f.metal(key)
  if(key.includes('particle_'))return f.slab(c)
  if(key.startsWith('block/'))return f.solar(c)
  if(key.includes('helmet'))return f.helm(c)+f.place(38,16,52,f.solar(c))
  if(key.includes('core'))return f.seal(c,f.spark(f.c.b))
  if(key.includes('cell'))return f.rot(-16,f.place(16,16,96,f.solar(c)))
  return f.part(c,key)
 }
}

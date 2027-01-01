module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {d,t,s,v,m,q,b,e,u,j,l}=f.c
 return key=>{
  if(key.startsWith('block/'))throw Error(key)
  const name=key.split('/').pop(),has=k=>key.includes(k)
  if(has('universe'))return f.drive('source',has('blank')?0:has('housing')?1:9,has('component')?'part':'disk')
  if(has('terminal'))return f.terminal(has('dark')?d:has('bright')?q:has('medium')?s:v,f.box(b))
  if(has('card'))return f.filter(v,has('blocking')?f.eye(j):has('accel')?f.bolt(b):has('sticky')?f.drop(l):
   has('refiller')?f.box(t):f.gear(s,64,64))
  if(has('upgrade'))return f.seal(has('upgrader')?b:s,f.arrow(t,64,64,1.62,-90))
  if(has('arrow'))return f.arrow(t,64,64,1.6)
  if(/side|back|bottom/.test(name))return f.vent(s)
  return f.port(has('off')?d:v,has('pattern')?f.box(b):f.link(t))
 }
}

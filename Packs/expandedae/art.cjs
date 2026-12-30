module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {d,t,s,v,m,q,b,e,u,j,l}=f.c
 return key=>{
  const name=key.split('/').pop(),has=k=>key.includes(k)
  if(has('crafting/')){
   if(has('ring_corner'))return f.plate(s,0,0,64,17)+f.plate(s,0,0,17,64)
   if(has('ring_side'))return f.rot(has('hor')?0:90,f.plate(s,0,0,128,17))
   const code=name.match(/_(\d+)([km]?)/)
   const tier=code?code[2]==='m'?10:Math.log2(+code[1]):0
   const grade=[s,u,b,v,t,l,j,m,e,q,f.c.o][tier]
   const scale=code?.[2]==='m'?3:code?.[2]==='k'?2:code?1:0
   const rank=f.repeat(scale,i=>f.gem(q,64+19*(i-(scale-1)/2),17,.67))
   const lens=rank+f.repeat(4,i=>f.plate(tier&(1<<i)?grade:d,18+i*24,94,20,12,3))
   if(name.endsWith('light')||name==='light_base')return lens+f.gem(grade,64,53,1.34)
   return f.slab(s)+f.frame(grade)+f.gear(grade,64,54,1.01)+lens
  }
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

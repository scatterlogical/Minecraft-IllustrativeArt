module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 const {plate,repeat,rot,at,path,gem,ring}=f
 const {h,b,d,l,s,t,j,u,v}=f.c
 return key=>{
  const c=f.metal(key)
  if(key.includes('conduit'))return f.machine(c,key.endsWith('energy')?f.bolt(b):
   key.endsWith('item')?f.box(h):f.drop(u))
  if(key.includes('podzol'))return f.pave(h,'flagstone')+(key.endsWith('side')?plate(l,0,0,128,29):'')
  if(key.endsWith('fern'))return repeat(7,i=>at(64,127,path(l,3,'M0 0L-13 -66 0 -111 12 -64Z',4),1-i%2*.23,i*17-51))
  if(key.includes('suspicious'))return f.ashlar(key.includes('clay')?s:h,0,0,128,128)+ring(d)
  if(key.includes('trident'))return rot(39,plate(v,57,20,14,103)+plate(b,27,39,74,13)+
   repeat(3,i=>plate([t,b,v][i],27+i*30,i===1?2:12,14,36)))
  if(key.endsWith('door')){
   const m=key.includes('ancient')?h:key.includes('soul')?t:j
   return plate(m,32,5,64,118)+ring(d,64,37,.76)+gem(m,64,37,1.11)+plate(m,40,70,48,43,5,true)+f.pin(87,65,.71)
  }
  if(key.endsWith('brush'))return rot(40,plate(c,55,43,18,79)+
   repeat(5,i=>plate(h,39+i*10,11,10,37))+plate(c,34,42,60,15))
  if(key.endsWith('capacitor'))return f.seal(c,f.bolt(c))
  if(key.endsWith('ball'))return f.round(c,64,64,1.21)+f.spark(c,42,43,.56)
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const swatch=require('../../Workshop/finishes.cjs')(kit)
 const {plate,at,rot,repeat,slab,gem,frame,ring,place}=f
 const {s,d,v,t,b,e,u,l,j,q}=f.c
 return key=>{
  const [type,kind]=key.split('/'),name=key.split('/').pop(),has=k=>key.includes(k)
  if(type==='item'){
   if(has('processor'))return f.seal(has('press')?s:has('print')?d:v,f.gear(t,64,64))
   if(has('ingot'))return f.ingot(t)
   if(has('dust')||has('blend'))return f.dust(has('quartz')?e:t)
   if(has('seed'))return gem(t,64,64,1.53)
   if(has('shard'))return rot(27,f.path(t,3,'M38 51L74 7 91 56 56 119Z',4))
   if(has('crystal'))return f.jewel(t)
   if(has('cell'))return f.drive(has('water')?'fluid':has('void')?'source':'item',9,'disk')
   if(has('config'))return f.filter(s,f.gear(t,64,64))
   if(has('packing'))return rot(35,plate(b,53,10,22,109)+plate(d,19,16,90,32))
   if(has('upgrade'))return f.seal(has('wireless')?t:v,has('bus')?f.link(s):f.bolt(b))
   throw Error(key)
  }
  if(kind==='wireless_connector'||kind==='wireless_hub'){
   const m=has('off')?d:has('fluix')?v:swatch.color(swatch.dyes,key)
   return slab(d)+(has('hub')?frame(m):'')+ring(m,64,64,1.35)+f.spin(4,gem(m,64,31,.68))+f.spark(m)
  }
  if(has('entro')){
   if(has('block'))return slab(t)+gem(e,64,64,2)
   const count=has('small')||has('hardly')?1:has('medium')||has('half')?2:has('large')||has('mostly')?3:5
   return (has('budding')?slab(t):'')+repeat(count,i=>at(64,118,f.path(e,3,'M-12 0L-15 -60 0 -86 14 -63 10 0Z',4)+
    f.path(t,3,'M0 -82L12 -61 7 -2H0Z'),1.16-i*.12,(i%2?1:-1)*Math.ceil(i/2)*21))
  }
  if(has('glass'))return f.alpha(.22,f.fill(e,3))+frame(s)
  if(/back|bottom|side|wall/.test(name))return f.vent(s)
  if(/frame|column/.test(name))return frame(has('_on')?t:d)
  if(has('circuit_cutter'))return slab(d)+f.wheel(has('_on')?t:s)
  if(has('core'))return f.machine(t,has('speed')?f.bolt(b):has('pattern')?f.box(v):f.gear(s,64,64))
  if(has('plane'))return slab(d)+frame(has('_on')?t:s)+f.arrow(v,64,64,1.82,has('annihilation')?180:0)
  if(has('charger'))return f.port(t,f.bolt(b))
  if(has('crystal'))return f.port(has('on')?t:d,f.jewel(e))
  if(has('drive'))return slab(s)+repeat(3,i=>plate(d,12,17+36*i,104,22,4,true))
  if(has('silicon'))return f.slab(d)
  if(has('caner'))return f.port(s,f.jar(b))
  if(has('inscriber'))return f.machine(s,f.paper(q))
  return f.port(has('off')?d:v,has('export')?f.arrow(t,64,64,1.8):has('import')?f.arrow(b,64,64,1.8,180):
   has('threshold')?f.bolt(j):has('storage')?f.box(s):has('interface')?f.link(t):f.gear(s,64,64))
 }
}

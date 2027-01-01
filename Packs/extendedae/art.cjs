module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {plate,rot,slab,gem,frame}=f
 const {s,d,v,t,b,e,j}=f.c
 return key=>{
  const [type]=key.split('/'),has=k=>key.includes(k)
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
  if(type==='block')throw Error(key)
  if(has('plane'))return slab(d)+frame(has('_on')?t:s)+f.arrow(v,64,64,1.82,has('annihilation')?180:0)
  return f.port(has('off')?d:v,has('export')?f.arrow(t,64,64,1.8):has('import')?f.arrow(b,64,64,1.8,180):
   has('threshold')?f.bolt(j):has('storage')?f.box(s):has('interface')?f.link(t):f.gear(s,64,64))
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const faces={extractor:'down',alveary:'bee',core:'gem',dragon:'spike',export:'arrow',import:'back',feeder:'plant',
  overclocker:'bolt',stacker:'field',treater:'heal',gearbox:'gear',heater:'fire'}
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(item){
   if(has('electrode'))return rot(37,plate(f.hueFor(n),48,9,32,112)+repeat(3,i=>plate(d,43,27+i*29,42,9)))
   if(has('book'))return f.book(b)
   if(has('jelly'))return f.jar(a)
   return f.medallion(has('ender')?v:has('soul')?t:b,rune(q,'bee'))
  }
  if(has('plank'))return f.boards(b)
  if(has('breath'))return f.pave(v,'honeycomb_paving')
  const c=has('centrifuge')?s:has('machine')?d:b
  if(has('border'))return frame(c)
  if(has('end'))return port(c,h)
  if(has('side'))return f.strip(c,true)
  return f.control(c,rune(has('me_')?v:q,faces[f.match(faces,n)]))
  throw Error(key)
 }
}

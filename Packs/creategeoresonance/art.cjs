module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  const mineral=f.palette({magnetite:'454057',bauxite:'cb7144',galena:'807797',lignite:'65403a',
   thorium:'658979',lithium:'ccd8de',tungsten:'555d63'})(n)
  const trace=f.line(t,'M5 65H24L32 42 43 84 59 14 67 111 79 43 91 72 101 59H123',5)
  if(has('seismogram'))return (key.startsWith('item')?f.paper(q):slab(q))+small(trace,94)
  if(key.startsWith('item')){
   if(has('hammer'))return small(f.tool(b,'hammer'),102)
   if(has('oil'))return f.drop(d)
   if(has('sulfur'))return f.dust(a)
   return f.part(mineral,has('raw')?'raw':'ingot')
  }
  if(key.includes('compat'))return f.pave(mineral,'flagstone')
  if(has('projector'))return has('back')?port(d):slab(s)+small(trace)
  if(has('gearbox'))return casing(h,s)+small(f.wheel(b))
  if(has('pole')||has('side'))return striped(has('pole')?s:d,b)
  if(has('press'))return slab(b)+f.press(d,false)
  if(has('block')||has('inner')||has('head'))return slab(has('sturdy')?d:c)+frame(has('head')?s:b)
  if(has('additional'))return control(b,trace)
  throw Error(key)
 }
}

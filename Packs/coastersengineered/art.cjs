module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(key.startsWith('item'))return rot(28,plate(d,33,12,62,104)+repeat(6,i=>plate(o,21,16+16*i,86,12)))
  if(has('casing'))return has('side')?striped(h,b):casing(h,b)
  if(has('bottom'))return slab(has('observer')?s:d)
  if(has('top'))return port(has('observer')?s:d,b)
  if(has('observer'))return control(s,rune(has('powered')?j:e,has('marker')?'aim':'eye'))
  if(has('controller'))return control(d,rune(q,'bolt'))+f.meter(j,Number(n.slice(-1))||0,103)
  if(has('fin'))return striped(s,has('powered')?j:d)
  if(has('scoop'))return f.pipe(s,t)
  throw Error(key)
 }
}

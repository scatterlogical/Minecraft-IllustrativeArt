module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('goggles'))return f.goggles(b)
  if(has('powder'))return f.dust(q)
  if(has('bucket'))return f.bucket(s,v)
  if(has('disc'))return f.disc(e)
  if(has('gearbox'))return casing(c,d)+ring(b)
  if(has('envelope'))return f.cushion(c)
  if(has('levitite'))return f.pave(has('pearl')?e:v,'crystal_floor')
  if(has('burner'))return control(d,f.fire(has('soul')?t:a))
  if(has('redstone'))return switcher(has('indicator')?s:d,has('unpowered')?d:j)
  if(has('vent'))return has('base')?port(d):slab(c)+f.grille(d)
  if(has('plate'))return has('wood')?casing(h,s):slab(s)+frame(b)
  if(has('bearing'))return has('side')?striped(h,has('gyro')?b:s):port(has('gyro')?b:s,h)
  if(has('propeller'))return f.rotor(has('wood')?h:has('smart')?b:s)
  throw Error(key)
 }
}

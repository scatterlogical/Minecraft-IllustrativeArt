module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('rope'))return f.strip(h,true)
  if(has('anchor'))return ring(s,64,22,.46)+plate(s,56,34,16,82)+plate(s,22,37,84,15)+
   f.line(s,'M8 71Q64 162 120 71',13)
  if(has('oar')||has('handle'))return striped(has('oar')?h:s,d)
  if(has('ring'))return ring(b,64,64,1.7)
  if(has('winch'))return port(h,b)
  if(has('side_'))return f.cushion(c,'lr')
  if(has('base'))return slab(h)+ring(s)
  if(has('disc'))return f.disc(t)
  if(has('fan'))return f.rotor(s)
  if(has('sensor'))return f.dial(o,44)
  if(has('thruster'))return small(nozzle(o,t),104)
  throw Error(key)
 }
}

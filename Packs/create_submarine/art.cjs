module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('icon'))return f.draw(key,c,s)
  if(has('bucket'))return f.bucket(s,e)
  if(has('membrane'))return f.leaf(l,64,112,0,1.7)
  if(has('goggles'))return f.goggles(o,t,n.split('_')[2])
  if(has('staff'))return rot(38,plate(o,56,18,16,118)+(has('crystal')?gem(t,64,19,1.42):ring(b,64,22,.5)))
  if(has('suffocation'))return rune(e,'death')
  if(has('float'))return f.cushion(c,'tb')+plate(q,0,53,128,22)
  if(has('cable'))return key.startsWith('item')?f.spool(s):f.strip(s,true)
  if(has('ballast')||n==='above'||n==='below')return striped(d,n==='above'?b:n==='below'?o:s)
  if(has('gear'))return f.wheel(b)
  if(has('barometer'))return has('frame')?frame(b):has('details')?f.dial(s):slab(h)+small(f.dial(b),99)
  if(has('pipe'))return f.pipe(o,s)
  if(has('pressurizer'))return control(c,rune(e,'wave'))
  if(has('oxygen'))return control(has('creative')?v:s,rune(t,'mist'))
  if(has('chain'))return casing(s,b)+small(f.wheel(d))
  if(has('mine'))return nozzle(d,j,8)
  if(has('propeller'))return f.rotor(has('2x')?o:has('3x')?b:s)
  if(has('thruster'))return nozzle(o,e)
  if(has('master'))return casing(h,b)
  if(has('display'))return control(b,rune(t,'aim'))
  if(has('decompression'))return control(s,rune(e,has('out')?'repel':'pull'))
  if(has('electrolyzer'))return control(o,rune(t,'bolt'))
  if(has('lamp')||has('light'))return switcher(s,has('off')?d:has('lamp')?q:j)
  if(has('pump'))return port(has('under')?d:s,has('seized')?j:t)
  if(has('sonar'))return has('pillar')?striped(s,o):has('plate')?slab(o):has('base')?port(s,o):
   control(o,rune(t,n==='sonar_a'?'aim':'wave'))
  if(has('knot')||has('coil'))return has('knot')?port(s,h):f.strip(s)
  if(has('base'))return port(has('2x')?o:b,s)
  throw Error(key)
 }
}

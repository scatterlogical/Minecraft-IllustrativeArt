module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(key.includes('/wheel/'))return striped(c,b)
  if(has('base_'))return slab(o)+repeat(Number(n[5]),k=>repeat(Number(n[5]),i=>{
   const w=128/Number(n[5])
   return plate(d,w*i+3,k*w+3,w-6,w-6,7)
  }))
  if(has('redstone_panel'))return control(c,rune(j,'bolt'))
  if(has('button'))return switcher(c,j)
  if(has('handle_')&&!has('stand'))return striped(({r:j,g:l,o,a,b:u})[n.slice(-1)],key.includes('copper')?o:s)
  if(has('quadrant'))return has('side')?striped(c,has('front')?b:h):slab(c)+small(f.dial(b,-30),103)
  if(has('servo')||has('flywheel'))return port(has('stepper')?o:c,b)+small(f.wheel(s))
  if(has('indicators'))return slab(d)+f.meter(j,4,47)+f.meter(l,4,70)
  if(has('control'))return control(b,rune(e,has('desk')?'gear':'field'))
  if(has('arm')||has('antenna')||has('stand'))return f.pipe(c,h)
  if(has('pedal'))return f.strip(d)
  if(has('joystick'))return striped(h,j)
  if(has('yoke'))return striped(d,o)
  if(has('handle')||has('pedal')||has('joystick')||has('yoke')||has('lever'))return striped(h,c)
  if(['copper','block','base'].includes(n))return slab(c)+frame(d)
  throw Error(key)
 }
}

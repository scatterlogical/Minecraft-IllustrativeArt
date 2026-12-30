module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('painter'))return rot(34,plate(h,55,29,18,101)+plate(j,41,5,46,45)+plate(b,38,41,52,14))
  if(has('tool'))return f.wrench(o)
  if(has('tires'))return ring(d,64,64,1.57)+ring(s)
  if(has('flywheel'))return f.wheel(b)
  if(has('hydraulic'))return f.press(s,true)
  if(key.startsWith('item')){
   const commands={buoyancy:'water',heading:'arrow',marker:'aim',path:'wave',tilt:'arc',creator:'up',
    selector:'shield',override:'no',smoother:'wind'}
   return f.medallion(has('lift')?b:t,rune(q,commands[f.match(commands,n)]))
  }
  if(has('coaster_fin'))return has('frame')?frame(d):has('edge')?f.strip(s):f.cushion(c)
  if(has('sensor'))return has('plate')?slab(s):has('side')?striped(s,b):port(d,has('top')?j:s)
  if(has('gauge'))return f.dial(b,40)
  if(has('heater'))return control(s,f.fire(a))
  if(has('nozzle'))return nozzle(d,e)
  if(has('tank'))return f.tank(s)
  if(has('vent'))return slab(d)+f.grille(s)
  if(has('side'))return casing(s,d)
  if(has('front'))return control(b,rune(q,has('station')?'field':'mist'))
  throw Error(key)
 }
}

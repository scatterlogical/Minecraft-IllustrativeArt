module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('stripper'))return f.tool(o,'sickle')
  if(n==='key')return rot(44,plate(b,56,29,16,91)+plate(b,43,98,24,17)+ring(b,64,27,.53))
  if(has('brush'))return rot(38,plate(h,56,42,16,92)+plate(j,45,5,38,44,9)+plate(s,42,44,44,17))
  if(has('wire'))return f.spool(o)
  if(has('wrench'))return f.wrench(s)
  if(has('cable'))return f.pipe(has('stripped')?o:d,s)
  if(has('button')||has('indicator')||has('knob'))return switcher(d,has('red')?j:has('indicator')?l:has('knob')?s:b)
  if(has('switch'))return control(s,rune(q,has('key')?'aim':has('momentary')?'bolt':'up'))
  if(has('lever')||has('joystick'))return striped(d,has('lever')?b:j)
  if(has('navball'))return f.dial(t,40)
  if(has('wheel'))return f.wheel(h)
  if(has('label'))return slab(q)
  if(has('metal')||n==='panel')return slab(has('metal')?s:d)
  if(has('link'))return control(d,rune(t,'link'))
  if(has('nostromo')||has('panel'))return control(has('wall')?s:has('ceiling')?h:d,
   rune(has('kipti')?t:b,has('nostromo')?'wave':'field'))
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('kammerton'))return small(rot(35,plate(s,56,51,16,80)+f.line(v,'M43 9V56H85V9',11)),110)
  if(has('link'))return f.link(v)
  if(has('articulation'))return f.wheel(o)
  if(n==='cord')return f.spool(h)
  if(has('module'))return f.chip(t,has('incomplete')?'':rune(b,'aim'))
  if(has('nozzle'))return small(nozzle(s,a),97)
  if(has('spike'))return rune(c,'spike')
  if(has('positioner'))return f.dial(has('limb')?t:b,-33)
  if(has('controller'))return small(control(d,rune(e,'wing')),109)
  if(key.startsWith('item'))return f.component(c,n)
  throw Error(key)
 }
}

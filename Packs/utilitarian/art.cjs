module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('grrass'))return has('top')?fill(v,2)+f.canopy(v):f.boards(h)+plate(v,0,0,128,25)
  if(has('lamp'))return f.switcher(u,has('on')?e:d)
  if(has('magnet'))return has('top')?port(has('coil')?o:s,j):f.pipe(has('coil')?o:s,j)
  if(has('raider'))return f.control(d,rune(j,'no'))
  if(has('sound'))return f.control(s,rune(d,'music'))
  if(has('dropper'))return f.strip(s)
  if(has('hopper'))return small(port(s,u),98)
  if(has('tiny'))return small(f.part(has('charcoal')?h:d,'raw'),65)
  if(has('trowel'))return rot(39,plate(h,54,58,20,66)+path(index?b:s,3,'M29 62L64 2 99 62 64 84Z',5))
  if(has('inactive'))return f.bucket(s,l)
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('balloon'))return f.line(h,'M64 73Q42 99 67 120',4)+
   f.round(c,64,48,1.02)+gem(q,49,28,.64)
  if(has('rivet'))return f.component(s,'bolt')
  if(has('measure'))return plate(b,8,21,88,83,14)+ring(d,50,60,.75)+plate(q,68,80,has('alt')?55:33,16)
  if(key.startsWith('item'))return small(rot(30,repeat(4,i=>plate(h,6,i*32+9,116,14))+
   repeat(has('incomplete')?1:2,i=>plate(s,17+i*79,0,16,128))),91)
  throw Error(key)
 }
}

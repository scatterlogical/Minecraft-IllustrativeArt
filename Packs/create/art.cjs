module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('chute'))return port(s,has('unpowered')?d:j)
  if(has('pipe'))return f.pipe(o,b)
  if(has('window'))return f.glass(e)+frame(c)+(has('_2')?plate(c,58,0,12,128):'')
  if(has('top_'))return f.cushion(c)
  if(has('tag'))return f.paper(q)+small(f.gear(b,64,64,1))
  if(has('track'))return small(rot(27,repeat(3,i=>f.board(h,2,10+i*43,124,21,i))+
   repeat(has('incomplete')?1:2,i=>plate(s,16+i*76,0,20,128))),91)
  if(has('minecart'))return repeat(2,i=>ring(d,36+i*56,102,.48))+plate(s,9,49,110,49)+
   f.place(24,6,80,has('chest')?f.box(h):f.furnace(d,true))
  if(has('wrench'))return f.wrench(b)
  if(has('door'))return f.draw(key,c,d)+(has('train')?plate(b,40,38,48,9):'')
  if(has('sword'))return f.tool(c,n)
  throw Error(key)
 }
}

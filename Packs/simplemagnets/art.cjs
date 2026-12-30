module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=has('advanced')?t:j
  if(has('coil')){
   if(has('top'))return port(d,b)
   if(has('bottom'))return slab(d)
   return f.strip(o)+frame(c)+small(rune(c,'repel'),65)
  }
  return rot(32,line(c,'M30 23V72Q64 139 98 72V23',25)+repeat(2,i=>plate(s,16+i*68,14,28,27))+
   (has('advanced')?small(f.bolt(b),53):''))
  throw Error(key)
 }
}

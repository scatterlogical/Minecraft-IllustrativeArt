module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('binder'))return f.book(f.hueFor(n,h))+small(rune(b,'portal'),55)
  return rune(has('stuffed')?o:t,has('grow')?'up':has('shrink')?'down':has('stuffed')?'earth':'shield')
  throw Error(key)
 }
}

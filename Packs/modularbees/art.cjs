module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(item){
   if(has('electrode'))return rot(37,plate(f.hueFor(n),48,9,32,112)+repeat(3,i=>plate(d,43,27+i*29,42,9)))
   if(has('book'))return f.book(b)
   if(has('jelly'))return f.jar(a)
   return f.medallion(has('ender')?v:has('soul')?t:b,rune(q,'bee'))
  }
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('gear'))return f.gear(d,64,64,1.29)
  const c=has('speed')?t:has('processing')?a:l
  return f.chip(c,rune(q,has('speed')?'wind':has('processing')?'gear':'bolt'))+
   repeat(8,i=>plate(i<index?b:d,29+9*i,86,8,12,2))
  throw Error(key)
 }
}

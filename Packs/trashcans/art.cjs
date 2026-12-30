module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=has('energy')?j:has('items')?l:has('liquids')?u:v
  const symbol=has('energy')?'bolt':has('items')?'earth':has('liquids')?'water':'star'
  return f.strip(d,true)+plate(c,0,0,128,17)+plate(c,0,111,128,17)+plate(s,25,21,78,84,8)+
   plate(d,31,27,66,72,7)+small(rune(c,symbol),56)
  throw Error(key)
 }
}

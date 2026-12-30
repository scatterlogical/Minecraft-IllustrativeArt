module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(item)return f.dust(f.hueFor(n))
  if(has('market'))return has('roof')?repeat(4,i=>plate(i%2?q:j,i*32,0,32,128)):f.boards(h)
  const soil=has('moist')?d:h
  return f.strip(soil,true)+repeat(13,i=>gem(has('rich')?j:has('healthy')?l:b,8+i*31%111,9+i*43%110,.38))+
   (has('stable')?frame(b):'')
  throw Error(key)
 }
}

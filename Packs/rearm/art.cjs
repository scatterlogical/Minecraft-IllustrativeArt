module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('bleeding'))return f.drop(j)
  const pull=has('pulling')?index+1:0
  if(!has('crossbow'))return f.bow(d,pull)
  return rot(38,plate(h,54,13,20,114)+path(d,3,'M5 51L21 20H108L122 51 93 37H32Z',4)+
   line(q,'M9 50L64 '+(50+pull*14)+' 119 50',4)+plate(b,44,70,40,13)+
   (has('arrow')||has('firework')?place(42,1,44,rune(has('arrow')?s:j,'up')):''))
  throw Error(key)
 }
}

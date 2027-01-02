module.exports=kit=>{
 const f=require('../../Workshop/signals.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('disk'))return f.disk(t)
  if(has('form'))return f.paper(q)+small(rune(j,'field'))
  if(has('gun'))return small(f.gun(o,f.paper(q)),107)
  if(has('tool'))return f.wrench(t)
  if(has('xp'))return has('goop')?f.drop(l):f.part(l,'shard')
  throw Error(key)
 }
}

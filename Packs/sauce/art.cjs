module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('plinth'))return f.strip(v,true)+frame(b)
  if(has('jar'))return has('frame')?frame(b):has('valve')?port(b,v):f.glass(v)
  if(has('template'))return f.neutral(f.seal(s,rune(q,has('form')?'gem':has('component')?'gear':'heal')))
  return rune(has('rage')?j:v,has('crit')?'spark':has('rage')?'fire':has('mana')?'down':'shield')
  throw Error(key)
 }
}

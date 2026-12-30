module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const badges={anti_teleport:'portal',breeding:'heart',comb:'earth',filter:'field',not:'no',pollen:'bloom',
  productivity:'bee',range:'aim',sampler:'flask',simulator:'eye',stability:'shield',time:'time'}
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  return f.chip(b,n==='base'?'':rune(q,badges[f.match(badges,n)]))+
   (index?f.meter(t,index,87):'')
  throw Error(key)
 }
}

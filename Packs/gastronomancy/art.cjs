module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const illustrations=require('./illustrations.json')
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(n==='lunchbox_closed')return small(illustrations[n],122)
  if(illustrations[n])return illustrations[n]
  if(has('order'))return f.paper(q)+small(rune(has('filled')?l:j,has('filled')?'yes':'field'),58)
  if(has('packer'))return small(f.control(j,rune(q,'chest')),103)
  throw Error(key)
 }
}

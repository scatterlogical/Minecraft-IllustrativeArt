module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  if(key.startsWith('block/'))throw Error(key)
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('solar'))return small(f.solar(b),96)
  if(has('electric'))return f.chip(s,f.bolt(b))
  if(has('cutter'))return f.tool(d,'axe')
  if(has('glass'))return f.magnify(b,f.spark(v))
  if(has('tap'))return f.hook(o)
  if(has('torch'))return repeat(3,i=>rot(i*28-28,plate(h,57,36,14,78)+place(41,6,46,f.fire(a))))
  throw Error(key)
 }
}

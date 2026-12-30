module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const extra=require('./icons.cjs')(f)
 const inlays=require('./inlays.json')
 return key=>{
  if(key.startsWith('faces/'))return require('./faces.cjs')(key)
  if(Object.hasOwn(inlays,key))return extra(key)
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('base'))return plate(s,35,8,58,21)+plate(d,23,24,82,97,15)+plate(s,30,32,68,81,9)
  if(has('overlay'))return f.neutral(plate(q,36,38,56,69,6))
  if(has('icon'))return f.box(h)
  throw Error(key)
 }
}

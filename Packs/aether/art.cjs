module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const gauges=require('./gauges.json')
 const gauge=require('../../Workshop/gauges.cjs')
 return key=>{
  if(key.startsWith('block/'))throw Error('Missing Aether design '+key)
  if(Object.hasOwn(gauges,key))return gauge(key,gauges[key])
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  return f.draw('item/'+n,f.ramp('8ba58e'),d)
  throw Error(key)
 }
}

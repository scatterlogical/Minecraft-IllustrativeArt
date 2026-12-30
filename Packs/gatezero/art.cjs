module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('mail'))return slab(q)+small(f.wings(u,''))
  if(has('enamel'))return slab(t)
  if(has('forecast'))return f.control(o,rune(e,'wave'))
  if(has('horn'))return path(b,3,'M12 19L83 48 112 47 112 75 83 75 12 106Z',6)+plate(h,5,14,19,98)
  if(has('minute'))return f.dial(b,-37)
  if(has('spool'))return f.spool(t)
  throw Error(key)
 }
}

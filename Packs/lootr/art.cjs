module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('planks'))return f.boards(f.hueFor(n))
  if(has('suspicious'))return f.pave(has('sand')?b:s,'flagstone')+small(ring(d),58)
  const c=has('opened')?s:b
  if(has('side'))return f.strip(h,true)+repeat(2,i=>plate(c,0,12+i*88,128,15))
  return f.boards(h)+frame(c)+(has('bottom')?'':has('top_open')?ring(d,64,64,1.33):gem(c,64,64,1))
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('gauge'))return has('inner')?ring(s,64,64,1.45):f.dial(s,index*15-112)
  if(has('lever'))return f.pipe(h,s)
  if(has('box'))return has('bottom')?slab(s):f.switcher(d,has('_on')?j:s)
  if(has('relay')&&!has('track'))return item?f.chip(j,rune(q,'arrow')):port(s,j)
  if(has('overlay'))return fill(j,4,0,58,128,12)
  if(has('track'))return item?f.spool(j):plate(has('relay')?s:j,0,51,128,26)+(has('connection')?gem(j,64,64,1.7):'')
  if(has('quill'))return leaf(j,26,108,39,2.37)
  if(has('pen'))return rot(38,plate(j,51,8,26,90)+plate(s,48,87,32,16)+path(d,4,'M52 101H76L64 128Z',3))
  if(has('remote'))return plate(d,30,8,68,112)+gem(j,64,37,1.12)+f.meter(s,3,85)
  throw Error(key)
 }
}

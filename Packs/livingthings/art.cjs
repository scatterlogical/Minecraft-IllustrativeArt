module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const meat={elephant:s,giraffe:o,lion:b,ostrich:m}
 const egg=path(q,3,'M21 78Q23 34 62 7Q94 13 109 73Q111 119 64 120Q19 118 21 78Z',5)
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(!item&&!key.startsWith('block/'))return egg+repeat(index+1,i=>rot(i*96,line(d,'M63 58L48 72 63 79 47 103',4)))
  if(has('egg'))return egg
  if(has('helmet'))return f.helm(b)
  if(has('lexicon'))return f.book(l)
  if(has('banana'))return path(b,3,'M12 42Q77 113 104 10L115 16Q109 113 48 103L19 77Z',5)+line(q,'M48 89Q83 89 96 53',5)
  if(has('crab'))return round(has('cooked')?a:j,64,70,.87)+(has('shell')?'':repeat(2,i=>gem(j,22+i*84,42,1.06)))
  if(has('bucket'))return f.bucket(s,t)+place(31,32,62,f.hook(b))
  if(has('tooth'))return path(q,3,'M14 29L54 9 114 33 81 48 40 119 35 60Z',6)
  const cut=meat[f.match(meat,n)]
  return rot(38,plate(q,55,12,18,107)+round(has('cooked')?h:m,64,57,.97)+round(cut,64,56,.53))
  throw Error(key)
 }
}

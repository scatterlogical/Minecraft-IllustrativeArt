module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {plate,fill,repeat,ring,gem,path,round}=f
 const {b,s,d,q,h,j,a,o}=f.c
 return key=>{
  const has=t=>key.includes(t)
  if(has('paper')){
   const m=f.color(f.dyes,key)
   return fill(m,3)+(has('top')?f.four(plate(h,0,0,128,10,3))+ring(h):
    repeat(7,i=>fill(m,2,0,i*19,128,3)+fill(m,4,0,i*19+3,128,2)))
  }
  if(has('metal'))return f.ashlar(s,0,0,128,128)
  if(has('candle'))return fill(q,3)+path(q,4,'M0 0H128V16L82 17 76 57 63 24 20 17 8 100Z')
  const m=has('golden')||has('bell')?b:has('copper')?o:has('tavern')?h:has('festive')?j:d
  if(has('chain')&&!has('lantern'))return key.startsWith('item')?f.link(m):
   repeat(3,i=>ring(m,64,16+48*i,.74))+plate(m,57,18,14,92)
  return ring(m,64,21,.47)+plate(m,24,28,80,80,8)+plate(a,33,39,62,58)+round(q,64,69,.52)+
   (has('cross')?plate(d,58,32,12,70)+plate(d,31,58,66,12):has('striped')?repeat(3,i=>plate(m,29,42+i*20,70,7)):
    has('covered')?path(m,3,'M10 47L44 18H84L118 47Z',4):gem(a,64,69,1.21))+
   plate(m,18,100,92,18)+(has('chain')?ring(b,64,22,.56):'')
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const bowl=(c,food)=>round(h,64,69,1.15)+round(c,64,58,.97)+food+plate(h,18,85,92,18,8)
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=has('bamboo')?b:h
  if(has('basket'))return has('side')?f.boards(c):has('top')?frame(c):has('handle')?f.pipe(c):slab(c)
  if(has('tomatoes')){
   const size=49+index*26
   return (has('rope')?plate(h,59,0,10,128):'')+place(64-size/2,128-size,size,f.sprig(l))+
    repeat(index,i=>round(index===3?j:l,38+24*i,75+i%2*24,.29))
  }
  if(has('rope'))return rot(has('open')?90:0,repeat(2,i=>plate(b,0,24+63*i,128,16))+
   (has('gate')?plate(h,56,0,16,128):''))
  if(has('tatami'))return rot(has('odd')?90:0,f.boards(b,8)+frame(has('even')||has('odd')?l:h))
  if(has('rug'))return f.cushion(q,'tb')
  if(has('heating'))return has('top')?slab(d)+f.grille(s):f.strip(s)
  if(has('details')||has('leftovers')){
   const garnish=has('salad')?l:has('ham')?m:has('chicken')?o:b
   return has('details')?spin(5,leaf(garnish,64,40,60,.51)+gem(b,79,30,.4)):
    fill(h,2)+slab(q)+repeat(5,i=>gem(garnish,29+i*17,66+Math.sin(i*6.9)*21,.51))
  }
  if(has('salad'))return bowl(l,spin(5,leaf(t,64,64,0)+gem(j,53,32,.53))+f.spark(b,67,42,.7))
  if(has('onion'))return bowl(b,spin(3,ring(q,64,37,.39)))
  if(has('pumpkin'))return has('inner')?fill(o,3):slab(a)+frame(b)
  if(has('ham')||has('chicken'))return has('side')?f.canopy(l):slab(has('ham')?m:o)+spin(5,gem(b,64,32,.7))
  if(has('platter')||has('bowl')||has('tray'))return slab(has('bowl')?h:has('tray')?s:q)+frame(d)
  throw Error(key)
 }
}

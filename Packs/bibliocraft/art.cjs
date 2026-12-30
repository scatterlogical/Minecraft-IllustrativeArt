module.exports=kit=>{
 const f=require('../../Workshop/armory.cjs')(kit)
 const {plate,repeat,rot,gem,pin,ring,board,boards,fill,place}=f
 const {s,q,d,b,h,j,v,a,t,m,u,l}=f.c
 return key=>{
  const has=t=>key.includes(t),name=key.split('/').pop()
  if(has('bookcase')){
   const i=Number(name.split('_')[1])
   const colors=has('rainbow')?[j,a,b,l,u,v]:has('trans')?[f.c.e,m,q,m,f.c.e]:[h,j,t,v,l,u,d,b]
   const c=colors[i%colors.length]
   const stripe=plate(b,0,10,128,9,2)+plate(b,0,107,128,9,2)
   return fill(c,3)+plate(c,1,0,126,128,5)+stripe+plate(c,11,25,106,75,7,true)+
    repeat(1+i%4,k=>gem(b,64+(k-i%4/2)*24,62,.89))+plate(q,24,81,80,7,2)
  }
  if(has('chain'))return f.link(b)
  if(has('glass')){
   // The models address the upper-left 10x12 and 12x6 regions of a 16x16 sheet.
   const display=has('display_case'),w=display?80:96,height=display?96:48
   const edge=plate(f.c.e,0,0,w,8,1)+plate(f.c.e,0,height-8,w,8,1)
   const brace=repeat(2,i=>plate(f.c.e,i*(w-8),8,8,height-16,1))
   return edge+brace+(display?f.path(q,5,'M13 41L39 13H48L13 49Z M48 81L67 60V69Z'):'')
  }
  if(has('lantern'))return ring(b,64,19,.42)+plate(b,20,27,88,89,9)+plate(has('soul')?t:a,31,34,66,74)+
   f.spark(q,64,70,.82)+plate(b,11,24,106,13)
  if(has('clipboard'))return plate(h,17,8,94,113)+(has('back')?'':place(20,16,90,f.paper(q)))+plate(s,42,5,44,19)
  if(has('typewriter'))return f.paper(q)
  if(has('clock'))return plate(d,60,4,8,74)+pin(64,64,1.3)
  if(has('cookie'))return has('bottom')?boards(h,4):f.alpha(.4,fill(f.c.e,3))+board(h,0,0,128,19)
  if(has('disc'))return boards(h,4)+repeat(5,i=>plate(d,8+23*i,12,17,104))
  if(has('armor'))return f.slab(s)
  if(has('printing'))return (has('iron')?f.slab(s):boards(h,4))+(has('front')?plate(d,19,34,90,22)+
   plate(q,29,49,70,50):f.frame(d))
  if(has('sword'))return has('overlay')?f.tool(b,'sword'):f.slab(d)+f.frame(b)
  if(has('crafter')||has('sign'))return boards(h,4)+f.frame(b)
  if(has('catalog')||has('book'))return f.book(has('big')?v:h)
  if(has('lock'))return ring(b,64,39,.87)+plate(b,23,48,82,67,7)+gem(d,64,74,.95)
  if(has('plumb'))return plate(s,61,4,6,74)+gem(b,64,84,1.92)
  if(has('tape'))return ring(b,64,62,1.23)+(has('measure')?plate(q,18,91,104,16):'')
  throw Error(name)
 }
}

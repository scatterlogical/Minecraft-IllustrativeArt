module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {timber,color,rock,repeat,plate,fill,rot,board,boards,at,alpha,pin,path,mirror,ashlar}=f
 const {b,t,r,s,h,l,e,v,q}=f.c
 const books=repeat(8,i=>{
  const m=[t,r,b,l,v,h,s,r][i],height=25+i*17%15
  return at(14+i*12,49-height,plate(m,0,0,12,height,2)+plate(b,2,5,8,4,1))
 })
 return key=>{
  const m=color(timber,key)
  const has=word=>key.includes(word)
  const trim=plate(m,0,0,128,10,2)+plate(m,0,118,128,10,2)+plate(m,0,0,9,128,2)+plate(m,119,0,9,128,2)
  const counter=has('countertop')?ashlar(color(rock,key),0,0,128,16,1):''
  const inside=fill(m,0)+alpha(.28,boards(m,6))+trim
  const shelf=plate(m,8,60,112,8,2)
  const handle=(x,y)=>plate(b,x-13,y-4,26,8,3)+pin(x-9,y,.4)+pin(x+9,y,.4)
  const drawer=(x,y,width,height)=>plate(m,x,y,width,height,4)+
   board(m,x+4,y+4,width-8,height-8,1)+handle(x+width/2,y+height/2)
  const pane=(x,width)=>plate(m,x,12,width,104,5)+plate(m,x+5,18,width-10,91,3,true)+
   (has('glass')?alpha(.72,plate(e,x+9,22,width-18,83,3))+at(x+9,22,
    path(q,5,'M3 27L24 2H31L2 42Z M8 46L30 17 21 34Z')):board(m,x+9,22,width-18,83,1))+
   pin(x+width-7,64,.89)
  if(has('_top'))return boards(m,4)+trim
  if(has('_side'))return rot(90,boards(m,4))+trim+counter
  if(has('drawer')){
   const bottom=has('small_')?drawer(9,65,55,52)+drawer(64,65,55,52):
    has('with_door')?drawer(9,65,110,52)+plate(m,61,65,6,52,2):drawer(9,65,110,52)
   if(has('with_books'))return inside+at(0,8,books)+shelf+(has('_open')?handle(64,110):bottom)
   const top=has('small_')?drawer(9,11,55,52)+drawer(64,11,55,52):drawer(9,11,110,52)
   return inside+bottom+(has('_open')?shelf+handle(64,58):top)
  }
  if(has('bookshelf'))return inside+at(0,8,books)+at(0,66,books)+shelf+
   (has('_open')?'':mirror(128,pane(9,55)))
  if(has('_open'))return inside+shelf+(has('single_door')||has('block/glass_')?'':pane(9,55))+counter
  if(has('pantry'))return inside+pane(9,110)+shelf+handle(64,64)
  return inside+(has('single_door')||has('block/glass_')?pane(9,110):pane(9,55)+mirror(128,pane(9,55)))+counter
 }
}

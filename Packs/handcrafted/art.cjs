module.exports=kit=>{
 const f=require('../../Workshop/joinery.cjs')(kit)
 const {at,plate,paint,fill,path,repeat,rot,gem,ring,pin,group,board,boards,place,round}=f
 const {d,h,b,q,s,a,u,j,l,w,t,v}=f.c
 const overlay=key=>{
  const offset=['left','middle','right','single'].indexOf(key.split('_').pop())
  if(key.startsWith('books'))return repeat(2,row=>repeat(7,i=>{
   const m=[j,s,l,b,v,w,u][(i+offset+row*3)%7],height=31+(i*7+offset*11+row)%17
   return at(11+i*15,55+row*63-height,plate(m,0,0,15,height,3)+fill(b,4,2,4,10,2)+fill(q,3,2,12,10,7))
  }))
  if(key.startsWith('cobwebs')){
   const web=repeat(6,i=>rot(i*18,path(q,4,'M0 0L65 0V2Z'),0,0))+
    repeat(3,i=>at(0,0,path(q,4,'M0 61L31 49 49 29 61 0H64L51 31 32 51 0 64Z'),.34+i*.31))
   return offset%2?f.mirror(128,web):web
  }
  return repeat(4,i=>place(12+53*(i%2),7+62*Math.floor(i/2),51,
   key.startsWith('pots')?f.jar([w,b,u,l][(i+offset)%4]):f.flask([v,j,t,b][(i+offset)%4])))
 }
 const oven=key=>{
  const hot=key.endsWith('_on'),base=fill(d,1)+plate(d,0,0,128,128,7)
  if(key.includes('front'))return base+plate(s,8,26,112,92,8,true)+plate(d,15,35,98,73,7,true)+
   (hot?place(30,38,65,f.fire(a)):'')+plate(b,19,29,90,8)+repeat(4,i=>pin(23+27*i,15,1.35))
  if(key.includes('top'))return base+repeat(4,i=>ring(hot?a:s,34+60*(i%2),34+60*Math.floor(i/2),.76))
  return base+(key.endsWith('bottom')?'':f.vent(s))
 }
 return key=>{
  const [type,kind,part,style]=key.split('/'),name=key.split('/').pop()
  if(kind==='trophy')throw Error(key)
  if(kind==='oven')return oven(name)
  if(kind==='kitchen_hood')return fill(s,3)+plate(s,0,0,128,128)+
   (name.includes('pipe')?repeat(4,i=>plate(d,0,i*32,128,5,1)):f.vent(d))
  if(kind==='hammer')return rot(40,plate(h,54,12,20,110)+plate(s,17,18,94,36,6)+plate(b,50,16,28,40))
  if(kind==='fancy_painting')return plate(b,5,13,118,102,7)+plate(u,14,22,100,84)+round(a,83,46,.35)+
   path(l,2,'M14 90L37 50 68 84 91 69 114 96V104H14Z')
  if(kind==='stackable_jar')return fill(j,2)+repeat(4,i=>board(h,0,7*i,128,7))+plate(q,24,43,80,50)+gem(j,64,68,1)
  if(kind==='stackable_book'&&type==='item')return place(1,25,111,f.book(h))+place(14,0,100,f.book(l))
  if(part==='overlay')return overlay(name)
  if(name==='metal_particles')return f.ashlar(s,0,0,128,128)
  if(name==='bench'||name==='frozen_bench')return boards(name==='bench'?h:f.c.e,4)
  const m=f.color(f.swatches,key)
  if(kind==='crockery')return type==='item'?f.dish(m,key):f.pottery(m,key)
  if(kind==='pot')return f.pottery(m,key)
  if(kind==='trim')return f.trim(m,key)
  if(kind==='stackable_book')return fill(m,3)+plate(b,7,5,114,118)+plate(m,11,9,106,110)+gem(b,64,64,1.34)
  if(key.includes('cushion'))return type==='item'?rot(-11,place(14,14,100,f.cushion(m))):f.cushion(m)
  if(name.endsWith('sheet'))return type==='item'?rot(19,repeat(3,i=>plate(m,16,68-16*i,96,24,7))):
   f.curtain(m,'bottom')
  if(kind==='drawer'&&style.startsWith('front'))return f.cabinet(m,key,Number(style.slice(-1)))
  if(kind==='cupboard'&&/\d$/.test(name))return f.cabinet(m,key,1,Number(name.slice(-1)))
  if(kind==='counter'&&part!=='top')return f.cabinet(m,key,Number(name.slice(-1)))
  if(kind==='shelf'&&!/side|back|top/.test(name)){
   return fill(m,1)+repeat(2,i=>board(m,0,54+i*63,128,11))+
    (/_left|_single/.test(key)?plate(m,0,0,10,128,2):'')+(/_right|_single/.test(key)?plate(m,118,0,10,128,2):'')
  }
  if(/side|back|chair|bench|fancy_bed/.test(key))return rot(90,boards(m,6))
  return f.surface(m,key)
 }
}

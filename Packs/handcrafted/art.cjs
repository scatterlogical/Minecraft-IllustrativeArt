module.exports=kit=>{
 const f=require('../../Workshop/joinery.cjs')(kit)
 const {at,plate,paint,fill,path,repeat,rot,gem,ring,pin,group,board,boards,place,round}=f
 const {d,h,b,q,s,a,u,j,l,w,t,v}=f.c
 return key=>{
  const [type,kind]=key.split('/'),name=key.split('/').pop()
  if(type==='block')throw Error('Unbound Handcrafted block '+key)
  if(kind==='hammer')return rot(40,plate(h,54,12,20,110)+plate(s,17,18,94,36,6)+plate(b,50,16,28,40))
  if(kind==='fancy_painting')return plate(b,5,13,118,102,7)+plate(u,14,22,100,84)+round(a,83,46,.35)+
   path(l,2,'M14 90L37 50 68 84 91 69 114 96V104H14Z')
  if(kind==='stackable_book'&&type==='item')return place(6,21,104,f.book(h))+place(14,0,100,f.book(l))
  const m=f.color(f.swatches,key)
  if(kind==='crockery')return f.dish(m,key)
  if(key.includes('cushion'))return rot(-11,place(14,14,100,f.cushion(m)))
  if(name.endsWith('sheet'))return rot(19,repeat(3,i=>plate(m,16,68-16*i,96,24,7)))
  throw Error(key)
 }
}

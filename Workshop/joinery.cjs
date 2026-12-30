// Cabinet faces, turned ceramics and continuous surfaces for furniture models.
module.exports=kit=>{
 const f=require('./fabric.cjs')(kit)
 const {at,plate,paint,fill,path,repeat,rot,gem,ring,pin,group,board,boards,place,round}=f
 const {d,h,b,q,s}=f.c
 const swatches={...f.timber,...f.dyes,...f.rock,bricks:'bb6553',golden:'edb649',wood:'a46942',
  terracotta:'b7694c',dark:'454050',light:'ded9ce',plastic:'bebbb1'}
 const surface=(m,key)=>{
  if(f.match(f.timber,key))return boards(m,4)
  if(key.includes('bricks'))return f.pave(m,'running_bond')
  if(f.match(f.rock,key))return f.ashlar(m,0,0,128,128)
  return fill(m,3)+path(m,4,'M0 25L53 0H89L0 35Z M62 128L128 83V90Z')
 }
 const trim=(m,key)=>{
  const width=key.endsWith('thin')?12:key.endsWith('thicc')?32:21
  const rail=plate(m,0,-6,width,140,5)+fill(m,4,4,0,2,128)+fill(m,1,width-7,0,3,128)
  return rot(90,surface(m,key))+rail+(key.includes('corner')?rot(90,rail):f.mirror(128,rail))
 }
 const cabinet=(m,key,count,columns=1)=>{
  const left=!/_(right|middle)$/.test(key),right=!/_(left|middle)$/.test(key)
  const post=rot(90,board(m,0,116,128,12))
  const width=(128-(left+right)*12)/columns,height=104/count
  const panel=board(m,0,0,width,height)+plate(m,2,2,width-4,height-4,4,true)+
   plate(m,6,6,width-12,height-12,3)+plate(d,width/2-13,height/2-4,26,8,3)+pin(width/2,height/2,.87)
  return fill(m,0)+(left?post:'')+(right?f.mirror(128,post):'')+board(m,0,0,128,12)+board(m,0,116,128,12)+
   repeat(count*columns,i=>at(12*left+i%columns*width,12+Math.floor(i/columns)*height,panel))
 }
 const pottery=(m,key)=>{
  const stripe=key.includes('thin')?12:key.includes('wide')?32:key.includes('thick')?26:18
  return fill(m,3)+fill(m,2,0,93,128,35)+fill(m,4,0,7,128,5)+fill(m,1,0,49,128,stripe)+
   repeat(8,i=>gem(m,8+16*i,49+stripe/2,.58))+fill(q,4,0,45,128,2)+fill(q,4,0,52+stripe,128,2)
 }
 const dish=(m,key)=>{
  const cup=ring(m,92,59,.66)+paint(m,[[3,'M15 30H93L81 96 36 99Z',5],
   [2,'M23 47L42 80 79 82 85 51 79 94 38 96Z'],[5,'M27 43L38 46 39 68Z']])+plate(m,12,19,85,28,12,true)
  const bowl=paint(m,[[3,'M7 46L119 43 103 84 82 103 45 103 21 84Z',5],
   [2,'M16 57L42 80 90 85 112 55 101 83 79 100 46 100 25 82Z'],[5,'M28 62L45 71 58 91Z']])+
   plate(m,6,29,115,38,18,true)
  const plateIcon=group('translate(0 27) scale(1 .6)',round(m,64,64,1.32)+ring(m,64,64,1.38)+
   round(m,64,64,.8)+f.spin(6,gem(b,64,21,.39)))
  if(key.endsWith('combo'))return place(33,2,95,plateIcon)+place(0,18,84,bowl)+place(40,50,82,cup)
  return key.endsWith('plate')?plateIcon:key.endsWith('cup')?cup:bowl
 }
 return {...f,swatches,surface,trim,cabinet,pottery,dish}
}

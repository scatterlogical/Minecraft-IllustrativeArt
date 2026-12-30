// Folds, piping and wax. The same palette is used on the placed faces and inventory views.
module.exports=kit=>{
 const f=require('./finishes.cjs')(kit)
 const {at,plate,paint,fill,path,repeat,rod,rot,gem,ring,pin,group,clip,mirror,alpha}=f
 const {d,h,b,q}=f.c
 const curtain=(m,key)=>{
  const has=part=>key.includes(part)
  const fold=repeat(4,i=>at(32*i,0,paint(m,[
   [2,'M0 0H32V128H0Z'],[3,'M1 0H22L26 128H4Z'],[4,'M3 0H10L8 91Z M8 128L16 32 19 128Z'],
   [1,'M25 0H31L30 128H28Z']
  ])))
  const braid=plate(b,0,109,128,5,1)+repeat(8,i=>gem(b,8+16*i,119,.35))
  const hem=has('bottom')?braid:''
  const rail=has('top')?plate(h,0,3,128,9,2)+repeat(4,i=>plate(b,8+32*i,1,9,19,4)):''
  if(!has('open'))return fold+hem+rail
  const tied=has('middle')||has('compact')
  const mask=has('top')?'M0 0H128L90 38 47 91 34 128H0Z':
   tied?'M0 0H34L25 64 34 128H0Z':'M0 0H34L46 51 74 128H0Z'
  const panel=clip('silk',mask,fold+hem)+(tied?plate(b,0,56,33,15,4)+gem(b,26,66,.54):'')
  if(has('left'))return panel+rail
  if(has('right'))return mirror(128,panel)+rail
  return group('scale(.5 1)',panel+mirror(256,panel.replaceAll('silk','other')))+rail
 }
 const cushion=(m,sides='tbrl')=>{
  const seam=plate(m,0,2,128,7,2)+repeat(10,i=>fill(m,5,4+i*13,4,7,2))
  const piping=['t','r','b','l'].map((side,i)=>sides.includes(side)?rot(i*90,seam):'').join('')
  return fill(m,3)+paint(m,[
   [4,'M7 57L7 8H117L81 16 26 21Z M9 101L33 83 10 107Z'],
   [2,'M24 119L83 110 107 97 120 28 122 121Z M64 78L94 94 72 72Z'],
   [1,'M43 51L69 60 57 67Z M77 55L68 68 84 79 65 71Z']
  ])+piping+plate(m,57,57,14,14,6,true)+pin(64,64,.64)
 }
 const candle=(m,fat=false)=>{
  const width=fat?76:50
  return at(64,0,path(d,1,'M-4 34L-6 8 3 5 5 34Z',3)+plate(m,-width/2,24,width,94,9)+
   plate(m,-width/2,21,width,17,7)+plate(m,3,30,11,37,5)+path(m,5,'M-18 39L-11 46 -17 99Z'))
 }
 const strings=(m,key)=>repeat(6,i=>at(6+i*21,0,rod(h,0,0,5,128)+repeat(4,j=>gem(m,2,16+j*32,.46))))+
  (key.includes('top')?plate(b,0,0,128,13,2):'')+(key.includes('bottom')?plate(h,0,116,128,12,2):'')
 return {...f,curtain,cushion,candle,strings}
}

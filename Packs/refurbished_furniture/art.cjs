module.exports=kit=>{
 const f=require('../../Workshop/joinery.cjs')(kit)
 const {at,plate,paint,path,repeat,rot,gem,ring,pin,place,round}=f
 const {d,h,b,q,s,a,j,l,w}=f.c
 const food=key=>{
  const jam=key.includes('sweet')?j:a
  if(key.endsWith('_jam'))return f.jar(jam)
  if(key.includes('pizza')){
   const crust=key.includes('raw')?q:b,slice=key.endsWith('slice')
   const base=round(crust,64,64,1.31)+round(w,64,64,1.15)+round(a,64,64,1.05)
   const topping=key.includes('vegetable')?ring(l,64,34,.32)+gem(j,74,48,.48):
    round(j,64,36,.28)+gem(w,78,48,.47)
   return slice?paint(crust,[[3,'M9 24L56 9 118 19 68 118Z',5],
    [4,'M23 35L59 24 109 29 69 109Z'],[1,'M11 26L56 12 116 20 106 30 56 24 19 38Z']])+
    at(-10,-7,topping,1.18)+at(4,35,topping,.93):base+f.spin(6,topping)+round(j,64,64,.23)
  }
  if(key==='cheese')return paint(b,[[3,'M9 66L78 16 119 47V93L9 111Z',5],[4,'M12 66L78 19 115 46Z'],
   [2,'M13 98L115 81V91L13 107Z']])+round(b,44,83,.22)+round(b,96,64,.18)
  if(key==='dough')return f.group('translate(0 28) scale(1 .75)',round(q,64,64,1.32))
  if(key==='sea_salt'||key==='wheat_flour')return f.dust(key==='sea_salt'?s:q)
  const bread=paint(h,[[3,'M24 108V57L10 42 15 21 38 10 89 10 114 25 116 45 104 55V108Z',5]])+
   plate(key.includes('toast')?b:q,30,32,68,70,9)+plate(key.includes('toast')?b:q,20,18,88,29,11)
  if(key.includes('cheese'))return rot(-12,place(8,33,94,bread)+plate(a,7,58,110,34)+place(20,5,96,bread))
  return rot(12,bread+(key.includes('jam')?plate(jam,33,36,59,57,14)+gem(jam,52,51,.84):''))
 }
 return key=>{
  const [type,name]=key.split('/')
  if(type==='item'){
   if(name==='package')return f.box(h)+plate(q,42,53,43,25)
   if(name==='television_remote')return rot(25,plate(d,40,6,48,116,7)+gem(j,53,19,.6)+ring(s,64,48,.47)+
    repeat(9,i=>plate(q,46+i%3*13,72+13*Math.floor(i/3),10,10,2)))
   const grip=plate(h,54,72,20,50)+pin(64,111,.78)
   if(name==='spatula')return rot(36,plate(s,58,41,12,57)+grip+plate(s,36,5,56,56,8)+
    repeat(3,i=>plate(d,48+i*13,15,6,32,2)))
   if(name==='knife')return rot(39,grip+path(s,3,'M54 76V4L84 43 85 75Z',5)+path(s,5,'M80 71L62 23 81 46Z'))
   if(name==='wrench')return rot(39,plate(s,55,32,18,87)+path(s,3,'M36 12V42L64 57 92 40V12L68 33 58 31Z',5))
   return food(name)
  }
  throw Error('No item art for '+key)
 }
}

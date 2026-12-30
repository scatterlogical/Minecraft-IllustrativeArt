module.exports=kit=>{
 const f=require('../../Workshop/joinery.cjs')(kit)
 const {at,plate,paint,fill,path,repeat,rot,gem,ring,pin,board,boards,place,round}=f
 const {d,h,b,q,s,a,u,j,l,w,t,v}=f.c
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
  if(key.includes('cheese'))return rot(-12,place(8,33,94,bread)+plate(a,7,58,110,34)+place(20,-1,99,bread))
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
  if(name==='door_mat')return f.cushion(h)+f.four(plate(q,22,14,84,6,2))
  if(name==='doorbell')return plate(b,0,0,128,128,15)+ring(d,64,64,1.37)+round(q,64,64,.73)
  if(name.endsWith('plate'))return f.pottery(({apricity:b,cerulean:u,tuscan:w,stardust:v})[name.split('_')[0]]||q,
   name)
  const m=f.color(f.swatches,key)
  if(name.endsWith('lightswitch'))return fill(m,3)+plate(m,3,3,122,122)+plate(s,40,22,48,84,8,true)+plate(q,44,26,40,54)
  if(name.endsWith('ceiling_light'))return fill(m,3)+plate(m,0,0,128,128,8)+round(q,64,64,1.24)
  if(name.endsWith('crate'))return boards(m,5)+rot(45,board(m,-20,53,168,22))+f.four(board(m,0,0,128,16)+pin(8,8,.76))
  if(name.endsWith('sofa')||name.endsWith('stool'))return f.cushion(m)
  if(name.endsWith('drawer'))return f.cabinet(m,key,3)
  if(/cabinet/.test(name))return f.cabinet(m,key,1,2)
  if(name.endsWith('cutting_board'))return rot(90,boards(m,7))+path(m,1,'M12 33L54 69 27 40 96 79Z')
  if(name.endsWith('chair'))return rot(90,boards(m,5))
  return f.surface(m,key)
 }
}

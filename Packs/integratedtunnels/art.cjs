// A common socket with material symbols, directional arrows and separate error and idle states.
module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {plate,gem,path,arrow,at,repeat,rot,place,drop,bolt,fill,ring}=f
 const {s,b,d,j,t,l,q,v,u}=f.c
 const crate=path(b,3,'M18 35L64 10 110 33V89L66 117 18 91Z',8)+
  path(b,5,'M22 36L63 15 102 33 65 51Z')+path(b,1,'M66 57L105 39V87L66 110Z')
 const block=plate(s,16,16,96,96,9)+plate(d,32,32,64,64,8,true)
 const face=plate(v,17,17,94,94,12)+plate(q,29,49,22,19,4)+plate(q,76,49,22,19,4)+plate(d,44,85,42,9,3)
 const filter=path(s,3,'M12 18H116L78 72V99L51 113V72Z',6)+path(q,4,'M27 28H99L84 39H37Z')
 const gear=(m,x,y)=>gem(m,x,y,.71)
 return key=>{
  const has=x=>key.includes(x)
  const energy=has('energy'),fluid=has('fluid'),unit=has('item'),player=has('player')
  const icon=energy?bolt(b):fluid?drop(u):unit?crate:player?face:block
  const m=energy?b:fluid?u:unit?t:player?v:s
  const input=has('import'),output=has('export')
  if(has('part/')){
   const status=has('_error')?j:has('_inactive')?s:l
   const lamp=has('_error')?rot(45,plate(j,54,97,20,5,1)+plate(j,61,89,6,21,1),64,100):
    plate(status,43,95,42,10,3)
   const action=has('filter')?place(70,38,46,filter):input||output?arrow(status,91,63,.92,input?180:0):
    player?place(79,44,35,face):ring(m,95,62,.34)
   return fill(d,1)+plate(s,0,0,128,128,9)+plate(d,7,7,114,114,9)+plate(m,12,14,104,71,7,true)+
    place(13,23,62,icon)+action+lamp+(has('world')?repeat(4,i=>gear(q,32+21*i,14)):'')
  }
  if(has('/read/')){
   const meter=has('interfaces')?ring(s,86,85,.87):has('countby')?ring(q,80,76,.62)+
    rot(-42,plate(s,96,85,11,36,3),101,103):has('stacks')?repeat(3,i=>plate(m,61,59+i*17,59,15,3)):
    repeat(3,i=>plate(q,61+i*20,89-i*15,16,29+i*15,3))+(has('max')?plate(j,57,44,65,10,2):'')
   return place(1,1,83,icon)+meter
  }
  const mark=has('/filter')?place(70,67,56,filter):player?gear(b,99,92):arrow(q,96,92,1.07,input?180:0)
  const field=has('/entity/')?place(0,6,56,face):has('/entityitem/')?place(0,7,52,crate):
   has('/block/')?place(0,0,50,block):has('/world/')?ring(l,24,23,.47):''
  return place(field?34:1,field?2:7,field?76:93,icon)+field+mark
 }
}

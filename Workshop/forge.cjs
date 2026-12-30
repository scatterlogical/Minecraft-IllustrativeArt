// Parts shared by machinery, storage and workshop tools.
module.exports=kit=>{
 const f=require('./stamps.cjs')(kit)
 const {paint,plate,at,rot,path,fill,four,ring,repeat,gem,pin,alpha,pulse,neutral,boards,ramp,timber}=f
 const {s,b,d,y,w}=f.c
 const flange=(m,x=64,cy=64,k=1)=>at(x,cy,ring(m,0,0,1.72)+
  repeat(8,i=>rot(i*45,pin(0,-48,.91),0)),k)
 const tooth=m=>path(m,3,'M-10 -39L-9 -60 12 -56 7 -42Z',3)+path(m,5,'M-6 -56L8 -54 -6 -50Z')
 const wheel=m=>at(64,64,repeat(12,i=>rot(30*i,tooth(m),0)))+flange(m,64,64,.86)+ring(s)+gem(b,64,64,.77)
 const ingot=m=>paint(m,[
  [2,'M6 69L70 23 107 29 123 63 56 109 14 97Z',5],[3,'M7 70L72 24 106 29 45 77Z'],
  [4,'M12 69L72 26 97 30 43 48Z M8 72L43 79 51 103 17 95Z'],
  [5,'M15 69L53 43 38 62 46 73Z'],[1,'M54 103L95 62 105 35 120 62Z']])
 const bucket=(m,fluid)=>paint(m,[
  [2,'M7 26L32 14H96L121 26 104 106 82 117H44L23 106Z',5],[3,'M12 39L57 48 62 110 30 102Z'],
  [1,'M77 48L116 39 101 103 76 113Z'],[4,'M20 45L36 50 38 94Z M69 52H77L72 89Z'],
  [4,'M7 26L32 15H95L121 26V37L94 48H32L7 37Z',3],
  [1,'M16 29L35 20H93L112 29 91 39H35Z']
 ])+(fluid?path(fluid,3,'M18 30L39 24H94L110 30 95 37 88 74 75 68 74 39H36Z',3)+
  path(fluid,5,'M25 31L39 26H78L46 33Z M78 40L87 38 81 58Z'):'')
 const liquid=(m,flow=false,count=32)=>pulse(count,(i,phase)=>{
  const body=fill(m,3)+repeat(8,j=>{
   const x=(18+39*j+phase*8)%128,cy=(11+53*j+(flow?i*128/count:phase*6))%128
   const wave=path(m,2,'M0 7L14 0 45 3 23 6 15 13Z')+path(m,5,'M4 6L15 1 32 3 16 4Z')
   return repeat(4,k=>at(x-128*(k%2),cy-128*Math.floor(k/2),wave,1+.21*Math.sin(2*i*Math.PI/count+j)))
  })
  return alpha(.8,m===y?neutral(body):body)
 },flow?1:2)
 const coil=m=>plate(d,41,5,46,118,5)+repeat(5,i=>rot(-9,plate(m,23,14+20*i,82,16,5),64,22+20*i))
 const inset=(m,n=12)=>plate(m,n,n,128-2*n,128-2*n,6,true)
 const frame=m=>four(plate(m,0,0,128,13,2))+four(pin(7,7,.78))
 const planks=name=>boards(ramp(timber[name]||'d9d3c5'),4)
 return {...f,ingot,liquid,bucket,flange,tooth,wheel,coil,inset,frame,planks}
}

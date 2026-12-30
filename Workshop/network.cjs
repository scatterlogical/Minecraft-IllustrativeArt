// The centre identifies the resource. Edge inlays and the meter carry capacity, including at inventory scale.
module.exports=kit=>{
 const f=require('./forge.cjs')(kit)
 const {plate,repeat,gear,gem,drop,bolt,fire,jewel,flask,place,slab,inset,at,rot,ring,path,round,frame,spark}=f
 const {s,d,l,b,t,u,o,v,r,e,k,m,q,y,g}=f.c
 const grades=[s,o,t,b,u,r,v,g,m,q]
 const spectrum={energy:b,soul:g,source:v,fluid:u,chemical:l}
 const sigil=kind=>({energy:()=>bolt(b),soul:()=>fire(g),source:()=>jewel(v),fluid:()=>drop(u),
  chemical:()=>flask(l),item:()=>f.box(o)})[kind]()
 const meter=(tier,x,cy)=>at(x,cy,repeat(5,i=>plate(i<=tier%5?grades[tier]:d,i*15,0,13,tier>=5?13:9,2)))
 const drive=(kind,tier,shape)=>{
  const color=grades[tier],sign=sigil(kind)
  if(shape==='block')return slab(color)+inset(d,10)+plate(s,19,15,90,11,3)+
   place(26,21,76,sign)+meter(tier,27,98)
  if(shape==='part')return rot(45,plate(d,24,24,80,80,10)+plate(color,30,30,68,68,6)+
   f.four(repeat(3,i=>plate(b,42+i*18,15,9,14,2))))+place(33,29,62,sign)+meter(tier,28,84)
  const portable=shape==='portable'
  const cover=plate(d,9,12,110,107,13)+plate(color,15,17,98,94,10)+plate(d,23,23,82,78,8,true)
  const pins=repeat(5,i=>plate(b,30+i*15,6,10,17,2))
  const light=portable?plate(t,16,5,96,17,5)+spark(q,88,12,.26):pins
  return cover+light+place(31,24,66,sign)+meter(tier,28,91)
 }
 const terminal=(color,icon)=>slab(s)+plate(d,10,9,108,110,7,true)+plate(color,16,16,96,76,6)+
  plate(d,22,22,84,64,5,true)+place(32,21,64,icon)+repeat(5,i=>plate(i===4?color:s,19+19*i,98,14,12,3))
 const port=(color,icon)=>slab(d)+frame(s)+ring(color,64,64,1.41)+place(38,38,52,icon)
 return {...f,drive,sigil,terminal,port}
}

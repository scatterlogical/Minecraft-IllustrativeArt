module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {round, repeat:n, plate, ring, pin}=f
 const {s, b, t, q, d}=f.c
 const tape=(color,x)=>plate(q,x,84,83-x,19,2)+n(5,i=>plate(d,x+5+i*9,84,4,10,1))+
  round(color,74,59,.96)+ring(s,74,59,.78)+pin(74,59,1.55)+plate(s,x,77,11,32,2)
 const art={
  'item/tape_measure':()=>
   tape(b,17),
  'item/tape_measure2':()=>
   tape(t,4),
 }
 return key=>art[key]?.()
}

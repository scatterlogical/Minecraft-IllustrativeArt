module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {q,b,t,h,j,l}=f.c
 const {plate,gem,ring,round,spin,leaf}=f
 const bowl=(c,food)=>round(h,64,69,1.15)+round(c,64,58,.97)+food+plate(h,18,85,92,18,8)
 return key=>{
  const has=x=>key.split("/").pop().includes(x)
  if(has('salad'))return bowl(l,spin(5,leaf(t,64,64,0)+gem(j,53,32,.53))+f.spark(b,67,42,.7))
  if(has('onion'))return bowl(b,spin(3,ring(q,64,37,.39)))
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {plate, ring, gem, four}=f
 const {s, w, t}=f.c

 const art={
  'item/ponder_coordinate':()=>
   ring(s,64,64,1.34)+four(plate(w,59,7,10,29,3))+gem(t,64,64,1),
 }
 return key=>art[key]?.()
}

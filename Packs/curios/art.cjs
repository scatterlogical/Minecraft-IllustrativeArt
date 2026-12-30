module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {chest, jewel, ring, gem, neutral}=f
 const {y}=f.c

 const art={
  'slot/an_focus_slot':()=>
   neutral(jewel(y)),
  'slot/bangle_slot':()=>
   neutral(ring(y,64,64,1.45)+gem(y,64,102,.85)),
  'slot/empty_shoulders_slot':()=>
   neutral(chest(y)),
 }
 return key=>art[key]?.()
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, flask, link, neutral}=f
 const {s, b, t, y}=f.c

 const art={
  'item/empty_potion_slot':()=>
   neutral(flask(y)),
  'item/ender_linker_blank':()=>
   link(s),
  'item/ender_linker_bound':()=>
   link(t)+spark(b,65,61,.77),
 }
 return key=>art[key]?.()
}

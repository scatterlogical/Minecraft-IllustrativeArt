module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {round, spark, repeat:n, alpha}=f
 const {b, q, u, e, j}=f.c
 const glow=color=>n(13,i=>alpha(.07,round(color,64,64,1.45-i*.09)))+alpha(.4,spark(color))
 const art={
  'block/effects/blueglow':()=>
   glow(u),
  'block/effects/floatingsphere':()=>
   round(e,64,64,1.36)+spark(q,45,32,.56),
  'block/effects/redglow':()=>
   glow(j),
  'block/effects/yellowglow':()=>
   glow(b),
 }
 return key=>art[key]?.()
}

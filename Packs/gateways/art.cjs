module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spin, round, spark, pulse, at, rot, gem}=f
 const {t, v, q}=f.c
 const portal=(count,scale)=>pulse(count,(i,phase)=>at(64,64,at(-64,-64,
  round(v,64,64,1.14)+rot(360*i/count,spin(3,gem(t,64,34,.75)))+spark(q,64,64,.51+.18*phase)),scale))
 const art={
  'item/gate_pearl_large':()=>
   portal(16,1.16),
  'item/gate_pearl_med':()=>
   portal(12,.9),
  'item/gate_pearl_small':()=>
   round(v,64,64,.67)+spark(t,64,64,.5),
 }
 return key=>art[key]?.()
}

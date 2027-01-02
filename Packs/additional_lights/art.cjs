module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, fire, handle, machine, glass, pulse, rot, place}=f
 const {b, t, a, d, e}=f.c
 const art={
  'item/soul_wand':()=>
   rot(38,handle(d)+place(23,1,82,fire(t))),
 }
 return key=>art[key]?.()
}

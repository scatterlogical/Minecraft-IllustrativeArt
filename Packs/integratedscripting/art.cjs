module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {terminal, flange, frame, paper, disc, slab, vent, pulse, repeat:n, gem, arrow}=f
 const {t, v, q, d, k, j, g}=f.c

 const art={
  'customoverlay/script':()=>
   paper(q),
  'item/scripting_disk':()=>
   disc(t),
 }
 return key=>art[key]?.()
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, slab, plate, ring, gem, four, boards}=f
 const {b, t, v, d}=f.c

 const art={
  'block/disenchanting_table_side':()=>
   boards(d)+plate(v,0,0,128,21,2)+plate(b,0,109,128,19,2),
  'block/disenchanting_table_top':()=>
   slab(d)+four(gem(t,16,16,.8))+ring(v,64,64,1.16)+spark(b),
 }
 return key=>art[key]?.()
}

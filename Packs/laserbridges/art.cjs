module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {round, spark, bolt, slab, machine, glass, pulse, fill, alpha, grid}=f
 const {s, t, y, d, e}=f.c

 const art={
  'block/laser_block_powered':()=>
   pulse(16,(i,x)=>alpha(.6+.24*x,fill(t,3))+glass(e)),
  'block/laser_fence_source_block':()=>
   machine(s,grid(27,27,4,4)),
  'block/laser_fence_source_block_powered':()=>
   machine(s,grid(27,27,4,4)+bolt(t)),
  'block/laser_source_base':()=>
   slab(d),
  'block/laser_source_block':()=>
   machine(d,round(y,64,64,.98)),
  'block/laser_source_block_powered':()=>
   machine(d,round(t,64,64,.98)+spark(e)),
 }
 return key=>art[key]?.()
}

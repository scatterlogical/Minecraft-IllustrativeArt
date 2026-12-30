module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {round, rod, slab, pulse, at, rot, repeat:n, fill, gem}=f
 const {b, w, a, v, d, e}=f.c
 const rods=n(5,i=>rod(a,i*26-1,-2,27,132)+fill(b,5,i*26+7,31*i%70,6,36))
 const ends=fill(w,0)+n(16,i=>round(a,16+32*(i%4),16+32*Math.floor(i/4),.33))
 const flint=fill(d,1)+n(16,i=>at(16+32*(i%4),16+32*Math.floor(i/4),gem(d,0,0,1.1),1,i*53))
 const art={
  'block/antimatter_block':()=>
   pulse(5,(i,sin)=>slab(d)+round(v,64,64,1.2)+rot(45*i,gem(e,64,32,1)+gem(v,65,91,.75))),
  'block/blaze_rod_block':()=>
   rods,
  'block/blaze_rod_block_end':()=>
   ends,
  'block/flint_block':()=>
   flint,
 }
 return key=>art[key]?.()
}

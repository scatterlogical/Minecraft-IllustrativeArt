module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {slab, ring, gem, pin, four}=f
 const {s, t}=f.c

 const art={
  'block/floor_sprinkler':()=>
   slab(s)+ring(t,64,64,1.21)+four(pin(64,37,1.13))+gem(s,64,64,1.17),
 }
 return key=>art[key]?.()
}

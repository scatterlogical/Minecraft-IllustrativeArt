module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {drop, jar, dust, gem}=f
 const {q, m, z}=f.c

 const art={
  'item/rose_quartz_nugget':()=>
   gem(m,64,64,1.55),
  'item/sulfur':()=>
   dust(z),
  'item/sulfuric_acid':()=>
   drop(z),
  'item/sulfuric_acid_bucket':()=>
   jar(z),
  'item/sulfuric_bone_meal':()=>
   dust(q)+gem(z,52,69,.9),
 }
 return key=>art[key]?.()
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, heart, flask, pulse, at, repeat:n, fill, path, gem, alpha}=f
 const {t, l, q, z, j}=f.c
 const fluid=count=>pulse(count,(i,sin)=>alpha(.82,fill(l,3)+n(4,j=>at(0,32*j+sin*5,
  path(l,4,'M0 11L31 2 77 19 99 16 128 11V16L77 27 32 11 0 16Z')+gem(z,22+j*27,15,.32)))))
 const art={
  'block/xp_flowing':()=>
   fluid(32),
  'block/xp_still':()=>
   fluid(32),
  'mob_effect/cure':()=>
   flask(l)+spark(q,81,78,.54),
  'mob_effect/pacification':()=>
   heart(t)+spark(l,68,61,.71),
 }
 return key=>art[key]?.()
}

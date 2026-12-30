module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {chest}=f
 const {s, b, t, d, h}=f.c

 const art={
  'item/diamond_utility_vest':()=>
   chest(t),
  'item/gold_utility_vest':()=>
   chest(b),
  'item/iron_utility_vest':()=>
   chest(s),
  'item/leather_utility_vest':()=>
   chest(h),
  'item/netherite_utility_vest':()=>
   chest(d),
 }
 return key=>art[key]?.()
}

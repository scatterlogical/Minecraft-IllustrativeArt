module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {label}=f
 const {s, b, h, o}=f.c

 const art={
  'item/brass_nameplate':()=>
   label(b),
  'item/copper_nameplate':()=>
   label(o),
  'item/iron_nameplate':()=>
   label(s),
  'item/mini_brass_nameplate':()=>
   label(b,true),
  'item/mini_copper_nameplate':()=>
   label(o,true),
  'item/mini_iron_nameplate':()=>
   label(s,true),
  'item/mini_wood_nameplate':()=>
   label(h,true),
  'item/wood_nameplate':()=>
   label(h),
 }
 return key=>art[key]?.()
}

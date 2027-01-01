module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {drop,book,filter,gear}=f
 const {s,b,t,l}=f.c
 const art={
  'gui/patchouli':()=>
   book(l),
  'item/hydroponic_simulation_processor':()=>
   filter(l,drop(t)),
  'item/machine_setting_copier':()=>
   filter(s,gear(b,64,64,1)),
  'item/machine_setting_copier_stored':()=>
   filter(b,gear(l,64,64,1)),
 }
 return key=>art[key]?.()
}

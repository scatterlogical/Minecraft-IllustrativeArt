module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {drive, sigil, place}=f

 const art={
  'gui/sprites/chemical_resource_type':()=>
   sigil("chemical"),
  'item/1024b_chemical_storage_disk':()=>
   drive("chemical",2,"disk"),
  'item/1024b_chemical_storage_part':()=>
   drive("chemical",2,"part"),
  'item/256b_chemical_storage_disk':()=>
   drive("chemical",1,"disk"),
  'item/256b_chemical_storage_part':()=>
   drive("chemical",1,"part"),
  'item/64b_chemical_storage_disk':()=>
   drive("chemical",0,"disk"),
  'item/64b_chemical_storage_part':()=>
   drive("chemical",0,"part"),
  'item/8192b_chemical_storage_disk':()=>
   drive("chemical",3,"disk"),
  'item/8192b_chemical_storage_part':()=>
   drive("chemical",3,"part"),
  'item/creative_chemical_storage_disk':()=>
   drive("chemical",8,"disk"),
 }
 return key=>art[key]?.()
}

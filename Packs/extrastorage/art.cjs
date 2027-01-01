module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {drive}=f

 const art={
  'item/disks/1048576b_fluid':()=>
   drive("fluid",3,"disk"),
  'item/disks/16384b_fluid':()=>
   drive("fluid",0,"disk"),
  'item/disks/262144b_fluid':()=>
   drive("fluid",2,"disk"),
  'item/disks/65536b_fluid':()=>
   drive("fluid",1,"disk"),
  'item/parts/1048576b_fluid':()=>
   drive("fluid",3,"part"),
  'item/parts/16384b_fluid':()=>
   drive("fluid",0,"part"),
  'item/parts/262144b_fluid':()=>
   drive("fluid",2,"part"),
  'item/parts/65536b_fluid':()=>
   drive("fluid",1,"part"),
 }
 return key=>art[key]?.()
}

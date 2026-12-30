module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {liquid, frame, inset, planks, plate, pin, boards}=f
 const {s, b, w, y, h}=f.c
 const pull=(kind,stripped)=>planks(kind)+plate(stripped?s:b,31,51,66,23,6)+pin(42,62,1)+pin(86,62,1)
 const art={
  'block/acacia_handle':()=>
   pull("acacia",false),
  'block/birch_handle':()=>
   pull("birch",false),
  'block/cabinet':()=>
   boards(w,4)+frame(h),
  'block/cherry_handle':()=>
   pull("cherry",false),
  'block/crimson_handle':()=>
   pull("crimson",false),
  'block/dark_oak_handle':()=>
   pull("dark_oak",false),
  'block/jungle_handle':()=>
   pull("jungle",false),
  'block/mangrove_handle':()=>
   pull("mangrove",false),
  'block/oak_handle':()=>
   pull("oak",false),
  'block/pale_oak_handle':()=>
   pull("pale_oak",false),
  'block/spruce_handle':()=>
   pull("spruce",false),
  'block/str_acacia_handle':()=>
   pull("acacia",true),
  'block/str_crimson_handle':()=>
   pull("crimson",true),
  'block/str_jungle_handle':()=>
   pull("jungle",true),
  'block/str_warped_handle':()=>
   pull("warped",true),
  'block/warped_handle':()=>
   pull("warped",false),
  'block/water_still':()=>
   liquid(y),
  'item/cabinet_door':()=>
   plate(w,18,4,92,120,6)+inset(h,29)+pin(96,61,1),
  'item/cabinet_drawer':()=>
   plate(w,5,26,118,76,6)+plate(b,37,54,54,20,5),
 }
 return key=>art[key]?.()
}

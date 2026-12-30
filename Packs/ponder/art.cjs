module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {path, four}=f
 const {y}=f.c

 const art={
  'gui/placement_indicator':()=>
   four(path(y,5,"M2 38V2H41L33 12H12V29Z",2)),
 }
 return key=>art[key]?.()
}

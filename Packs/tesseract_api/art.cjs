module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {path, four}=f
 const {t}=f.c

 const art={
  'block/cube_overlay':()=>
   four(path(t,4,"M1 35V1H35L27 8H8V28Z",2)),
 }
 return key=>art[key]?.()
}

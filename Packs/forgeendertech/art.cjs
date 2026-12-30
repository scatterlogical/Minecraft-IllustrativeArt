module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {glass, path, boards}=f
 const {s, d, e, h}=f.c

 const art={
  'block/glass_broken':()=>
   glass(e)+path(s,4,"M2 22L49 61 72 10 55 68 126 91 51 75 34 118 44 70Z",2),
  'block/leather_dark':()=>
   boards(d,2),
  'block/leather_light':()=>
   boards(h,2),
 }
 return key=>art[key]?.()
}

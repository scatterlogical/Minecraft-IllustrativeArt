module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {paint:p}=f
 const {s}=f.c

 const art={
  'ingot':()=>
   p(s,[[3,"M5 72L71 19 106 29 122 65 57 110 12 93Z",5],[5,"M9 73L72 22 103 31 48 83Z"],
    [1,"M51 85L106 33 119 64 58 105Z"]]),
 }
 return key=>art[key]?.()
}

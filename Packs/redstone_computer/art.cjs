module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {bolt, machine}=f
 const {r, d}=f.c

 const art={
  'block/redstone_computer':()=>
   machine(d,bolt(r)),
 }
 return key=>art[key]?.()
}

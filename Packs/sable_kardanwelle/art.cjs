module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {machine, link}=f
 const {s, b}=f.c

 const art={
  'block/cardan_connector':()=>
   machine(s,link(b)),
 }
 return key=>art[key]?.()
}

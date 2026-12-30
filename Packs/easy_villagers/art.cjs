module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {repeat:n, fill, plate, gem}=f
 const {l, h}=f.c

 const art={
  'block/farm':()=>
   fill(h,1)+n(4,i=>plate(h,1+i*32,0,31,128,3)+gem(l,16+i*32,43+i%2*40,.74)),
 }
 return key=>art[key]?.()
}

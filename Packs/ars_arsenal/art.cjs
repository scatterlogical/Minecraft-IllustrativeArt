module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 return key=>key.endsWith('_hat')?f.cap(f.hue(key)):f.medallion(f.hue(key),f.star(f.c.q))
}

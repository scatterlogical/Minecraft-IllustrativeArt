module.exports=kit=>{
 const {extra,color,curtain}=require('../../Workshop/fabric.cjs')(kit)
 return key=>curtain(color(extra,key),key)
}

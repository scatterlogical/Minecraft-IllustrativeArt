module.exports=kit=>{
 const {extra,color,candle}=require('../../Workshop/fabric.cjs')(kit)
 return key=>candle(color(extra,key))
}

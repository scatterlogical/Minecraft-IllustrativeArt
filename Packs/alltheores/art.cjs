module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 return key=>key.startsWith('item/')?f.part(f.metal(key),key):undefined
}

module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 const blocks=require('./blocks.cjs')
 const {d,s,a}=f.c
 return key=>{
  const block=blocks(key)
  if(block)return block
  const c=key.endsWith('_on')?a:d
  return f.slab(s)+(key.includes('_top')?f.ring(c,64,64,1.56)+f.ring(c,64,64,.94):f.coil(c))
 }
}

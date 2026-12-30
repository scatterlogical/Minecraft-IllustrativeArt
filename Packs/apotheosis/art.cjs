module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {k,b,d,t,v,h}=f.c
 return key=>{
  if(key.includes('rune'))return f.medallion(v,f.skull(t))
  if(key.endsWith('bottom'))return f.boards(h)+f.frame(d)
  if(key.endsWith('case'))return f.glass(t)+f.frame(b)
  return f.slab(k)+f.frame(b)+(key.endsWith('lit')?f.fire(t):f.jewel(v))
 }
}

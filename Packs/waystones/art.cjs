module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {s,k,v,t,q}=f.c
 return key=>{
  if(key.endsWith('feather'))return f.leaf(t,35,113,31,2.47)
  if(key.endsWith('scroll'))return f.scroll(v,f.rune(t,'portal'))
  if(key.endsWith('epitaph'))return f.seal(s,f.rune(q,'wing'))
  if(key.endsWith('memorial'))return f.ashlar(s,0,0,128,128)+f.small(f.rune(q,'wing'))
  return f.ashlar(k,0,0,128,128)+f.rune(v,'portal')
 }
}

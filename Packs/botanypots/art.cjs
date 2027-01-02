module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 return key=>{
  if(key.endsWith('seed'))return f.neutral(f.path(f.c.s,3,'M63 117L56 61 10 23 52 28 66 47 112 13 91 61 72 70Z',5))
  if(key.endsWith('soil'))return f.neutral(f.box(f.c.s))
 }
}

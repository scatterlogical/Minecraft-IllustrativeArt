module.exports=kit=>{
 const f=require('../../Workshop/industry.cjs')(kit)
 const {q}=f.c
 const color=f.palette({dark:'3f3859',light:'faf1df',kivi:'48445a',inverted:'764193',xychorium:'c3bcd6'})
 return key=>{
  const n=key.split('/').pop(),c=color(n.replace('xychorium_',''),q)
  if(key.startsWith('item/'))return n.includes('gem')?f.jewel(c):f.component(c,n)
  if(key.startsWith('particle/'))return f.pave(c,'square_paving')
  throw Error('Missing non-block art '+key)
 }
}

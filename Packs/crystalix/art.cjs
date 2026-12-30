module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const neighbours=require('../../Workshop/neighbours.cjs')
 return (key,rule)=>{
  const m=key.includes('color')?f.c.y:f.c.e
  if(key.endsWith('top'))return {w:16,h:128,body:f.alpha(.52,f.plate(m,0,0,16,128,2))}
  const rim=key.includes('bordered')?6:key.includes('clear')?1:3
  const centre=f.alpha(key.includes('clear')?.09:.24,f.fill(m,4))+
   f.alpha(.51,f.path(m,5,'M6 74L51 12 73 6Z M55 122L116 55 100 85Z'))
  const edge=f.fill(m,3,0,0,128,rim)
  if(rule)return neighbours(f,'crystalix',key,rule,centre,edge,f.fill(m,3,0,0,rim,rim))
  return f.four(edge)+centre
 }
}

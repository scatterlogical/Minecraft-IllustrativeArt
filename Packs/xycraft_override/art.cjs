module.exports=kit=>{
 const f=require('../../Workshop/industry.cjs')(kit)
 const {s,d,a,v,b,j}=f.c
 const color=f.palette({...f.rock,nether:'722e3a',red_nether:'a52e3b',end_stone:'ded797',prismarine:'609b91',
  purpur:'ad7cab',bricks:'af5741',wood:'ac733a',mud:'95604d'})
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x)
  const c=color(n==='bricks'?n:n.replace('_bricks',''),s)
  if(has('observer'))return f.slab(s)+f.ring(d)+f.gem(has('on')?j:d,64,64,1.44)
  if(has('pillar'))return has('top')?f.slab(c)+f.frame(c):f.strip(c,true)
  if(has('magma')||has('crying')||has('gilded'))return f.ore(d,has('magma')?a:has('crying')?v:b)
  const pattern=has('tiles')||has('block')?'square_paving':has('top')?'diamond_paving':'running_bond'
  return f.pave(c,pattern)+(has('chiseled')?f.frame(c)+f.small(f.rune(c,has('bricks')?'shield':'gem'),84):'')
 }
}

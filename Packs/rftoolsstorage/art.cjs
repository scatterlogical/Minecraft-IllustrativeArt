module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {d,s,t,b,l,q,v}=f.c
 return key=>{
  const has=k=>key.includes(k),n=Number(key.match(/\d/)?.[0]||0)
  if(has('overlay'))return has('ore')?f.gem(b,64,64,1.2):f.plate(has('remote')?v:q,26,95,76,13)
  if(has('machine'))return has('top')?f.slab(s):f.terminal(t,has('scanner')?f.eye(b):has('crafting')?
   f.gear(s,64,64):f.box(b))
  if(has('tablet'))return f.filter(has('empty')?d:t,has('scanner')?f.eye(q):f.box(b))
  if(has('storagemodule'))return f.drive('item',n,'disk')+(has('active')?f.spark(l,86,30,.58):'')
  return f.seal(s,has('dimlet')?f.spark(v):has('filter')?f.eye(t):has('ore')?f.jewel(b):
   has('dump')?f.arrow(b,64,64,1.86,90):has('control')?f.gear(t,64,64):f.box(s))
 }
}

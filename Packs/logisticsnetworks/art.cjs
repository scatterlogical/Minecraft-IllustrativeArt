module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {s,b,t,v,d,q,l,u}=f.c
 return key=>{
  const has=k=>key.includes(k)
  if(has('wrench'))return f.rot(34,(has('screen')?'':f.plate(d,50,6,28,115)+f.plate(has('case')?b:s,29,13,70,46))+
   (has('case')||has('base')?'':f.plate(t,38,19,52,29)))
  if(has('desktop'))return f.terminal(s,f.box(t))
  if(has('rack'))return f.vent(d)
  if(has('filter')){
   const size=has('small')?1:has('medium')?2:has('big')?3:0
   const icon=size?f.repeat(size,i=>f.plate(b,13,16+i*33,102,21)):has('name')?f.paper(q):has('durability')?
    f.heart(t):has('mod')?f.gear(v,64,64):has('tag')?f.label(b):has('amount')?f.box(b):has('nbt')?f.book(t):f.box(s)
   return f.filter(s,icon)
  }
  const c=has('diamond')?t:has('gold')?b:has('netherite')?d:has('source')?v:has('chemical')?l:has('dimensional')?u:s
  return f.seal(c,has('network')?f.link(q):has('chemical')?f.flask(l):has('pattern')?f.paper(q):
   has('node')?f.gear(b,64,64):f.jewel(c))
 }
}

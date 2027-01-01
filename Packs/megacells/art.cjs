module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {u,b,s,t,d,v,l,m,e}=f.c
 return key=>{
  if(key.startsWith('block/'))throw Error(key)
  const has=k=>key.includes(k)
  const c=has('bronze')?f.c.o:has('osmium')?e:has('fluid')?u:has('chemical')?l:has('experience')?b:
   has('soul')?t:has('source')?v:has('mana')?m:s
  if(has('sky_'))return has('ingot')?f.ingot(c):f.slab(c)
  if(has('cell_side')){
   const i=['1m','4m','16m','64m','256m'].indexOf(key.split('_').pop())
   if(i<0)throw Error(key)
   return f.plate([e,t,b,v,m][i],16,97,96,16)+f.repeat(i+1,k=>f.pin(26+k*19,105,.64))
  }
  if(has('housing'))return f.plate(d,9,12,110,107,13)+f.plate(c,15,17,98,94,10)+
   f.plate(d,21,26,86,71,6,true)+(has('portable')?f.plate(t,25,9,78,13):'')
  if(has('back')||has('sides'))return f.vent(s)
  if(has('interface'))return f.terminal(v,f.spark(t))
  if(has('workbench'))return f.filter(t,f.gear(b,64,64))
  const kind=has('chemical')?'chemical':'item'
  return f.drive(kind,has('bulk')?9:has('tiers')?6:has('misc')?4:5,'disk')
 }
}

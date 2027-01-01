module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const {d,b,v,t,l,s,u,e,q,a,h,m}=f.c
 return key=>{
  const name=key.split('/').pop(),has=x=>name.includes(x),c=has('base_bangle')?s:f.hue(name),n=Number(name.at(-1))||0
  if(key.startsWith('mob_effect')||has('thread'))return f.spell(key)
  if(has('bag'))return has('trim')?f.plate(b,51,56,26,29,6):f.bag(has('curio')?t:v)
  if(has('charm'))return f.pendant(c,f.paw(q))
  if(has('shards'))return f.part(c,'shard')
  if(has('pod'))return f.round(b,64,71,1.01)+f.leaf(t,64,44,47)
  if(has('horn'))return f.path(q,3,'M9 102Q81 81 99 9L116 23Q97 107 23 118Z',5)+f.gem(b,92,44)
  if(has('mastery'))return f.medallion(v,f.star(b))
  if(has('mirror')||has('soulbound'))return f.book(has('mirror')?e:t)
  return f.charm(key,c)
 }
}

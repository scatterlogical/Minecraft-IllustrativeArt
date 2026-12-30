module.exports=kit=>{
 const f=require('../../Workshop/signals.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const media={chemical:'flask',energy:'bolt',fluid:'water',item:'earth',redstone:'link',unknown:'no'}
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=has('tough')?d:has('fancy')?b:s
  if(has('buffer'))return f.control(s,rune(t,media[n.slice(7)]))
  if(has('cable'))return f.pipe(c,has('fancy')?o:d)+(has('tunnel')?frame(v):'')
  if(has('manager'))return has('bot')?slab(has('tunnel')?v:d):port(has('tunnel')?v:s,b)
  if(has('press'))return slab(s)+f.press(h,has('top'))
  if(has('intake'))return port(s,has('inactive')?d:u)
  if(has('disk'))return f.disk(t)
  if(has('form'))return f.paper(q)+small(rune(j,'field'))
  if(has('gun'))return small(f.gun(o,f.paper(q)),107)
  if(has('tool'))return f.wrench(t)
  if(has('xp'))return has('goop')?f.drop(l):f.part(l,'shard')
  throw Error(key)
 }
}

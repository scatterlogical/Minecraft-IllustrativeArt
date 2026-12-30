module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const {d,b,v,t,l,s,u,e,q,a,h,m}=f.c
 return key=>{
  const name=key.split('/').pop(),has=x=>name.includes(x),c=has('base_bangle')?s:f.hue(name),n=Number(name.at(-1))||0
  if(key.startsWith('mob_effect')||has('thread'))return f.spell(key)
  if(key.startsWith('block/')){
   if(has('leaves'))return f.rot(90*n,f.canopy(b))+f.repeat(n+1,i=>f.spark(q,24+i*37,34+i%2*44,.43))
   if(has('sapling'))return f.sprig(b)
   if(has('log'))return f.draw(key,has('yellow')?b:v,h)+
    (has('top')?'':f.repeat(3,i=>f.gem(has('stripped')?b:v,19+i*42,17+(n*23+i*49)%96,.44)))
   if(has('pod'))return f.leaf(l,64,46,4)+f.round(b,64,72,.42+n*.29)
   if(has('vines'))return f.rot(180,f.sprig(v,has('lit')?b:null))
   if(has('sparkflower'))return f.sprig(b,a)
   if(has('relay'))return f.ring(c,64,64,1.41)+f.gem(b,64,64,1.56)
   if(has('prism')){
    const symbol={acc:'arrow',arc:'arc',chaining:'link',dec:'back',homing:'aim',pierce:'beam',rainbow:'star'}
    return has('base')?f.slab(v):f.prism(has('rainbow')?m:v,f.rune(b,symbol[name.split('_')[0]]))
   }
   if(has('urn'))return f.pottery(u,key)
   if(has('mirror'))return f.glass(e)+f.frame(b)
   if(has('shrine'))return f.slab(u)+f.rune(e,'wave')
   if(has('rock'))return f.pave(t,'flagstone')
   if(has('upstream'))return f.rune(has('magma')?a:c,has('top')?'rays':'up')
   throw Error(key)
  }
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

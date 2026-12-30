module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const {q,s,d,v,l,t,a,b,e,h,m,u}=f.c
 const charms={dispel:'no',ender:'eye',fall:'wing',fire:'fire',golden:'star',night:'eye',powdered:'frost',
  sonic:'music',undying:'heart',void:'portal',water:'water',wither:'death'}
 return key=>{
  const name=key.split('/').pop(),has=x=>name.includes(x)
  const c=has('golden')?b:has('polished')?s:has('archwood')?h:f.hue(name,d)
  if(has('wayfinder'))return f.ring(b,64,64,1.53)+f.four(f.gem(t,64,18,.62))+(has('blank')?'':
   f.rot(Number(name.slice(-2))*11.25,f.path(v,4,'M64 105L49 64 64 22 79 64Z',4)+
    f.path(q,4,'M64 27L53 64H75Z')+f.gem(b,64,64,.66)))
  if(has('lantern'))return f.lantern(c,has('soul')?t:has('magelight')?v:a)
  if(has('chain'))return f.repeat(3,i=>f.ring(c,64,26+i*38,.62))+f.plate(c,59,20,10,88)
  if(has('door'))return f.draw(key,c,c)
  if(has('charm'))return f.pendant(has('ender')?t:b,f.rune(has('night')?u:has('fire')?a:v,charms[name.split('_')[0]]))
  if(has('carpet'))return f.cushion(m)
  if(has('cracked'))return (has('small')?f.pave(c,'running_bond'):has('large')?f.pave(c,'square_paving'):
   f.ashlar(c,0,0,128,128))+f.path(d,1,'M24 0L62 49 50 69 104 128 42 70 54 49Z')
  if(has('jar'))return has('xp')?f.jar(l):f.glass(v)+f.frame(b)
  if(has('spawner'))return f.frame(v)+f.four(f.plate(d,35,0,10,128))+f.spark(b)
  if(has('nexus')&&!has('scroll'))return f.slab(d)+f.medallion(b,f.rune(v,'portal'))
  if(has('wand'))return f.wand(b,f.star(v))
  if(has('codex'))return f.paper(has('lost')?s:has('ancient')?h:q)+f.gem(v,65,64,1.19)
  if(has('haversack'))return f.bag(h,has('filled'))
  if(has('scroll')||has('parchment'))return f.scroll(b,has('nexus')?f.ring(t):has('explore')?f.aim(v):f.spark(v))
  if(has('crystal'))return f.jewel(e)
  if(has('index'))return f.book(has('stabilized')?t:v)
  if(has('reliquary'))return f.box(d)+f.gem(v,64,67,1.26)
  return f.spell(key)
 }
}

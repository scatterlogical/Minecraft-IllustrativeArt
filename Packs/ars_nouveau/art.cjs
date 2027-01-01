module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const {d,q,b,v,l,m,s,t,h,a,e}=f.c
 return key=>{
  const name=key.split('/').pop(),has=x=>name.includes(x),c=f.hue(name)
  if(key.startsWith('block/'))throw Error('Block sent to item renderer '+key)
  if(has('spellbook'))return f.book(f.color(f.dyes,name))
  if(has('black_frame'))return f.frame(d)
  if(has('familiar'))return f.pendant(c,f.paw(q))
  if(has('end_fiber'))return f.repeat(3,i=>f.line(v,'M'+(17+i*24)+' 102q-12 -44 41 -81',9))
  if(has('scroll'))return f.scroll(v,f.spark(b))
  if(has('bucket'))return f.bucket(s,v)
  return f.spell(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const {d,q,b,v,l,m,s,t,h,a,e}=f.c
 return key=>{
  const name=key.split('/').pop(),has=x=>name.includes(x),c=f.hue(name)
  if(key.startsWith('block/')){
   if(has('turret'))return f.ring(b,64,64,1.5)+f.ring(c)+f.gem(has('manipulation')?e:has('transmutation')?t:c,64,64,1.3)
   if(has('rune'))return f.medallion(d,has('necro')?f.skull(q):f.star(s))
   if(has('prism'))return f.prism(v,f.spark(q))
   if(has('log'))return f.draw('block/oak_log_top',h,h)
   if(has('plush'))return f.paw(a)
   if(has('jar'))return f.glass(e)+f.frame(b)
   if(has('mana16')||has('mana64'))return f.liquid(v)
   const glyph={alteration_apparatus:'gear',fluid_sourcelink:'water',mana_relay:'link',mana_splitter:'twin',
    planarium:'portal',source_condenser:'gem'}
   return f.machine(v,f.rune(b,glyph[name]))
  }
  if(has('spellbook'))return f.book(f.color(f.dyes,name))
  if(has('black_frame'))return f.frame(d)
  if(has('familiar'))return f.pendant(c,f.paw(q))
  if(has('end_fiber'))return f.repeat(3,i=>f.line(v,'M'+(17+i*24)+' 102q-12 -44 41 -81',9))
  if(has('scroll'))return f.scroll(v,f.spark(b))
  if(has('bucket'))return f.bucket(s,v)
  return f.spell(key)
 }
}

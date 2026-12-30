module.exports=kit=>{
 const f=require('../../Workshop/industry.cjs')(kit)
 const {s,d,q,b,t,e,h,o}=f.c
 const {plate,gem,repeat,rot,fill}=f
 const color=f.palette({dark:'3f3859',light:'faf1df',kivi:'48445a',inverted:'764193',xychorium:'c3bcd6'})
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=color(n.replace('xychorium_',''),q)
  if(has('gem'))return f.jewel(c)
  if(key.startsWith('item/'))return f.component(c,n)
  if(has('ore'))return f.ore(has('kivi')?color('kivi'):has('stone')?s:d,has('aluminum')?e:q)
  if(has('torch'))return plate(c,52,33,24,95)+plate(d,41,24,46,19)+f.place(36,0,56,f.fire(b))
  if(has('pillar')&&!has('lamp'))return has('top')?f.slab(c)+f.frame(c):f.strip(c,true)
  if(has('geyser'))return has('top')?f.port(d,t):has('chunks')?f.ore(d,t):f.strip(d,true)
  if(has('lamp')){
   const positions=['cube','flush','lantern','mount','pillar','pole_base','pole_light']
   return f.slab(has('pole_base')?d:e)+f.frame(d)+f.spin(positions.findIndex(has)+3,plate(s,59,3,10,24))+
    gem(has('pole_base')?s:q,64,64,has('xl')?2:1)
  }
  if(has('raw'))return f.pave(c,'flagstone')
  if(n==='kivi')return fill(c,3)+f.ashlar(c,0,0,128,128)
  const base=has('layers')?f.strip(c):f.pave(c,has('bricks')?'running_bond':'square_paving')
  return base+(has('cloud')?f.alpha(.52,f.small(f.rune(q,'wind'),92)):has('shiny')?
   repeat(3,i=>f.spark(q,24+40*i,21+34*i,.52)):'')
 }
}

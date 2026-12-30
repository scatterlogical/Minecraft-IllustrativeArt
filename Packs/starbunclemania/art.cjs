module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const {b,d,v,s,t,q,l,h,a,u,j}=f.c
 return key=>{
  const has=x=>key.includes(x),name=key.split('/').pop()
  if(has('direction')){
   const degrees={north:-90,east:0,south:90,west:180,up:-90,down:90}
   return f.scroll(has('up')||has('down')?v:b,f.arrowAt(d,degrees[name.split('_').pop()]))
  }
  if(has('hat'))return f.cap(has('chef')?q:has('builder')?a:has('star')?v:has('miner')?b:d)
  if(has('string'))return f.line(q,'M78 5Q28 35 62 64T44 122',5)
  if(has('parchment'))return f.paper(q)
  if(has('scroll'))return f.scroll(u,has('allow')?f.mark(l,'yes'):has('deny')?f.mark(j,'no'):f.drop(u))
  if(has('shades')||has('mask'))return f.plate(h,15,54,98,12)+f.repeat(2,i=>f.ring(has('mask')?j:d,36+i*56,63,.76))
  if(has('battery'))return f.jar(v)+f.bolt(b)
  if(has('bin'))return f.box(v)+f.spark(b)
  if(has('degree'))return f.scroll(b,f.star(v))
  if(has('board'))return f.boards(h)
  if(has('saw'))return f.wheel(s)
  if(has('stonecutter'))return has('side')?f.boards(h):f.slab(s)+f.plate(d,54,5,20,118)
  if(has('tray'))return f.boards(d,2)
  if(has('grill')||has('grate'))return f.vent(d)
  if(has('spoon'))return f.plate(h,57,29,14,98)+f.round(h,64,30,.58)
  if(has('block/'))return f.slab(has('gold')?b:has('side')?d:s)+(has('top')?f.ring(d,64,64,1.4):
   has('mixer')?f.gear(v,64,64):'')
  if(has('whirlisprig'))return f.small(f.sprig(has('fall')?a:l,b),116)
  return f.paw(has('drygmy')?h:has('alakarkinos')?u:b)
 }
}

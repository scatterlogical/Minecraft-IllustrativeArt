module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('balloon'))return key.startsWith('item')?f.line(h,'M64 73Q42 99 67 120',4)+
   f.round(c,64,48,1.02)+gem(q,49,28,.64):f.cushion(c)
  if(has('rivet'))return key.startsWith('item')?f.component(s,'bolt'):slab(s)+gem(d,64,64,1.38)
  if(has('measure'))return plate(b,8,21,88,83,14)+ring(d,50,60,.75)+plate(q,68,80,has('alt')?55:33,16)
  if(key.startsWith('item'))return small(rot(30,repeat(4,i=>plate(h,6,i*32+9,116,14))+
   repeat(has('incomplete')?1:2,i=>plate(s,17+i*79,0,16,128))),91)
  if(has('anchor')||has('bearing')){
   const trim=has('bearing')?s:b
   if(has('top')||has('front'))return port(trim,h)
   if(has('side')||has('support')||has('girder'))return striped(h,trim)
   if(has('bottom'))return slab(trim)
   return port(h,trim)
  }
  if(has('wheel'))return f.wheel(s)
  if(has('chain'))return has('connection')?port(h,d):f.link(s)
  if(has('andesite'))return slab(c)
  if(has('beam'))return striped(has('dyed')?q:h,d)
  if(has('track')){
   const rails=repeat(2,i=>plate(has('portal')?v:has('dyed')?q:s,10+90*i,0,18,128))
   return repeat(4,i=>plate(h,0,i*32+7,128,18))+rails+(has('crossing')?rot(90,rails):'')
  }
  if(has('glue')||has('strand'))return has('strand')?plate(a,54,0,20,128):f.glass(a)
  throw Error(key)
 }
}

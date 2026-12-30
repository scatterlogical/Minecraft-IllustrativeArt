module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('monocle'))return ring(b,51,49,1.04)+f.round(e,51,49,.54)+f.line(b,'M87 52Q119 95 81 119',5)
  if(has('marker'))return f.seal(j,rune(q,'arrow'))
  const metal=has('market')?o:has('creative')?v:has('terminal')?s:has('link')?t:b
  if(has('front'))return control(metal,rune(q,has('market')?'chest':has('link')?'chain':
   has('terminal')?'field':has('creative')?'star':'book'))
  if(has('back'))return port(metal,d)
  if(has('side'))return casing(h,metal)
  if(has('top'))return slab(metal)+frame(h)
  if(has('bottom'))return f.boards(h)
  throw Error(key)
 }
}

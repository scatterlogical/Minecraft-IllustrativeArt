module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  const mineral=f.palette({magnetite:'454057',bauxite:'cb7144',galena:'807797',lignite:'65403a',
   thorium:'658979',lithium:'ccd8de',tungsten:'555d63'})(n)
  if(key.startsWith('item')){
   if(has('hammer'))return small(f.tool(b,'hammer'),102)
   if(has('oil'))return f.drop(d)
   if(has('sulfur'))return f.dust(a)
   return f.part(mineral,has('raw')?'raw':'ingot')
  }
  throw Error(key)
 }
}

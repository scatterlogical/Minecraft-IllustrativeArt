module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('bucket'))return f.bucket(s,has('coral')?j:has('oxidizer')?e:a)
  if(has('contraption'))return f.chip(b,rune(q,has('cloner')?'twin':has('_mover')?'arrow':'no'))
  if(has('glue'))return f.jar(l)
  if(has('resin'))return f.drop(a)
  if(key.startsWith('item'))return f.component(c,n)
  if(has('adapter'))return port(has('advanced')?b:s,t)
  if(has('blade')||has('wing'))return striped(has('tempered')?d:c,b)
  if(has('cable'))return has('hub')?port(h,o):has('block')?casing(h,has('relay')?o:s):f.pipe(d,o)
  if(has('wheel'))return f.wheel(has('reaction')?s:b)
  if(has('coral'))return control(o,rune(j,'plant'))
  if(has('ore'))return f.ore(has('deepslate')?d:s,c)
  if(has('platinum'))return has('casing')?casing(h,c):has('raw')?f.pave(c,'flagstone'):slab(c)
  if(has('window'))return f.tank(has('container')?s:o)
  if(has('tank'))return has('top')?port(o):slab(has('inner')?d:o)
  if(has('propeller'))return f.rotor(o)
  if(has('redstone'))return switcher(s,has('_on')?j:d)
  if(has('burner'))return has('top')?port(d,o):has('side')?striped(d,s):control(d,f.fire(has('liquid')?t:a))
  if(has('thruster'))return nozzle(has('creative')?v:has('ion')?t:has('liquid')?o:has('solid')?h:s,
   has('closed')?d:has('ion')?e:a,has('vector')?4:8)
  if(has('stirling')||has('transmission'))return casing(d,has('stirling')?b:s)+ring(o)
  throw Error(key)
 }
}

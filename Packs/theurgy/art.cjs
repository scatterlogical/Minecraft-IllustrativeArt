module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {s,b,e,h,d,v,l,a,t,u,q,w,j}=f.c
 const {plate,ring,gem,place,rot,slab,frame}=f
 const cycles=require('./cycles.json')
 const animated=require('../../Workshop/pulses.cjs')(f)
 return key=>{
  if(Object.hasOwn(cycles,key))return animated(key,cycles[key])
  const has=x=>key.includes(x),n=Number(key.at(-1))||0
  const c=has('rare')?v:has('precious')?b:has('abundant')?h:s
  if(has('divination_rod')){
   const tier=has('amethyst')?v:has('_t1')?h:has('_t2')?s:has('_t3')?b:has('_t4')?t:c
   return rot(28,plate(h,55,38,18,89)+f.line(tier,'M25 27L64 62 98 27',11))+
    place(48,5,74,f.medallion(has('sulfur')?a:tier,rot(n*45,f.arrowAt(q))))
  }
  if(has('niters'))return f.dust(c)+place(42,8,48,has('gems')?f.jewel(t):has('metals')?f.ingot(b):f.part(h,'raw'))
  if(key.startsWith('item/jar_label'))return has('frame')?frame(c):f.label(q)
  if(has('jar'))return f.jar(has('unfired')?w:has('ceramic')?q:has('iron')?s:e)+
   (has('labeled')?place(39,44,50,f.label(q)):'')
  if(has('filter')&&!has('block'))return f.filter(b,has('list')?f.paper(q):f.star(t))
  if(has('wand'))return f.wand(s,f.drop(t))
  if(has('hermetica'))return f.book(b)
  if(has('shard')||has('crystal'))return f.part(
   has('sal_')?e:has('water')?u:has('lava')?a:s,has('shard')?'shard':'crystal')
  if(has('gold')&&has('item/'))return f.ingot(b)
  if(has('sulfur_ingot'))return f.ingot(a)
  if(has('wire'))return f.coil(w)
  if(has('salt'))return f.dust(q)
  if(has('starter'))return f.jar(l)
  if(has('ore'))return f.ore(has('deepslate')?d:s,e)
  if(has('vat')){
   if(has('open'))return frame(h)
   if(has('top')||has('bottom'))return f.boards(h)+frame(s)
   return rot(90,f.boards(h))+plate(s,0,8,128,13)+plate(s,0,107,128,13)+
    (has('front')?ring(b)+gem(has('active')?l:d,64,64):'')
  }
  if(has('logistics')){
   if(has('node'))return has('base')?slab(d):has('connector')?frame(b):slab(s)+ring(b)
   if(has('filter'))return f.machine(s,f.gear(b,64,64))
   return f.machine(h,f.arrowAt(has('fluid')?u:b,has('inserter')?90:-90))
  }
  if(has('pedestal'))return slab(d)+ring(has('result')?l:has('target')?a:t,64,64,1.45)
  if(has('incubator'))return has('pipe')?plate(b,42,0,44,128):slab(has('gold')?b:has('bronze')?w:s)+
   (has('vessel')?f.glass(e):f.frame(d))
  if(has('brazier'))return slab(d)+ring(h,64,64,1.45)+(has('lit')?f.fire(a):'')
  if(has('oven'))return slab(d)+f.furnace(s,false)
  if(has('tank'))return f.glass(e)+frame(s)
  if(has('cauldron'))return slab(s)+ring(d,64,64,1.5)
  if(has('socket'))return slab(d)+ring(b)
  if(has('emitter'))return f.machine(d,f.bolt(has('sulfur')?b:j))
  if(has('distiller'))return f.machine(w,f.flask(e))
  if(has('catalyst'))return f.machine(s,f.drop(s))
  if(has('accumulator'))return f.machine(h,f.jewel(e))
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const menril=f.ramp('307784')
 const extra=require('./aspects.cjs')(f)
 const inlays=require('./inlays.json')
 return key=>{
  if(Object.hasOwn(inlays,key))return extra(key)
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=has('chorus')?v:menril
  if(item){
   if(has('bucket'))return f.bucket(s,c)
   if(has('chunk'))return f.part(c,'crystal')
   if(has('door'))return f.draw('item/oak_door',menril,d)
   if(has('wrench')){
    const symbol=has('aspect')?'gem':has('settings')?'gear':has('side')?'arrow':has('offset')?'up':'bolt'
    return f.wrench(c)+(n==='wrench'?'':place(5,6,47,rune(q,symbol)))
   }
   if(has('integration'))return f.book(c)
   if(has('proto'))return f.jewel(v)+leaf(t,56,51,52)
   if(has('labeller'))return small(f.gun(c,f.paper(q)),106)
   return f.chip(c,rune(q,has('input')?'back':has('output')?'arrow':has('director')?'link':
    has('enhancement')?'up':has('programmer')?'field':'gem'))
  }
  if(has('cable'))return f.pipe(c)
  if(has('door'))return f.draw('block/menril_door_'+(has('upper')?'top':'bottom'),c,d)
  if(has('torch'))return plate(has('stone')?s:h,53,24,22,104)+gem(t,64,25,1.2)
  if(has('overlay'))return repeat(4,i=>plate(q,42,85-16*i,44,10))
  if(has('battery'))return has('up')?port(c,b):slab(d)+small(f.battery(has('creative')?v:t,has('full')?4:1),112)
  if(has('brick'))return f.pave(c,'running_bond')
  if(has('squeezer'))return rot(has('_y')?90:0,slab(c)+f.press(s,false))
  if(has('basin'))return slab(c)+plate(d,14,14,100,100,9,true)
  const symbol=has('delay')?'time':has('proxy')?'link':has('programmer')?'field':has('coal')?'fire':
   has('materializer')?'earth':'chest'
  if(has('side'))return f.strip(c)+small(rune(s,symbol),50)
  if(has('top'))return slab(c)+small(rune(b,symbol),67)
  if(has('back'))return port(c,s)
  return f.control(c,rune(q,symbol))
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 const {plate,rot,repeat,gear}=f
 const {l,b,u,v,h,a,m,e,q,s}=f.c
 return key=>{
  const [type]=key.split('/'),has=t=>key.includes(t)
  const c=f.metal(key)
  if(type==='item'){
   if(has('connector'))return f.seal(f.c.d,has('energy')?f.bolt(b):has('fluid')?f.drop(u):
    has('heat')?f.fire(a):has('chemical')?f.flask(l):f.box(h))
   if(has('core'))return f.seal(c,f.bolt(e))
   if(has('enriched'))return f.ingot(c)+f.spark(q)
   if(has('scrap'))return has('box')?f.box(h):gear(s,64,69,1.1)+plate(h,13,79,73,22)
   if(has('reflector'))return rot(32,plate(s,13,28,102,72)+plate(e,17,33,94,61)+f.spark(q))
   if(has('matter'))return f.drop(v)+f.spark(m)
   return f.part(c,key)
  }
  throw Error('Missing recipe '+key)
 }
}

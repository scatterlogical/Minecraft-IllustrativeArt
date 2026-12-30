module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {s,d,b,v,j,t,l,u,q,m,h}=f.c
 const {arrow,gem,gear,ring,box,bolt,eye,drop,plate,round}=f
 const symbols={
  fast_pickup:bolt(t),round_robin:ring(q),mimic:f.figure(s),delay:ring(b)+f.pin(64,64,1.52),
  pushing:arrow(b,64,64,1.84),range_down:arrow(j,64,64,1.81,90),range_up:arrow(l,64,64,1.81,-90),
  redstone:gem(j,64,64,2.73),regulator:gear(b,64,64),stack:box(h),xp:drop(l),inspection:eye(q),bulk:box(d),
  mod:gear(v,64,64),regex:f.spark(b),tag:f.label(b),activator:f.figure(b),breaker:f.wheel(d),creative:f.jewel(m),
  detector:eye(t),energy:bolt(b),distributor:arrow(t,64,64,1.84),dropper:arrow(s,64,64,1.82,90),
  extruder:f.ingot(t),flinger:arrow(b,64,64,1.71,-30),fluid:drop(u),placer:box(l),player:f.figure(q),
  puller:arrow(s,64,64,1.84,180),sender:arrow(s,64,64,1.84),vacuum:drop(v),void:ring(d,64,64,1.4),
  blast:f.fire(j),camouflage:eye(l),muffler:f.link(d),security:eye(j),speed:bolt(t),sync:f.link(b),
  override:f.bolt(j),core:gem(t,64,64,2.12),blank:''
 }
 return key=>{
  const name=key.split('/').pop()
  if(key.startsWith('block/')){
   if(name==='template_frame')return f.frame(s)
   if(name.startsWith('port'))return f.port(s,name.endsWith('open')?ring(t):plate(d,23,23,82,82))
   if(name.includes('front'))return f.terminal(s,gear(name.endsWith('active')?t:d,64,64))
   return name.endsWith('side')?f.vent(s):f.slab(s)+f.frame(d)
  }
  if(name==='manual')return f.book(t)
  const c=name.includes('augment')?v:name.includes('module')?t:name.includes('filter')?s:b
  if(/_layer[01]$/.test(name))return name.endsWith('0')?plate(c,14,14,100,100,8):f.four(gem(q,64,19,.52))
  const id=Object.keys(symbols).find(k=>k==='mod'?name.startsWith('mod_'):name.includes(k))
  if(!id)throw Error(key)
  const overlay=name.includes('energy_distributor')?f.place(50,62,48,bolt(q)):''
  const icon=symbols[id]+overlay+(name.endsWith('_pull')?arrow(q,65,92,1.43,180):'')
  const tier=Number(name.match(/_module_([1-3])$/)?.[1]||0)
  const rank=f.repeat(tier,i=>gem(b,64+19*(i-(tier-1)/2),106,.65))
  return name.includes('filter')?f.filter(c,icon):f.seal(c,icon)+rank
 }
}

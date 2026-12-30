module.exports=kit=>{
 const f=require('../../Workshop/signals.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const logic={calculator:'field',comparator:'repel',debugger:'eye',io:'chain',pulse_throttler:'time',
  randomizer:'twin',reader:'book',rs_nor_latch:'link',selector:'aim',sequencer:'arrow',t_flip_flop:'back',tag:'gem'}
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=f.hueFor(n)
  if(folder('sticky_note'))return n==='text'?repeat(3,i=>plate(d,31,33+i*20,65,6)):
   rot(item?-7:0,plate(c,12,12,104,104)+path(c,5,'M87 116L116 87 87 87Z',3))
  if(folder('microchip'))return has('signal')?gem(has('on')?j:d,64,64,1.3):
   small(rune(q,{down:'down',up:'up',east:'arrow',west:'back',north:'pull',south:'repel'}[n.split('_')[1]]))
  if(folder('floppy_disk'))return f.disk(c)
  if(folder('logic_array'))return f.chip(c,repeat(4,i=>gem(c,49+i%2*30,49+Math.floor(i/2)*30,.87)))
  if(has('gate'))return f.gate(n)
  if(has('background'))return has('circle')?round(q,64,64,1.24):plate(q,7,7,114,114)
  if(has('border'))return has('circle')?spin(36,plate(s,57,5,14,10)):small(frame(s),116)
  if(has('battery'))return f.battery(j)
  if(has('bit'))return f.jewel(j)
  if(has('circuit'))return f.chip(l,f.bolt(j))
  return rune(q,logic[n])
  throw Error(key)
 }
}

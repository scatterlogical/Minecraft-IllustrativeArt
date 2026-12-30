module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {d,h,s,b,a,t,q,l,v}=f.c
 const {plate,gem,place,ring,repeat}=f
 return key=>{
  const has=x=>key.includes(x),n=Number(key.at(-1))||0
  if(has('charge'))return repeat(4,i=>plate(i<n?a:d,30+18*i,87,14,13,3))
  if(has('block/')){
   if(has('projector'))return f.machine(s,f.rune(has('_on')?a:d,'portal'))+(has('card')?plate(b,42,11,46,16):'')
   if(has('marker'))return f.slab(d)+f.aim(has('gray')?s:a)
   if(has('workbench'))return f.boards(h)+f.frame(d)+(has('tape')?ring(b):'')
   return f.machine(h,has('mark')?f.aim(b):has('end')?f.gear(s,64,64):f.rune(a,'time'))
  }
  if(has('wallet'))return f.bag(h,has('full'))
  if(has('handbook'))return f.book(a)
  if(has('time_steel'))return f.ingot(s)
  if(has('time_twister'))return f.medallion(s,f.rune(a,'wind'))
  if(has('chronometer'))return f.medallion(b,f.rune(q,'time'))
  if(has('upgrade'))return f.seal(s,has('teleport')?f.figure(t):has('knowledge')?f.book(b):f.aim(a))
  if(has('location_card'))return f.rot(-17,plate(s,12,32,104,65)+plate(h,20,45,88,14)+
   (has('written')?gem(t,76,74,.86):''))
  if(has('screen_on'))return plate(a,24,24,80,52)+place(41,26,44,f.aim(q))
  const icon=has('broadcaster')?f.rune(has('enabled')?t:s,'rays'):has('projector')?f.book(v):has('battery')?
   f.bolt(a):has('cell')?f.jewel(b):has('twister')?f.wind(a):has('screening')?f.eye(t):f.aim(d)
  return plate(h,10,9,108,110,14)+plate(d,19,18,90,66,7)+place(33,19,62,icon)+plate(s,24,84,80,19)
 }
}

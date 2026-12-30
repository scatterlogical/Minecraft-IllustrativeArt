module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const badges={friendly:'heart',hostile:'death',personnel:'life',spawn:'paw',access:'shield',alter:'gear',
  camouflage:'eye',capacity:'chest',collection:'pull',confiscation:'back',disintegration:'no',fusion:'chain',
  glow:'star',inverter:'repel',reinforcement:'earth',rotation:'arc',scale:'up',shock:'bolt',silence:'music',
  speed:'wind',sponge:'water',stabilization:'aim',translation:'arrow',warn:'rays'}
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(!item)return has('machine')?slab(s):rot(has('vertical')?90:0,f.pipe(d,has('active')?t:s))
  if(has('module')&&!has('dome'))return f.chip(has('anti')?j:t,rune(q,badges[f.match(badges,n)]))
  if(has('battery'))return f.battery(t)
  if(has('card'))return plate(s,6,24,116,80)+plate(d,9,35,110,18)+
   (has('blank')?'':place(67,54,46,rune(t,has('frequency')?'wave':has('power')?'bolt':'life')))
  if(has('mode')||has('dome')){
   if(has('cube'))return f.box(t)
   if(has('pyramid'))return path(t,3,'M7 98L64 8 121 98 76 117Z',5)+path(t,5,'M64 15L74 109 14 95Z')
   if(has('sphere'))return round(t,64,64,1.19)+gem(q,45,39,.59)
   if(has('dome'))return path(t,3,'M6 93Q64 -63 122 93Q64 116 6 93Z',4)
   if(has('custom'))return f.gear(t,64,64)
   return plate(t,23,25,82,83,15)+ring(has('tube')?d:t,64,28,.83)
  }
  if(has('focus'))return f.medallion(s,rune(t,'aim'))
  if(has('handbook'))return f.book(t)
  if(has('remote'))return small(f.control(s,rune(e,'rays')),101)
  if(has('steel'))return has('ingot')?f.ingot(s):f.dust(s)
  throw Error(key)
 }
}

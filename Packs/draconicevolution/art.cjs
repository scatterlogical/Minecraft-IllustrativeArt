module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const alloy=f.palette({draconium:'885abb',wyvern:'6335ad',draconic:'ed8e24',awakened:'ff7418',chaos:'362744',
  chaotic:'372844',creative:'e958b2',module:'8e92a6',awakened_draconium:'ff7418'})
 const heart=(metal,ink,energy)=>spin(4,path(metal,3,'M25 30L61 4 53 22 67 37 41 45Z',4))+
  ring(metal,64,64,1.21)+round(ink,64,64,.72)+small(rune(q,energy?'bolt':'spark'),45)
 const emit=(ink,pull)=>gem(ink,106,64,.61)+repeat(2,i=>gem(ink,95,25+78*i,.51))+
  (pull?line(ink,'M'+(68-pull*17)+' 64H113',3):'')
 const extra=require('./modules.cjs')(f)
 const inlays=require('./inlays.json')
 return key=>{
  if(Object.hasOwn(inlays,key))return extra(key)
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=alloy(n,v),ink=has('chaot')||has('chaos')?j:has('draconic')||has('awakened')?a:has('wyvern')?m:e
  if(has('chaos_crystal'))return f.jewel(d)+small(f.spark(j),59)
  if(item){
   if(has('dislocator'))return f.medallion(has('advanced')?b:has('un_bound')?s:has('bound')?t:v,rune(q,'portal'))
   if(has('magnet'))return line(has('advanced')?a:v,'M28 19V78Q64 139 100 78V19',24)+
    repeat(2,i=>plate(s,14+72*i,9,28,27))
   if(has('exchanger'))return f.wand(v,rune(b,'twin'))
   if(has('spawner'))return f.box(m)+small(f.eye(v),58)
   if(has('binder'))return f.wand(b,f.link(v))
   if(has('tablet'))return f.book(v)+gem(b,61,61,1.1)
   if(has('core'))return heart(c,ink,has('energy'))
   if(folder('module'))return f.chip(c,rune(ink,'bolt'))
   if(has('bow')){
    const pull=has('pulling')?1+index:index
    return has('pulling_e')?emit(ink,pull):f.bow(c,pull)+emit(ink,pull)
   }
   if(has('staff'))return f.wand(c,f.spark(ink))
   if(has('arrow'))return rot(-43,rune(t,'arrow'))
   if(has('capacitor'))return f.battery(c,has('creative')?4:has('chaotic')?3:has('draconic')?2:1)
   if(has('chest'))return f.chest(c)+gem(ink,64,56,1.2)
   return f.draw(key,c,s)||f.component(c,n)
  }
  if(has('draconium_block'))return has('side')?f.strip(c,true):slab(c)+frame(d)+small(f.jewel(ink),68)
  if(has('celestial'))return f.control(v,rune(b,'time'))
  if(has('disenchanter'))return has('top')?port(v,s):has('side')?f.strip(v,true):slab(d)
  if(has('dislocation'))return f.control(d,rune(j,'portal'))
  if(has('pedestal'))return f.strip(v,true)+plate(b,0,0,128,17)
  if(has('chest'))return f.casing(v,d)+gem(a,64,64,1.31)
  if(has('detector'))return f.control(has('advanced')?o:v,rune(q,'life'))
  if(has('gate'))return f.control(d,rune(has('fluid')?t:a,has('fluid')?'water':'bolt'))
  if(has('grinder'))return slab(d)+f.wheel(s)
  if(has('rain'))return has('side')?f.strip(d):f.switcher(v,has('inactive')?d:t)
  if(has('spawner'))return f.grille(d,true)+frame(v)+small(f.skull(v),70)
  if(has('pylon'))return f.control(d,rune(t,has('input')?'pull':has('output')?'repel':'bolt'))
  if(has('injector'))return has('ring')?ring(v,64,64,1.56):has('base')?slab(d):heart(c,ink,true)
  if(has('reactor'))return has('shield')?f.glass(t):has('stabilizer')?f.nozzle(d,b):port(c,has('chaos')?j:a)
  if(has('machine')){
   if(has('fan'))return f.rotor(d)
   if(has('frame'))return frame(v)
   return has('side')?f.strip(d,true):slab(d)+frame(v)
  }
  if(has('stabilizer'))return has('sphere')?round(t,64,64,1.29):f.nozzle(v,t)
  if(has('core'))return has('base')?port(s,v):slab(d)+heart(has('crafting')?o:v,t,has('energy'))
  if(has('generator'))return f.panel(v,rune(a,has('particle')?'rays':'fire'),index===2)
  if(has('potentiometer'))return slab(v)+small(f.dial(b),105)
  if(has('transfuser'))return f.control(o,rune(t,'chain'))
  throw Error(key)
 }
}

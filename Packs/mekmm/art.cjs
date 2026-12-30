module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 const {plate,gem,ring,rot,repeat,slab,place,frame,gear,fill,round,path}=f
 const {d,t,l,b,u,v,j,s,q,a,m,h,e}=f.c
 const operation={
  centrifuging:[t,f.rotor],crystallizing:[e,f.jewel],dissolving:[l,f.flask],lathing:[s,f.gear],
  liquifying:[u,f.drop],oxidizing:[a,f.fire],painting:[m,f.drop],pigment_extracting:[v,f.flask],
  planting:[l,f.heart],pressing:[b,f.ingot],pressurised_reacting:[j,f.bolt],recycling:[t,f.link],
  replicating:[v,f.box],rolling_mill:[s,f.coil],stamping:[h,f.ingot],washing:[u,f.flask]
 }
 const control=(m,icon,name)=>{
  const on=name.includes('active')||name.endsWith('2')
  if(name.includes('bottom'))return slab(d)+frame(m)
  if(name.includes('back'))return slab(d)+f.flange(m)
  if(name.includes('front'))return f.machine(m,icon)+repeat(3,i=>plate(on?l:d,23+i*30,100,22,8,2))
  if(name.includes('top'))return slab(m)+ring(d,64,64,1.5)+place(31,31,66,f.rotor(on?l:s))
  return f.vent(m)+plate(on?l:d,8,17,12,94)
 }
 return key=>{
  const [type,kind,part]=key.split('/'),name=key.split('/').pop(),has=t=>key.includes(t)
  const c=f.metal(key),on=name.endsWith('_on')
  if(type==='item'){
   if(has('connector'))return f.seal(d,has('energy')?f.bolt(b):has('fluid')?f.drop(u):
    has('heat')?f.fire(a):has('chemical')?f.flask(l):f.box(h))
   if(has('core'))return f.seal(c,f.bolt(e))
   if(has('enriched'))return f.ingot(c)+f.spark(q)
   if(has('scrap'))return has('box')?f.box(h):gear(s,64,69,1.1)+plate(h,13,79,73,22)
   if(has('reflector'))return rot(32,plate(s,13,28,102,72)+plate(e,17,33,94,61)+f.spark(q))
   if(has('matter'))return f.drop(v)+f.spark(m)
   return f.part(c,key)
  }
  if(kind==='storage')return has('raw')?f.pave(c,'flagstone'):slab(c)
  if(has('ore'))return f.ore(has('deepslate')?d:s,c)
  if(kind==='chemical_tank')return has('valve')?slab(d)+f.flange(c)+gear(c,64,64,.83):
   slab(d)+plate(l,23,has('max')?12:64,82,has('max')?104:52)
  if(kind==='factory'){
   const [tone,icon]=operation[part]
   return control(tone,icon===f.gear?gear(tone,64,64,1.26):icon(tone),name)
  }
  if(kind==='large_machine'){
   if(has('fan_'))return slab(d)+f.rotor(on?t:s)
   if(has('coil_'))return slab(d)+f.coil(on?a:s)
   if(has('meters_'))return slab(d)+repeat(3,i=>plate(on?l:s,17+i*34,28+i*11,22,88-i*11))
   if(has('light_')||has('laser_'))return slab(d)+ring(t,64,64,1.55)+round(on?l:d,64,64,.9)
   if(has('solar_heat_generator'))return f.solar(b)
   return slab(d)+frame(s)
  }
  if(kind==='planting_station'&&name==='example_plant')return path(l,3,'M64 128L9 28 55 63 75 9 70 78 118 43Z',4)
  const hue=has('fluid')?u:has('chemical')?l:has('stamper')?h:has('lathe')?s:has('rolling')?b:has('planting')?l:t
  const icon=has('lathe')?gear(s,64,64):has('rolling')?f.coil(b):has('replicator')?f.box(v):
   has('recycler')?f.link(l):has('presser')?f.ingot(s):f.rotor(hue)
  return control(hue,icon,name)
 }
}

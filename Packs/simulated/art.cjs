module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  const on=has('_powered')||has('_on'),lamp=on?j:d,folder=x=>key.includes('/'+x+'/')
  if(key.startsWith('item/')){
   if(has('diagram'))return f.paper(q)+small(f.wheel(u))
   if(has('assembly')||has('mechanism'))return f.gear(has('gyro')?b:s,64,64,1.16)+
    (has('incomplete')?ring(d):gem(t,64,64,1.45))
   if(has('glue'))return f.jar(a)
   if(has('launcher'))return small(f.gun(h,rune(q,'up')),105)+f.place(81,3,40,f.round(j,64,64,1))
   if(has('coupling'))return f.link(h)
   if(has('spring'))return rot(31,repeat(6,i=>plate(s,39,10+18*i,50,14)))
   if(has('staff'))return rot(35,plate(h,56,23,16,110)+ring(b,64,25,.57)+gem(t,64,25,.83))
  }
  if(folder('portable_engine'))return casing(c,b)+ring(s)
  if(folder('nameplate'))return slab(c)+frame(b)
  if(folder('handle'))return striped(c,d)
  if(folder('symmetric_sail')||has('flap'))return f.cushion(c,has('flap')?'tb':'lr')
  if(has('absorber'))return has('sides')?striped(d,lamp):port(has('base')?s:b,lamp)
  if(has('altitude')){
   if(has('dial'))return has('linear')?f.meter(q,7,64):f.dial(b)
   if(has('base'))return switcher(has('edge')?s:b,has('indicator')?j:d)
   return control(s,rune(t,'up'))
  }
  if(folder('analog_transmission'))return n==='gear'?f.wheel(b):port(has('inside')?h:s,lamp)
  if(has('auger'))return has('hole')?port(s):has('redstone')?switcher(b,lamp):
   slab(d)+repeat(3,i=>f.line(s,'M0 '+(44*i+36)+'l128 -32',16))
  if(has('extended'))return f.pipe(s)
  if(has('castor'))return has('top')?slab(s):f.wheel(d)
  if(has('receiver'))return control(s,rune(j,'rays'))
  if(has('winch'))return has('coil')?f.strip(h):port(has('_2')?b:h,s)
  if(has('differential'))return has('interior')?f.wheel(s):port(h,lamp)
  if(has('dock'))return port(has('_2')?s:b,lamp)
  if(has('nozzle'))return nozzle(o,t)
  if(has('gearbox'))return casing(h,s)+ring(s)
  if(has('rope'))return f.strip(h,true)
  if(has('wheel'))return f.wheel(has('plunger')?j:has('mecanum')?b:has('steering')?h:s)
  if(has('paddle')||has('shaft'))return striped(h,s)
  if(has('assembler'))return control(b,rune(e,'gear'))
  if(has('bearing'))return port(s,b)
  if(has('spring')){
   const loops=has('large')?3:has('small')?7:5,metal=has('torsion')?o:s
   if(has('end'))return nozzle(metal,d,loops)
   const pitch=128/loops
   return fill(d,has('inside')?1:2)+repeat(loops,i=>f.line(metal,'M0 '+(pitch*(i+.8))+'l128 '+(-pitch*.6),pitch*.4))
  }
  if(has('gimbal'))return control(b,rune(t,'aim'))
  if(has('panel'))return control(d,rune(j,'field'))
  if(has('laser'))return switcher(has('pointer')?b:s,on?j:has('off')?d:o)
  if(has('typewriter'))return casing(h,b)+repeat(3,i=>f.meter(i===0?lamp:q,6,36+i*23))
  if(has('glue')||has('strand'))return has('strand')?plate(a,54,0,20,128):f.glass(a)
  if(has('navigation'))return casing(h,b)+small(f.dial(q,has('item')?40:-40))
  if(has('optical'))return has('bottom')?slab(s):control(s,rune(lamp,'eye'))
  if(folder('redstone_accumulator'))return has('diode')?switcher(d,lamp):slab(d)+small(f.battery(j,on?4:0))
  if(folder('redstone_inductor'))return has('spool')?f.strip(o):has('bit')?slab(j):port(o,has('discharging')?a:lamp)
  if(has('magnet'))return control(d,rune(lamp,'pull'))
  if(has('throttle'))return striped(has('_0')?h:s,b)
  if(has('fan'))return f.rotor(s)
  if(has('velocity'))return f.dial(o,25)
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 const {plate,gem,ring,rot,repeat,slab,place,frame,gear,fill,round,path}=f
 const {d,t,l,b,u,v,j,s,q,a,m,h,e}=f.c
 return key=>{
  const [type,kind,part]=key.split('/'),name=key.split('/').pop(),has=t=>key.includes(t)
  const c=f.metal(key),on=has('active')
  if(type==='item'){
   if(name==='composted_manure_bucket')return f.bucket(s,d)+
    path(l,3,'M61 64L26 39 26 18 54 27 68 48 78 26 100 15 97 42 74 55 69 72Z',3)
   if(has('bucket'))return f.bucket(s,has('water')?e:has('manure')?h:has('blazing')?a:has('honey')?b:
    has('acid')?l:has('chloride')?q:has('hydroxide')?u:v)
   if(has('nano')||has('nyano')){
    const tone=has('quantum_overlay')?e:has('overlay')?v:d
    if(name==='nano_gravichestplate_overlay')return ring(v,64,59,.72)+gem(t,64,59,.8)
    if(name==='nyano_helmet_overlay')return plate(v,40,55,49,8)+gem(v,30,33,.51)+gem(v,97,33,.51)
    if(name==='nyano_quantum_helmet_quantum_overlay')return gem(e,30,28,.58)+gem(e,97,28,.58)
    if(/^n(y?)ano_quantum_[a-z]+_overlay$/.test(name)){
     if(has('boots'))return plate(e,58,40,35,23)+gem(v,76,52,.52)
     if(has('leggings'))return plate(e,26,17,76,14)+gem(v,64,23,.84)
     if(has('chestplate'))return path(e,3,'M30 32L64 57 98 32 89 56 64 77 39 56Z',3)+gem(v,64,57,.68)
     if(has('saber'))return rot(39,plate(e,55,12,18,60)+plate(v,60,16,8,52))
     if(has('helmet'))return path(e,3,'M25 59L85 42 105 55 93 64 40 72Z',2)+
      (has('nyano')?gem(v,64,36,.56):'')
    }
    if(has('overlay'))return has('saber')?rot(39,plate(tone,60,12,8,60)):
     has('helmet')?plate(tone,40,55,49,8):has('boots')?gem(tone,69,54,1):has('leggings')?
      gem(tone,64,21,.88):gem(tone,64,59,1.29)
    if(has('saber'))return f.tool(c,'sword')
    if(has('helmet'))return f.helm(d)+(has('nyano')?path(v,3,'M15 41L18 4 44 25 82 25 110 4 113 41Z',3):'')
    if(has('leggings'))return f.legs(d)
    if(has('boots'))return f.boot(d)
    return f.chest(d)+(has('gravi')?ring(c):'')
   }
   if(has('solar')||has('photovoltaic'))return place(12,12,104,f.solar(c))
   if(has('dust')||has('plate'))return f.part(c,key)
   if(name==='ultimate_laser_drill')return rot(41,plate(d,46,53,36,69)+plate(v,38,38,52,41,9)+
    plate(s,44,23,40,23)+plate(e,57,4,14,27)+gem(t,64,58,.77)+f.spark(q,64,14,.36))
   if(has('drill'))return has('overlay')?f.spark(t,86,28,.7):rot(41,plate(d,47,62,34,59)+
    path(s,3,'M64 6L92 68H36Z',5)+repeat(3,i=>plate(t,54-i*6,25+i*14,20+12*i,6)))
   if(has('chainsaw'))return rot(45,plate(s,43,7,42,85,15)+repeat(7,i=>plate(d,39,18+i*10,50,6))+
    plate(has('steam')?b:t,32,75,64,39,7))
   if(has('blade'))return f.wheel(d)
   if(has('module'))return f.seal(s,has('looting')?f.box(b):f.spark(q))
   if(has('tin_can')||has('canned'))return plate(s,25,9,78,110,12)+plate(has('food')?j:s,25,35,78,56)
   if(has('mulch'))return f.dust(h)
   if(has('honey'))return f.jewel(b)
   if(has('combine'))return f.gear(c,64,64,1.25)+plate(b,10,76,108,26)
   if(has('feeder'))return f.seal(s,f.heart(j))
   if(has('card'))return f.filter(s,f.gear(t,64,64))
   if(has('calibrator'))return f.tool(t,'wrench')
   if(has('top_load'))return f.coil(c)
   if(has('tesla'))return f.seal(has('interdimensional')?v:on?e:s,has('generator')?f.rotor(t):f.bolt(b))
   throw Error(key)
  }
  if(kind==='machines'){
   if(has('arrow'))return f.arrow(b,64,64,2,{down:90,left:180,right:0,up:-90}[name.split('_').pop()])
   if(has('solar_panel'))return has('top')?f.solar(c):plate(c,0,8,128,23)
   const accent=on?t:d
   const icon=has('tesla')?f.bolt(on?e:b):has('furnace')||has('smelter')?f.fire(on?a:d):
    has('brewery')?f.flask(v):has('canning')?f.jar(h):has('composter')?f.dust(h):has('farmer')?f.tool(l,'hoe'):
    has('honey')?f.drop(b):has('boiler')?f.drop(u):has('chainer')?f.link(s):has('bending')?f.ingot(s):
    has('transformer')?f.coil(b):has('waste')?f.box(s):f.rotor(s)
   if(has('side'))return repeat(4,i=>plate(accent,16,24+20*i,96,11))+plate(s,17,19,12,93)
   if(has('top'))return ring(accent,64,64,1.5)+place(33,33,62,icon)
   return plate(d,14,15,100,98,9)+place(25,20,78,icon)+plate(on?l:s,40,96,48,10)
  }
  if(has('winding'))return slab(d)+(has('end')?ring(c,64,64,1.54)+ring(c):f.coil(c))
  if(has('bricks'))return f.pave(c,'running_bond')+frame(d)
  if(has('crate'))return f.vent(c)+frame(d)
  if(has('beacon'))return f.machine(s,f.spark(e))
  if(has('generator'))return f.machine(s,f.rotor(t))
  if(has('relay'))return f.machine(d,f.link(s))
  return slab(c)+frame(s)
 }
}

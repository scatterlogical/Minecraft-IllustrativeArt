module.exports=kit=>{
 const f=require('../../Workshop/industry.cjs')(kit)
 const {d,s,b,q,a,e,u,l,h,t,v,k,j,m}=f.c
 const {plate,rot,gem,ring,repeat,small,rune,slab,frame,place,fill,round}=f
 const color=f.palette({dark:'494459',dark_steel:'504861',end_steel:'dbd497',pulsating:'58b59b',conductive:'c4795c',
  energetic:'ef973b',energized:'e88c33',vibrant:'b5da43',soularium:'856754',soul:'579998',enhanced:'75618b',
  void:'513273',ensouled:'4bb29c',soulless:'675879',prescient:'4bc0cf',enticing:'9d72e2',ender:'378674',
  advanced:'e7a637',creative:'a170dc',basic:'97a5ad',combustive:'bc6440',weather:'8ed4ee',infinity:'575161'})
 const upgrades={direct:'arrow',elytra:'wing',empowered:'bolt',fork:'cross',glider:'wind',gogglesofrevealing:'eye',
  inv:'earth',jump:'up',nightvision:'eye',padding:'shield',penetration:'blade',solar:'spark',sounddetector:'music',
  speedboost:'rays',spoon:'item',step:'boot',swim:'wave',chest:'chest',feet:'boot',legs:'field',tnt:'fire',
  top:'star',travel:'portal',extraction:'pull',blank:'',anvil:'gear'}
 const gates={and:'pull',counting:'field',nand:'no',nor:'repel',not:'back',or:'twin',sensor:'eye',timer:'time',
  toggle:'down',xnor:'link',xor:'cross',base:'gem'}
 const gauges=require('./gauges.json')
 const gauge=require('../../Workshop/gauges.cjs')
 const cycles=require('./cycles.json')
 const animated=require('../../Workshop/pulses.cjs')(f)
 return key=>{
  if(Object.hasOwn(cycles,key))return animated(key,cycles[key])
  if(Object.hasOwn(gauges,key))return gauge(key,gauges[key])
  const name=key.split('/').pop(),has=x=>name.includes(x),c=color(name),n=Number(name.at(-1))||0
  if(has('soul_chain'))return repeat(3,i=>ring(t,64,26+i*38,.59))+plate(s,59,26,10,76)
  if(has('upgrade')){
   const id=Object.keys(upgrades).find(has),rank=n||(has('_5_')?5:has('pocket')?3:has('mini')?2:has('micro')?1:0)
   const icon=upgrades[id]
   return f.seal(has('dark')?d:s,icon?rune(has('night')?l:has('feet')?t:has('empowered')?a:b,icon):'')+
    f.meter(q,rank)
  }
  if(has('filter')){
   if(has('redstone'))return f.filter(j,rune(q,gates[name.split('_')[1]]||'gem'))
   const kind={chemical:'flask',soul:'mist',fluid:'water',item:'earth',entity:'life',power:'bolt',mod:'gear',
    existing:'yes',enchantment:'book'}
   return f.filter(has('big')?b:has('advanced')?t:has('limited')?j:s,rune(t,kind[Object.keys(kind).find(has)]||'field'))
  }
  if(has('bow'))return f.bow(c,has('standby')?0:n+1)
  if(has('grinding_ball'))return round(c,64,64,1.22)
  if(has('powder')||has('grains'))return f.dust(has('confusing')?m:has('withering')?k:c)
  if(has('capacitor'))return f.battery(has('octadic')?t:has('double')?b:s,has('octadic')?4:has('double')?3:n||1)
  if(has('charger'))return f.chip(has('simple')?h:has('basic')?s:has('vibrant')?l:b,f.bolt(q))
  if(has('token'))return f.medallion(b,rune(t,has('animal')?'paw':has('monster')?'death':'life'))
  if(has('facade'))return small((has('transparent')?f.glass(e):slab(h))+frame(has('hardened')?d:s),96)
  if(has('binder'))return has('composite')?f.part(q,'raw'):f.dust(q)
  if(has('probe'))return f.wand(s,has('copy')?f.paper(q):f.eye(t))
  if(has('vial'))return f.flask(has('filled')?c:s)+gem(c,64,69,.79)
  if(has('photovoltaic'))return small(has('plate')?f.solar(u):f.strip(u),96)
  if(has('_rod')||has('rod_of'))return f.part(has('experience')?l:has('return')?v:d,'rod')
  if(has('glider'))return has('wing')?f.leaf(s,37,113,30,2.43):f.wings(s,'')
  if(has('plant'))return f.leaf(c,37,113,30,2.43)
  if(has('crook'))return f.hook(c)
  if(has('hand'))return f.paw(c)
  if(has('shears'))return ring(d,35,93,.62)+ring(d,93,93,.62)+f.line(s,'M36 81L94 13M92 81L34 13')
  if(has('treetap'))return f.wrench(c)
  if(has('electromagnet'))return f.line(j,'M31 21V81Q64 133 97 81V21',22)
  if(has('staff'))return f.wand(d,has('levity')?f.wind(e):f.ring(t))
  if(has('pouch'))return f.bag(k)
  if(has('nutritious'))return f.part(h,'rod')
  if(has('selector'))return f.aim(t)
  if(has('printout'))return f.paper(q)+small(f.aim(t))
  if(has('wrench'))return f.wrench(b)
  if(has('seed'))return small(f.sprig(v),106)
  if(has('spawner'))return f.seal(d,f.skull(j))
  if(has('glowstone'))return f.part(b,'raw')
  if(has('power_conduit'))return rot(43,plate(j,53,4,22,120)+plate(d,45,9,38,21)+plate(d,45,98,38,21))
  if(has('parts'))return f.gear(k,64,64,1.31)
  if(has('keys'))return rot(35,plate(b,56,18,16,105)+ring(s,64,27,.69)+plate(b,58,102,32,15))
  if(has('silicon'))return f.part(s,'plate')
  if(has('resonator')||has('electrode'))return f.coil(has('ender')?t:l)
  if(has('controller')||has('contractor'))return f.chip(s,has('skeletal')?f.skull(q):f.bolt(j))
  if(has('igniter'))return f.fire(t)
  if(has('enderios')||has('soiredne'))return f.jar(has('enderios')?t:v)
  if(has('tab_icon'))return f.gear(t,64,64,1.33)
  return f.draw(key,c,c)||f.component(c,name)
 }
}

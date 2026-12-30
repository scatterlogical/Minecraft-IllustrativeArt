module.exports=kit=>{
 const f=require('../../Workshop/industry.cjs')(kit)
 const {d,s,b,q,a,e,u,l,h,t,v,k,j,m}=f.c
 const {plate,rot,gem,ring,repeat,small,rune,slab,frame,place,fill,round}=f
 const color=f.palette({dark:'494459',dark_steel:'504861',end_steel:'dbd497',pulsating:'58b59b',conductive:'c4795c',
  energetic:'ef973b',energized:'e88c33',vibrant:'b5da43',soularium:'856754',soul:'579998',enhanced:'75618b',
  void:'513273',ensouled:'4bb29c',soulless:'675879',prescient:'4bc0cf',enticing:'9d72e2',ender:'378674',
  advanced:'e7a637',creative:'a170dc',basic:'97a5ad',combustive:'bc6440',weather:'8ed4ee',infinity:'575161'})
 const machines={alloy:'fire',crafter:'gear',drain:'water',impulse:'down',niard:'up',painting:'bloom',powered:'death',
  sag:'spike',slice:'blade',soul_binder:'link',soul_engine:'mist',
  stirling:'fire',vat:'flask',wired:'bolt',wireless:'rays'}
 const upgrades={direct:'arrow',elytra:'wing',empowered:'bolt',fork:'cross',glider:'wind',gogglesofrevealing:'eye',
  inv:'earth',jump:'up',nightvision:'eye',padding:'shield',penetration:'blade',solar:'spark',sounddetector:'music',
  speedboost:'rays',spoon:'item',step:'boot',swim:'wave',chest:'chest',feet:'boot',legs:'field',tnt:'fire',
  top:'star',travel:'portal',extraction:'pull',blank:'',anvil:'gear'}
 const gates={and:'pull',counting:'field',nand:'no',nor:'repel',not:'back',or:'twin',sensor:'eye',timer:'time',
  toggle:'down',xnor:'link',xor:'cross',base:'gem'}
 const conduit={chemical:l,energy:j,heat:a,fluid:u,me:v,rs:e,redstone:j}
 const gauges=require('./gauges.json')
 const gauge=require('../../Workshop/gauges.cjs')
 const cycles=require('./cycles.json')
 const animated=require('../../Workshop/pulses.cjs')(f)
 return key=>{
  if(Object.hasOwn(cycles,key))return animated(key,cycles[key])
  if(Object.hasOwn(gauges,key))return gauge(key,gauges[key])
  const name=key.split('/').pop(),has=x=>name.includes(x),c=color(name),n=Number(name.at(-1))||0
  if(has('soul_chain'))return repeat(3,i=>ring(t,64,26+i*38,.59))+plate(s,59,26,10,76)
  if(key.startsWith('block/')){
   if(key.includes('/conduit/')){
    const shade=conduit[Object.keys(conduit).find(has)]
    return f.pipe(has('active')?a:shade,has('redstone')?q:
     has('ender')?t:has('dense')||has('enhanced')?b:has('pressurized')?s:d)
   }
   if(key.includes('overlay/'))return has('selected')?frame(b):small(rune(has('push')?a:t,
    has('disabled')?'no':has('push_pull')?'twin':has('pull')?'back':'arrow'))
   if(has('capacitor_bank')&&!has('bar')){
    const base=slab(c)+plate(d,9,9,110,110,10)
    if(has('empty'))return base
    if(has('horizontal')||has('vertical'))return rot(has('vertical')?90:0,f.strip(c))
    return base+f.battery(c,has('basic')?1:has('advanced')?2:has('vibrant')?3:4)
   }
   if(has('clear_glass')||has('fused_quartz'))return f.glass(has('clear')?e:q)+frame(c)
   if(has('front')){
    const id=Object.keys(machines).find(x=>name.startsWith(x)),on=has('active')
    return f.panel(has('stirling')?h:c,rune(on?l:has('niard')?e:b,machines[id]),on)
   }
   if(has('bars'))return f.grille(c,true)+plate(c,0,56,128,15)
   if(has('door'))return f.draw(key,c,c)
   if(has('ladder'))return f.ladder(c)
   if(has('pressure_plate'))return f.strip(c)
   if(has('fluid_tank'))return f.tank(has('pressurized')?d:s)
   if(has('frame'))return has('inner')?f.small(frame(d),96):frame(s)
   if(has('chassis'))return frame(c)+f.four(plate(c,17,18,94,13))
   if(has('block'))return slab(c)
   if(has('item_conduit'))return small(f.arrowAt(name.endsWith('out')?a:t,name.endsWith('out')?0:180),
    has('in_out')?83:121)
   if(has('conduit'))return has('box')?slab(d):f.port(s)
   if(name.endsWith('back'))return f.port(c)
   if(has('bottom'))return slab(d)+frame(c)
   if(has('top'))return slab(has('vat')?h:has('crafter')?b:c)+f.inset(d)
   if(has('side'))return f.vent(has('farming')?l:has('crafter')?b:c)
   if(has('brick'))return f.pave(j,'running_bond')
   if(has('dish'))return ring(s,64,64,1.59)+round(n===1?d:v,64,64,.81)
   if(has('button'))return plate(b,18,18,92,92,12)
   if(has('insulation'))return f.cushion(d)
   if(has('enderface'))return f.eye(v)
   if(has('power'))return f.machine(v,f.bolt(b))
   if(has('enchanter'))return f.boards(h)+f.book(v)
   if(has('anchor'))return slab(d)+rune(t,'portal')
   throw Error(key)
  }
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

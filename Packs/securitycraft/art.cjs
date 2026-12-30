module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const lock=(metal,light)=>ring(metal,64,43,1)+plate(metal,19,48,90,70,11)+gem(light,64,76,1.17)+plate(d,59,80,10,24)
 const pad=light=>plate(s,17,5,94,118,9)+plate(d,24,11,80,105,8,true)+plate(light,31,19,66,18)+
  repeat(9,i=>plate(q,32+i%3*23,44+Math.floor(i/3)*23,18,18))
 const card=(c,count)=>plate(c,4,22,120,84,10)+plate(d,7,36,114,19)+plate(b,17,67,23,19)+
  repeat(count,i=>plate(q,49+i*13,67,8,25))
 const wood=f.palette(f.timber)
 const bomb=light=>slab(d)+frame(s)+spin(6,plate(b,59,9,10,21))+gem(light,64,64,1.7)
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const active=/(?:_active|_activated|_on|_powered)(?:_|$)/.test(n),light=active?l:j
  const c=f.hueFor(n,e),top=has('top'),side=has('side'),bottom=has('bottom')
  if(item){
   if(has('sea_'))return f.draw('item/oak_boat',wood(n),s)+place(52,9,60,lock(s,j))
   if(has('module')){
    const glyphs={blacklist:'no',whitelist:'yes',disguise:'eye',harming:'death',smart:'gear',storage:'chest'}
    return f.chip(has('harming')||has('black')?j:has('white')?l:t,
     has('background')?'':rune(q,glyphs[f.match(glyphs,n)]))
   }
   if(has('briefcase'))return ring(h,64,35,.6)+plate(h,6,31,116,83,10)+plate(d,7,51,114,17)+gem(b,64,61,.79)
   if(has('bucket'))return f.bucket(s,has('water')?u:a)
   if(has('monitor')||has('remote')||has('sonic')){
    const ink=has('not_linked')?j:has('linked')?l:s
    const glyph=has('sonic')?'music':has('camera')?'eye':has('mine')?'death':'aim'
    return plate(d,7,14,114,100,12)+plate(ink,13,20,102,75)+place(30,23,68,rune(q,glyph))+f.meter(ink,3)
   }
   if(has('codebreaker'))return f.chip(d,has('failure')?rune(j,'no'):has('success')?rune(l,'yes'):lock(s,b))
   if(has('lens'))return ring(s,64,64,1.5)+round(has('colored')?q:t,64,64,.86)+gem(q,49,48,.71)
   if(has('quartz'))return f.jewel(q)
   if(has('door'))return plate(s,29,5,70,118)+plate(d,36,15,56,99)+
    place(40,26,48,has('scanner')?f.eye(t):has('keypad')?pad(l):lock(s,j))
   if(has('mask'))return f.eye(d)
   if(has('holder'))return (has('full')?small(rot(12,card(b,3)),105):'')+plate(h,7,52,114,59,8)+gem(b,64,80,.6)
   if(has('keycard'))return card([d,s,t,l,b,v][index],index)
   if(has('keypad'))return pad(l)
   if(has('tune'))return plate(d,26,6,76,116)+plate(t,33,13,62,56)+place(38,16,51,rune(q,'music'))+gem(s,64,93,1)
   if(has('rift'))return f.medallion(v,rune(t,'portal'))
   if(has('manual'))return f.book(t)+small(lock(s,l),51)
   if(has('secret'))return f.draw(has('hanging')?'item/hanging_sign':'item/oak_sign',wood(n,h),s)+small(f.eye(d),46)
   if(has('sentry'))return f.dial(d,39)+small(f.eye(j),60)
   if(has('taser'))return small(f.gun(s,f.bolt(active?a:d)),106)
   if(has('cutters'))return f.tool(j,'sickle',s)
   if(has('universal')||has('admin')){
    const types={modifier:'gear',reinforcer:'shield',remover:'no',key:'link',owner:'life',admin:'star'}
    return f.wand([s,o,t,b][index],rune(has('admin')?b:j,types[f.match(types,n)]))
   }
   throw Error(key)
  }
  if(n==='reinforced_glass')return f.clearGlass(e)+frame(s)+
   f.four(path(s,3,'M9 9H43L11 41Z',2)+f.pin(16,16,.82))
  if(has('glass')){
   const pane=has('pane'),tint=has('tinted')?d:c
   return f.glass(tint)+(pane?plate(tint,0,0,128,14)+plate(tint,0,114,128,14):frame(tint)+f.four(f.pin(9,9,.75)))
  }
  if(has('alarm'))return top?f.switcher(d,active?j:s):f.strip(active?j:s,true)
  if(has('detector'))return f.panel(s,rune(b,'earth'),active)
  if(has('manager'))return f.control(t,rune(q,'portal'))
  if(has('pocket'))return f.glass(v)+frame(top?b:bottom?d:s)
  if(has('fence')||has('bars'))return f.grille(s,true)+plate(has('electrified')?b:has('gate')?h:d,0,57,128,14)
  if(has('projector'))return port(has('ceiling')?d:s,e)
  if(has('inventory')){
   const glyph=has('left')?'back':has('right')?'arrow':top?'up':bottom?'down':'chest'
   return f.control(has('horizontal')?d:s,rune(t,glyph))
  }
  if(has('keycard'))return f.control(has('reader')?s:d,has('reader')?card(light,3):lock(s,light))
  if(has('key_panel'))return f.control(d,pad(light))
  if(has('barrel'))return (side?f.boards(h):bottom?slab(h):has('frog')?f.boards(l):f.strip(h,true))+
   (bottom?'':small(has('open')?ring(d):lock(s,b),85))
  if(has('window'))return f.glass(has('smoker')?h:has('blast')?d:s)+frame(d)
  if(has('furnace'))return bottom?slab(s):side?f.strip(s):port(d,active?a:s)
  if(has('door')){
   const base=has('upper')?f.glass(e)+frame(s):slab(s)
   return base+small(has('scanner')?f.eye(t):has('keypad')?pad(j):lock(s,d),has('trap')?78:57)
  }
  if(has('keypad'))return slab(d)+pad(light)
  if(has('laser'))return port(d,j)
  if(has('motion'))return f.switcher(s,has('_on')?q:d)
  if(has('panic'))return f.switcher(s,active?j:o)+small(rune(q,'spark'),43)
  if(has('radar'))return side?f.strip(s):f.control(d,rune(l,'aim'))
  if(has('protecto'))return f.control(d,rune(light,'shield'))
  if(has('retinal'))return has('frame')?frame(s):f.control(d,f.eye(l))
  if(has('rift'))return side?f.strip(has('pillar')?v:s,true):bottom?slab(d):port(v,top?t:light)
  if(has('interface'))return has('dish')?ring(s):f.switcher(side?d:s,active?j:d)
  if(has('trading'))return f.panel(s,has('open')?rune(q,'chest'):lock(s,light),active)
  if(has('camera'))return port(s,has('viewing')?l:d)
  if(has('sonic'))return f.control(d,rune(t,'music'))
  if(has('trophy'))return f.control(b,rune(q,'star'))
  if(has('logger'))return f.control(s,rune(e,'life'))
  if(has('rail'))return rot(has('turned')?90:0,repeat(2,i=>plate(s,7+i*98,0,16,128))+small(bomb(j),75))
  if(has('mine')||has('betty'))return bomb(has('cut')||has('defused')?s:has('betty')?a:j)
  if(has('trap')||has('claymore')||n==='ims')return f.control(d,rune(j,has('trap')?'spike':has('clay')?'aim':'bolt'))
  throw Error(key)
 }
}

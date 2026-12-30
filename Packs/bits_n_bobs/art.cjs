module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(has('cookie'))return f.round(h,64,64,1.13)+f.spin(5,gem(d,64,37,.48))+gem(d,64,64,.63)
  if(has('chair'))return f.cushion(c)
  if(has('gauge'))return slab(c)+small(f.dial(b,37),107)
  if(has('window'))return f.glass(e)+(has('single')?frame(c):repeat(2,i=>plate(c,i*114,0,14,128)))
  if(has('glass'))return f.glass(e)+repeat(2,i=>plate(c,0,i*111,128,17))
  if(has('pipes'))return f.pipe(c)
  if(has('pump'))return port(c,b)+small(f.rotor(s))
  if(has('smart_pipe'))return f.pipe(c,b)+small(rune(q,has('_1_')?'arrow':'back'))
  if(has('engine'))return striped(c,b)+ring(d)
  if(has('valve'))return has('fluid')?port(c,b):slab(c)+ring(d)+rot(has('open')?0:90,plate(b,12,53,104,22))
  if(has('headlight')||has('lamp')||has('lightbulb')){
   const socket=has('lightbulb')?s:has('lamp')?b:c
   return switcher(socket,has('_on')?q:has('_off')||!has('headlight')?d:e)+(has('_on')?f.spark(a,64,64,.87):'')
  }
  if(has('nixie'))return has('board')?f.strip(h):f.tank(o)
  if(has('tiles')){
   const stone=f.palette({...f.rock,asurine:'527596',crimsite:'9d535c',dripstone:'9f7c68',limestone:'c4bba5',
    ochrum:'d0a044',scorchia:'644647',scoria:'544948',veridium:'53887e'})(n)
   return rot(has('flipped')?90:0,f.pave(stone,'running_bond'))
  }
  if(has('gearbox')||has('bearing'))return port(c,has('bearing')?b:d)
  if(has('casing'))return casing(h,c)
  if(has('grating')||has('truss')){
   const truss=f.line(s,'M5 5L123 123M5 123L123 5',11)
   return (has('truss')?truss:f.grille(s)+f.grille(s,true))+frame(d)+
    (has('cutout')?ring(has('pipe')?o:has('shaft')?h:s,64,64,1.32):'')
  }
  if(has('cog')||has('gear')){
   const metal=has('stone')?s:has('dark')?d:has('chain')?o:has('gigantic')?b:c
   return (has('encased')?slab(c):'')+small(f.wheel(metal),has('large')||has('gigantic')?128:96)
  }
  if(has('block')||has('plate'))return has('top')?slab(c)+frame(d):slab(c)
  if(has('planks'))return f.boards(h)
  if(has('rope')||has('coil'))return f.strip(has('rope')?h:o,true)
  if(has('pulley'))return port(has('magnet')?j:has('_z')?h:s,b)
  if(has('chain'))return repeat(2,i=>f.place(32,64*i,64,f.link(has('belt')?h:s)))+
   (has('carriage')?frame(has('drive')?b:s):'')
  if(has('lever'))return striped(h,b)
  if(has('girder')||has('bracket')||has('cable'))return striped(has('cable')?d:c,
   has('strut')?s:has('attachment')?b:has('pole')?h:d)
  throw Error(key)
 }
}

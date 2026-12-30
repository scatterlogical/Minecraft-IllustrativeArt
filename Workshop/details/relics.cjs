module.exports=(kit,ns,key,m,i,count)=>{
 const f=require('../arcana.cjs')(kit)
 const {at,plate,rot,path,repeat,round,ring,gem,spark,place,rune,small,line,alpha}=f
 const {b,d,j,e,q,l,h,v,t}=f.c
 const hue=m.map(v=>v.slice(1))
 const has=name=>key.includes(name)
 const phase=2*Math.PI*i/count
 const pulse=(1-Math.cos(phase))*.5
 const trim=has('flawless')?b:h
 const glint=spark(q,60+23*Math.cos(phase),51+15*Math.sin(phase),.22+pulse*.45)
 function shape(){
  if(ns==='ars_additions'){
   const symbol=has('fire')?'fire':has('snow')?'frost':has('night')?'eye':has('sonic')?'wave':
    has('water')?'water':has('void')?'portal':'shield'
   return f.pendant(hue,rune(q,symbol))
  }
  if(has('chef'))return round(q,33,42,.53)+round(q,94,40,.54)+round(q,64,34,.76)+
   path(q,4,'M17 46L32 47 47 40 77 37 91 47 110 44 98 105 31 109Z',4)+
   path(q,2,'M23 56L45 90 37 49 58 91 88 80 104 58 96 102 32 107Z')+plate(trim,28,86,73,22)
  if(has('staff'))return f.wand(v,rune(l,'bloom'))
  if(has('clot'))return f.medallion(has('enabled')?t:d,rune(b,'time'))
  if(has('walker')||has('boot')||has('skate')){
   const boot=place(9,2,106,f.boot(has('glass')?e:hue))+plate(trim,42,31,58,13)
   if(has('roller'))return boot+repeat(3,j=>ring(d,27+34*j,102,.34)+gem(b,27+34*j,102,.31))
   if(has('spring'))return boot+line(b,'M32 90L101 98 31 105 99 113',6)
   return boot+place(14,54,42,rune(has('glass')?q:e,has('glass')?'gem':'water'))
  }
  if(has('mantle')){
   const sign=has('leafy')?'plant':has('ghostly')?'death':has('glitch')?'bolt':has('new_moon')?'portal':'star'
   return f.mantle(hue,'hood')+plate(trim,31,86,66,13)+place(49,66,39,rune(b,sign))
  }
  if(has('belt'))return rot(-18,plate(h,7,40,114,49,9)+repeat(5,i=>plate(trim,12+i*22,42,14,42,3))+
   ring(b,64,65,.8)+place(45,46,38,rune(q,has('kinetic')?'gear':'aim')))
  if(has('necklace'))return f.pendant(hue,rune(q,has('jellyfish')?'wave':'gem'))+
   (has('jellyfish')?repeat(4,j=>line(t,'M'+(40+16*j)+' 92q8 9 -4 20',4)):'')
  if(has('mask'))return path(hue,3,'M18 16L40 33H89L113 14 121 58 101 103 27 103 5 55Z',5)+
   plate(j,37,65,54,44,7)+repeat(2,i=>plate(d,23+i*60,45,21,15)+plate(d,47+24*i,77,10,17))
  if(has('flute'))return rot(45,plate(h,49,8,30,112,10)+repeat(5,i=>gem(d,64,33+14*i,.25))+
   plate(has('full')?t:b,46,11,37,14))
  if(has('ring'))return ring(b,64,76,1.19)+repeat(7,i=>rot(i*360/7,gem([v,j,t,b,e,l,h][i],64,31,.53),64,76))
  if(has('shield'))return rune(hue,'shield')+place(33,24,63,rune(b,'blade'))
  if(has('sphere'))return round(j,64,64,1.34)+small(rune(q,'heart'),45+Number(key.match(/_(\d)/)[1])*15)
  return f.medallion(l,rune(b,'rays'))
 }
 return small(shape(),111)+glint+(has('flawless')?spark(b,100,28,.9):'')
}

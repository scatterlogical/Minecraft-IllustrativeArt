module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const components={diagnostic:'aim',api:'link',data:'chest',io:'twin',node:'gem',registry:'book',virus:'death',
  worm:'no',logistics:'gear',chunkloader:'earth',muffler:'music',programming:'field',module:'heal'}
 const ammo={ap:s,explosive:j,freezing:e,incendiary:a,weighted:d}
 const neighbours=require('../../Workshop/neighbours.cjs')
 return (key,rule)=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=has('reinforced')?d:has('compressed')?s:has('pneumatic')?t:f.hueFor(n,h)
  if(item){
   if(has('memory_stick_layer'))return rot(31,plate(q,42,index===1?56:91,44,9))
   if(has('eyepiece'))return gem(t,82,63,.78)
   if(has('overlay')){
    if(has('helmet'))return f.neutral(path(q,4,'M29 64L81 53 96 61 78 64 81 60 43 72Z'))
    if(has('boots'))return place(3,26,77,plate(q,49,20,53,9))+place(49,37,77,plate(q,49,20,53,9))
    if(has('chestplate'))return index===2?gem(q,64,90,.52):plate(q,36,63,16,10)
    if(has('leggings'))return repeat(2,i=>plate(q,21+i*60,80,26,11))
   }
   if(has('canister'))return has('array')?repeat(3,i=>plate(c,13+35*i,17,32,95,9)+gem(t,29+35*i,43,.67)):
    plate(c,32,17,64,99,14)+plate(s,43,5,42,20)+small(f.dial(b),56)
   if(has('bandage'))return rot(28,plate(q,37,7,54,114)+small(rune(j,'heal'),47))
   if(has('chips'))return (has('cod')?f.fish(s):'')+repeat(4,i=>rot(i*11-18,plate(b,31+15*i,24,13,63)))+
    plate(j,25,65,78,48)
   if(has('filter'))return f.filter(s,rune(t,has('tag')?'gem':'field'))
   if(has('drill'))return has('unassembled')?f.part(d,'shard'):
    rot(37,path(has('compressed')?e:c,3,'M24 90L64 2 103 90Z',5)+plate(d,21,88,86,25)+
     repeat(3,i=>rot(-15,plate(s,51-i*9,32+i*19,26+18*i,8))))
   if(has('glycerol'))return f.drop(q)
   if(has('ammo'))return rot(35,plate(b,39,41,50,73)+path(ammo[f.match(ammo,n)],3,'M39 41L64 6 89 41Z',5)+
    plate(h,33,98,62,16))
   if(has('ingot'))return f.ingot(s)
   if(has('manual'))return f.book(t)
   if(has('memory'))return rot(31,plate(s,39,8,50,48)+plate(d,32,42,64,74)+gem(t,64,78,.83))
   if(has('missiles'))return repeat(3,i=>place(i*30,20,68,rune(j,'up')))
   if(has('tempura'))return f.fish(has('raw')?m:o)
   if(has('kit'))return f.box(has('smart')?t:s)+small(f.gear(b,64,64),60)
   if(has('solar'))return small(f.solar(has('wafer')?s:u),104)
   if(has('sourdough'))return plate(has('bread')?o:q,9,34,110,69,25)+repeat(3,i=>plate(b,27+i*27,34,11,34))
   if(has('spawner'))return f.medallion(has('shell')?s:index?t:v,rune(q,'death'))
   if(has('valve'))return f.wheel(d)
   if(has('flour'))return f.dust(q)
   if(f.match(components,n))return f.chip(t,rune(q,components[f.match(components,n)]))
   return f.draw(key,c,d)||f.component(c,n)
  }
  if(has('aphorism'))return has('border')?frame(b):slab(q)
  if(has('plastic'))return fill(s,3)+(has('none')?'':rot(['top','right','bottom','left'].findIndex(has)*90,
   plate(d,0,0,128,13)))
  if(has('pillar'))return has('top')?slab(c)+frame(d):f.strip(c,true)
  if(has('brick'))return f.pave(c,has('top')?'flagstone':has('tile')?'square_paving':'running_bond')
  if(has('stone'))return has('side')?f.strip(c):has('top')?slab(c):f.pave(c,'flagstone')
  if(has('iron_block'))return slab(has('creative')?v:s)+frame(d)
  if(has('spawner'))return f.grille(s,true)+frame(d)+(has('empty')?'':small(f.skull(t)))
  if(has('thermal'))return f.cushion(q)
  if(rule){
   const pane=path(e,4,'M16 46L46 16H58L16 58Z M83 112L112 83 112 91 91 112Z')
   return neighbours(f,'pneumaticcraft',key,rule,pane,plate(s,0,0,128,10,2),plate(s,0,0,10,10,2))
  }
  if(has('window'))return f.glass(e)+frame(s)
  if(has('valve'))return port(s,has('formed')?t:d)
  if(has('frame'))return frame(d)
  if(has('panel'))return has('front')?f.control(h,rune(has('smart')?t:b,'chest')):has('side')?f.strip(s):
   has('back')?port(s):slab(has('bottom')?d:s)
  if(has('top'))return port(has('aerial')?s:d,b)
  if(has('interface')||has('controller')||has('caller'))return f.panel(has('internal')?d:s,
   rune(t,has('aerial')?'rays':has('drone')?'wing':has('caller')?'up':has('controller')?'gear':'pull'),has('_on'))
  throw Error(key)
 }
}

// Ordinary models bind block/<design>/<stone> even if an Athena version also exists.
module.exports=(f,swatches,face)=>{
 const {plate,path,fill,gem,repeat,at,rot,group,alpha,ring,boards,glass,four,pin,ashlar,pave,repeatGrid,
  ramp,pulse,gear,arrow,panel,slot,grid,inventory}=f
 const {b,s,h}=f.c
 const gold=ramp('e8ae39'),ink=ramp('333146'),ivory=ramp('dcc89f')
 const chisel=()=>rot(45,
  path(s,3,'M42 3H86L75 30 71 79H57L53 30Z',5)+path(s,5,'M44 5H84L81 13H48Z M49 17H59V63Z')+
  path(s,1,'M79 16L72 29 69 74H63L66 27Z')+plate(h,48,71,32,50,9)+plate(b,45,66,38,14,4)+
  path(h,4,'M53 82H59L54 108Z')+pin(64,110,.73))
 function interfaceArt(key){
  const cube=fill(s,2,0,202,48,48)+path(s,4,'M9 217L24 210 39 217 24 225Z')+
   path(s,3,'M9 217L24 225V242L9 234Z')+path(s,1,'M39 217L24 225V242L39 234Z')
  const layouts={
   chisel2gui:()=>panel(248,202)+slot(7,7,50)+grid(61,7,10,6)+inventory(70,119)+cube,
   chiselfabricgui:()=>panel(193,209)+grid(7,14,10,6)+arrow(b,16,133,.34,-90)+slot(7,144)+inventory(25,126),
   rei_recipes:()=>slot(45,16)+grid(0,55,6,10)
  }
  return {body:group('scale(2)',layouts[key]()),w:512,h:512}
 }
 function pane(m,style){
  const bar=(x,y,w,l,c=h)=>plate(c,x,y,w,l,2)
  const lattice=(n,c)=>repeat(n,i=>bar(i*128/n,0,5,128,c)+bar(0,i*128/n,128,5,c))
  const designs={
   chinese:()=>four(bar(19,0,8,64)+bar(19,25,40,6)+bar(52,8,7,23)),
   chinese2:()=>four(bar(14,0,7,41)+bar(14,35,54,6))+rot(45,four(bar(46,46,36,6))),
   dungeon:()=>four(bar(29,0,8,128,s)+bar(25,25,16,16,s)+pin(33,33,.82)),
   ironfencemodern:()=>rot(45,repeat(5,i=>bar(40*i-18,-28,5,185,s)+bar(-28,40*i-18,185,5,s))),
   japanese:()=>lattice(3,h),
   japanese2:()=>four(bar(32,0,8,128))+bar(61,0,6,128),
   ornatesteel_old:()=>four(path(s,3,'M0 0H62L28 10 12 28 0 62Z',3)+gem(b,11,11,.5)),
   screen:()=>alpha(.64,lattice(8,s)),
   streak:()=>alpha(.62,repeat(4,i=>at(i*38-33,0,path(m,5,'M0 84L56 28 49 43 5 86Z')))),
   thick:()=>four(bar(0,0,128,13,s)),
   thin:()=>four(bar(0,0,128,3,m))
  }
  return designs[style]?alpha(.55,glass(m))+designs[style]():face(style,'glass',0)
 }
 return key=>{
  if(key==='item/chisel')return chisel()
  if(!key.startsWith('block/'))return interfaceArt(key)
  const [,style,name]=key.split('/')
  const material=name.replace(/_(top|bottom)$/,'')
  const m=f.color(swatches,material)
  const end=name!==material,bottom=name.endsWith('_bottom')
  if(material==='glass')return pane(m,style)
  if(key==='block/log_bordered/crimson_planks'){
   const strip=pulse(5,i=>face(style,material,0)+alpha(.12+.08*i,path(b,4,'M0 16L46 21 99 16 64 25Z')))
   return {...strip,mcmeta:{animation:{interpolate:true,frametime:10}}}
  }
  const border=(c=m,w=10)=>four(plate(c,0,0,128,w,3))
  const inset=(x=10,c=m)=>plate(c,x,x,128-2*x,128-2*x,7,true)
  const squares=(n,t=4)=>repeatGrid(n,n,i=>plate(m,0,0,128/n,128/n,t))
  const grain=()=>ashlar(m,0,0,128,128,1)
  const bond=(cols,rows)=>repeat(rows,i=>repeat(cols+1,j=>
   ashlar(m,(j-(i%2)*.5)*128/cols,i*128/rows,128/cols,128/rows,i+j)))
  const split=()=>path(m,0,'M22 0L61 39 51 64 78 83 61 128 70 85 41 68 55 42Z M55 41L91 33 128 60 92 39Z')
  const studs=()=>four(pin(13,13,1.35))
  const spiral=c=>four(path(c,3,'M16 16H77V28H28V62H16Z M36 36H70V46H46V59H36Z',3))
  const star=c=>path(c,4,'M64 12L77 46 118 50 88 77 99 114 64 93 29 114 40 77 10 50 51 46Z',4)+gem(c,64,64,1)
  const crate=c=>boards(c,4)+border(m,17)+plate(m,29,29,70,70,9)+studs()
  const coins=front=>end?ring(m,64,64,1.85)+(front!==bottom?star(m):spiral(m)):
   repeat(6,i=>plate(m,0,i*21,128,21,4)+fill(m,5,18,21*i+4,9,9))
  const field=c=>fill(c,0)+repeat(18,i=>gem(i%3?ivory:s,(i*39+7)%128,(i*81+43)%128,.1+i%4*.08))
  const bars=n=>repeat(n,i=>plate(m,0,i*128/n,128,128/n,4))
  const crest=()=>inset()+four(path(m,4,'M18 18H57L38 30 18 58Z',3))+gem(m,64,64,1.48)
  const designs={
   bevel_creeper:()=>inset()+path(m,1,'M29 30H54V55H29Z M74 30H99V55H74Z M54 55H74V65H87V96H72V84H56V96H41V65H54Z'),
   bevel_skeleton:()=>inset()+path(m,1,'M24 36H56V59H24Z M72 36H104V59H72Z M65 53L73 70H55Z')+
    repeat(4,i=>plate(m,33+16*i,79,14,20,3)),
   bismuth:()=>grain()+spiral(ramp('9dd3b9'))+gem(ramp('ad769c'),64,64,1),
   brick:()=>end?squares(2):bond(2,3),
   bricks:()=>bond(2,4),
   bricks2:()=>bond(3,4)+split(),
   bricks3:()=>bond(2,3),
   cart:()=>end?crest():bars(2)+plate(ink,0,30,128,67,7)+gear(m,64,64,.84),
   chaotic_medium:()=>pave(m,'flagstone'),
   chaotic_small:()=>repeatGrid(2,2,i=>at(0,0,rot(i*90,pave(m,'flagstone')),.5)),
   chunky:()=>pave(m,'honeycomb_paving'),
   coin_heads:()=>coins(true),
   coin_tails:()=>coins(false),
   cracked:()=>grain()+split(),
   cracked_bricks:()=>bond(2,3)+split(),
   crate_dark:()=>crate(ink),
   crate_light:()=>crate(ivory),
   crude_paneling:()=>boards(m,4)+border(),
   crushed:()=>pave(m,'flagstone')+split()+rot(180,split()),
   embossed:()=>end?crest():inset()+plate(m,23,23,82,82,7)+inset(36),
   four:()=>squares(2,8),
   fourornate:()=>squares(2,8)+repeatGrid(2,2,i=>at(0,0,crest(),.5)),
   gears:()=>fill(ink,2)+gear(m,44,44,.97)+gear(s,99,92,.72)+(end?border():gear(b,18,109,.44)),
   gem:()=>end?crest():inset()+gem(m,64,64,2.65),
   glyphs:()=>grain()+path(m,2,'M18 31H51V67H29V49H38V58H43V39H26V91H18Z M70 24H98V59H84V78H99V91H72V48H86V34H70Z'),
   goldborder:()=>grain()+border(gold,12),
   happy:()=>inset()+gem(m,41,44,1)+gem(m,87,44,1)+path(m,0,'M27 70L64 83 101 70 80 98H48Z'),
   horizontal:()=>bars(5),
   large_bricks:()=>bond(1,2),
   large_tile_bismuth:()=>grain()+spiral(s),
   largeingot:()=>end?plate(m,0,0,128,128,11):bars(2),
   largeornate:()=>inset()+spiral(m),
   layer:()=>bars(4),
   moon:()=>end?star(m):grain()+path(m,4,'M98 8L68 23 49 56 63 85 99 99 122 84 99 114 55 119 21 88 15 49 41 15Z',4),
   neon:()=>fill(ink,2)+border(m,15)+four(gem(m,64,13,.53)),
   neon_panel:()=>inset()+spiral(m)+border(m,6),
   ornate:()=>crest()+border(),
   ornatelayer:()=>bars(3)+spiral(m),
   panel:()=>inset()+border(),
   panelclassic:()=>inset()+inset(22),
   pillar:()=>end?inset()+inset(22):rot(90,bars(4))+plate(m,0,0,128,11,3)+plate(m,0,117,128,11,3),
   plates:()=>squares(2)+(end?studs():four(pin(51,51,1))),
   poison:()=>grain()+ring(m,64,64,1.55)+repeat(3,i=>rot(i*120,path(m,4,'M37 37L64 48 90 37 77 65 51 65Z'))),
   prism:()=>four(path(m,3,'M0 0H128L64 64Z',3)+path(m,4,'M7 3H113L53 16 37 30Z')),
   raw:()=>grain()+alpha(.27,pave(m,'flagstone')),
   rivets:()=>inset()+studs()+(end?'':four(pin(64,12,1.1))),
   road:()=>grain()+path(m,4,'M0 64L64 0H83L0 83Z M64 128L128 64V83L83 128Z'),
   simple:()=>plate(m,0,0,128,128,end?11:5),
   small:()=>bond(3,5),
   small_bricks:()=>bond(4,6),
   smallingot:()=>end?squares(3):repeatGrid(2,4,i=>plate(m,0,0,64,32,5)),
   soft_bricks:()=>repeatGrid(2,3,i=>plate(m,0,0,64,42.66,9)),
   solid_bricks:()=>bond(1,3),
   space:()=>field(ramp('46098e'))+gem(s,57,83,.75),
   spaceblack:()=>field(ink),
   stacked:()=>boards(m,3),
   star:()=>plate(m,0,0,128,128,9)+(end?rot(36,star(m)):star(m)),
   tiles_medium_bismuth:()=>squares(2)+repeatGrid(2,2,i=>at(0,0,spiral(m),.5)),
   tiles_small:()=>squares(5,2),
   triple_bricks:()=>bond(3,3),
   twist:()=>end?spiral(m):four(path(m,4,'M0 0H47V64H76V81H29V16H0Z',3)),
   vents:()=>end?inset()+studs():inset()+repeat(6,i=>plate(m,19,15+17*i,90,12,3)),
   zelda:()=>grain()+four(path(m,4,'M5 49L49 5 33 38Z',3))+rot(45,plate(m,30,30,68,68,8))+gem(m,64,64,1.22)
  }
  if(!designs[style])return face(style,material,0)
  const art=fill(m,2)+designs[style]()
  return material==='ice'?alpha(.74,art):art
 }
}

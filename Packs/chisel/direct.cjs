// Ordinary models bind block/<design>/<stone> even if an Athena version also exists.
module.exports=(f,swatches,face,glints)=>{
 const {plate,path,fill,gem,repeat,at,rot,group,alpha,ring,boards,four,pin,ashlar,pave,repeatGrid,
  ramp,pulse,gear,scroll,polish}=f
 const {b,s,h}=f.c
 const gold=ramp('e8ae39'),ink=ramp('333146'),ivory=ramp('dcc89f')
 function pane(m,style){
  const bar=(x,y,w,l,c=h)=>plate(c,x,y,w,l,2)
  const lattice=(n,c)=>repeat(n,i=>bar(i*128/n,0,5,128,c)+bar(0,i*128/n,128,5,c))
  const designs={
   chinese:()=>four(bar(17,0,8,64,ramp('aa3830'))+bar(17,25,53,7,ramp('aa3830'))+
    bar(59,0,7,32,ramp('aa3830'))+bar(21,59,43,8,ramp('aa3830'))),
   chinese2:()=>four(bar(14,0,7,41)+bar(14,35,63,6)+bar(0,0,128,7))+
    rot(45,four(bar(42,42,44,6))),
   dungeon:()=>four(bar(29,0,8,128,s))+four(bar(25,25,16,16,s)+pin(33,33,.82)),
   ironfencemodern:()=>rot(45,repeat(5,i=>bar(40*i-18,-28,5,185,s)+bar(-28,40*i-18,185,5,s))),
   japanese:()=>lattice(3,h),
   japanese2:()=>four(bar(32,0,8,128))+bar(61,0,6,128),
   ornatesteel_old:()=>four(path(s,3,'M0 0H62L28 10 12 28 0 62Z',3)+gem(b,11,11,.5)),
   screen:()=>alpha(.64,lattice(8,s)),
   streak:()=>alpha(.62,repeat(4,i=>at(i*38-33,0,path(m,5,'M0 84L56 28 49 43 5 86Z')))),
   thick:()=>four(bar(0,0,128,13,s)),
   thin:()=>four(bar(0,0,128,3,m))
  }
  return designs[style]?glints(m)+designs[style]():face(style,'glass',0)
 }
 return key=>{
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
  const spiral=scroll
  const star=c=>path(c,4,'M64 12L77 46 118 50 88 77 99 114 64 93 29 114 40 77 10 50 51 46Z',4)+gem(c,64,64,1)
  const crate=c=>end?boards(c,4)+border(m,14)+studs():
   boards(c,4)+border(m,17)+plate(m,29,29,70,70,9)+studs()
  const portrait=path(m,3,'M36 77L49 67 48 49 43 46 55 31 80 34 83 49 92 58 85 60 81 71 71 72 82 83 40 87Z',4)+
   path(m,4,'M43 46L55 31 80 34 69 42 63 39 57 51 51 54Z M78 50L83 51 81 54 75 55Z')+
   path(m,1,'M49 69L56 62 70 73 61 75Z M42 85L76 81 82 84Z')
  const coins=front=>end?ring(m,64,64,1.85)+(front!==bottom?portrait:at(22,22,spiral(m),.66)):
   repeat(6,i=>plate(m,0,i*21,128,21,4)+fill(m,5,18,21*i+4,9,9))
  const field=c=>fill(c,0)+repeat(18,i=>gem(i%3?ivory:s,(i*39+7)%128,(i*81+43)%128,.1+i%4*.08))
  const bars=n=>repeat(n,i=>plate(m,0,i*128/n,128,128/n,4))
  const crest=()=>inset()+four(path(m,4,'M18 18H57L38 30 18 58Z',3))+gem(m,64,64,1.48)
  const designs={
   bevel_creeper:()=>inset()+path(m,1,'M29 30H54V55H29Z M74 30H99V55H74Z M54 55H74V65H87V96H72V84H56V96H41V65H54Z'),
   bevel_skeleton:()=>inset()+path(m,1,'M24 36H56V59H24Z M72 36H104V59H72Z M65 53L73 70H55Z')+
    repeat(4,i=>plate(m,33+16*i,79,14,20,3)),
   bismuth:()=>grain()+spiral(ramp('9dd3b9'))+gem(ramp('ad769c'),64,64,.6),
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
   cracked:()=>f.rough(m)+split(),
   cracked_bricks:()=>bond(2,3)+split(),
   crate_dark:()=>crate(ink),
   crate_light:()=>crate(ivory),
   crude_paneling:()=>boards(m,4)+border(),
   crushed:()=>pave(m,'flagstone')+split()+rot(180,split()),
   embossed:()=>end?crest():inset()+plate(m,23,23,82,82,7)+inset(36),
   four:()=>squares(2,8),
   fourornate:()=>squares(2,8)+repeatGrid(2,2,i=>at(0,0,crest(),.5)),
   gears:()=>fill(ink,2)+f.pair(m,s)+(end?border():four(pin(12,12))),
   gem:()=>end?crest():inset()+gem(m,64,64,2.65),
   glyphs:()=>grain()+at(6,29,spiral(m),.45)+at(67,12,rot(90,spiral(m)),.4)+
    path(m,1,'M30 47L36 39 29 108 23 113Z M85 65L99 94 86 91 77 73Z'),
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
   neon_panel:()=>fill(ink,1)+spiral(m)+border(m,6),
   ornate:()=>crest()+border(),
   ornatelayer:()=>bars(3)+spiral(m),
   panel:()=>inset()+border(),
   panelclassic:()=>inset()+inset(22),
   pillar:()=>end?inset()+inset(22):rot(90,bars(4))+plate(m,0,0,128,11,3)+plate(m,0,117,128,11,3),
   plates:()=>squares(2)+(end?studs():four(pin(51,51,1))),
   poison:()=>grain()+ring(m,64,64,1.55)+repeat(3,i=>rot(i*120,path(m,4,'M37 37L64 48 90 37 77 65 51 65Z'))),
   prism:()=>four(path(m,3,'M0 0H128L64 64Z',3)+path(m,4,'M7 3H113L53 16 37 30Z')),
   raw:()=>f.rough(m),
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
   twist:()=>end?spiral(m):rot(90,bars(4))+path(m,4,'M0 88L128 32V51L0 107Z',3),
   vents:()=>end?inset()+studs()+repeat(3,i=>plate(ink,25,30+27*i,78,13,4,true)):
    inset()+repeat(6,i=>plate(ink,19,15+17*i,90,12,3,true)+plate(m,19,15+17*i,90,7,2)),
   zelda:()=>grain()+four(path(m,4,'M5 49L49 5 33 38Z',3))+rot(45,plate(m,30,30,68,68,8))+gem(m,64,64,1.22)
  }
  if(!designs[style])return face(style,material,0)
  const body=fill(m,2)+designs[style]()
  return style.startsWith('space')?body:polish(material,m,body)
 }
}

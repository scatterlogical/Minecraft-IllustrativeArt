// Use the base material where possible. Cutouts, lids and metalwork follow the individual style.
module.exports=f=>{
 const {at,rot,repeat,fill,plate,gem,pin,frame,path,ring,spin,match,ramp,timber,boards,mirror,four}=f
 const {h,b,s,d,t,r,q,a,l,v,e}=f.c
 const brace=m=>rot(45,plate(m,-28,56,184,16,3))
 const cross=m=>brace(m)+mirror(128,brace(m))
 const loop=(m,x,y,radius,width)=>at(x,y,
  '<path d="M0 -32L23 -23 32 0 23 23 0 32 -23 23 -32 0 -23 -23Z" fill="none" stroke="#'+
  m[3]+'" stroke-width="'+width+'" stroke-linejoin="round"/>',radius/32)
 const studs=four(pin(13,13,1))
 const band=(m,y)=>plate(m,0,y,128,13,3)+pin(13,y+6,.65)+pin(115,y+6,.65)
 const cargo={fish:'428598',fruit:'ab4136',gold:'de9935',mangrove_tile:'9f4140',metal:'768996',
  mushroom:'98312e',netherite:'534152',oak:'a97642',varnished:'9c542c'}
 return (kind,name,item,base)=>{
  const has=x=>name.includes(x),top=has('_top'),wood=ramp(timber[match(timber,name)||'oak'])
  const color=(map,def)=>ramp(map[match(map,name)]||def)
  if(kind==='barrel'){
   if(has('crate')){
    const beam=has('reinforced')?s:wood
    return rot(top?90:0,boards(wood,top?5:4))+(top?brace(wood):cross(beam))+frame(beam)+
     (has('reinforced')?four(plate(d,0,0,27,16,3))+studs:four(pin(9,9,.63)))
   }
   const m=color(cargo,'a97849'),rim=has('safe')?b:has('gold')?h:d
   const face=boards(m,has('tile')?6:4)
   const badge=has('fish')?path(e,3,'M35 62L53 47 73 50 81 61 95 48V80L80 67 61 81Z',3)+gem(d,50,60,.25):
    has('fruit')?gem(r,62,67,1.3)+gem(l,72,45,.6):has('mushroom')?plate(q,57,61,14,23,4)+
    path(r,3,'M39 65L49 46H78L89 65Z',3):has('safe')?ring(b,64,64,.87)+spin(6,plate(b,61,36,6,28,1)):''
   if(has('side'))return rot(90,face)+band(rim,12)+band(rim,103)+badge+(has('open')?band(b,0):'')
   const lid=has('open')?fill(d,0)+ring(m,64,64,1.55):face+(top?plate(rim,42,42,44,15,4)+pin(64,51,1):'')
   return lid+frame(m)+four(plate(rim,4,4,24,10,2))+studs
  }
  if(kind==='bookshelf'){
   const old=has('historical')||has('ancient'),rows=has('large')?1:2
   const count=has('vertical')?6:has('full')?11:9
   const books=repeat(rows,j=>repeat(count,i=>{
    if(has('spaced')&&(i+j)%4===2)return ''
    const m=(old?[h,b,d]:has('mixed')?[v,r,q,l,b,t]:[t,r,b,h,s])[(i*7+j*3)%(old?3:has('mixed')?6:5)]
    const height=110/rows-(13*i+7*j)%19,w=110/count
    return at(9+i*w,8+(j+1)*55*2/rows-height,plate(m,0,0,w,height,2)+fill(b,4,2,6,w-4,3)+
     (old?gem(b,w/2,height/2,.29):''))
   }))
   const web=path(q,4,'M0 0L46 48 24 20 0 29 20 16 31 0 23 18Z M0 44L39 37 47 0 43 41Z')
   return fill(d,0)+books+(rows===2?band(wood,57):'')+frame(wood)+(has('cubed')?plate(wood,57,0,14,128,3):'')+
    (has('webbed')?web:has('botanical')?repeat(8,i=>gem(l,12+i*14,13+i*13%24,.68)):
     has('lighted')?plate(b,9,7,110,9,2)+gem(q,64,13,.6):has('ancient')?studs:has('dusty')?f.alpha(.5,web):'')
  }
  if(kind.endsWith('door')){
   if(item)return base+pin(85,65,.85)
   const inset=plate(wood,20,22,88,80,8,true)
   const bars=n=>repeat(n,i=>plate(wood,24+i*74/(n-1),21,6,85,2))
   if(has('glass'))return base+path(e,5,'M24 63L64 19H80L24 79Z M41 82L77 46 72 57Z')
   if(has('supported'))return base+rot(top?45:-45,plate(s,-21,58,170,12,3))+studs
   return base+(has('beach')?bars(4):has('screen')?bars(6)+rot(90,bars(6)):
    has('paneled')?inset+plate(wood,28,30,72,64,6):has('tile')?bars(3)+rot(90,bars(3)):
    has('windowed')?inset+ring(wood,64,64,.89):cross(wood)+studs)
  }
  if(kind==='ladder'){
   const rope=has('rope'),plank=has('plank'),m=has('metal')?s:rope?b:h
   const rail=plate(m,10,-4,has('strong')?20:12,136,3)+(rope?repeat(8,i=>at(9,i*16,
    path(h,2,'M0 7L14 0V5L0 12Z'))):'')
   return rail+mirror(128,rail)+repeat(4,i=>rot(has('crooked')?(i%2?6:-5):0,
    plate(plank?wood:m,6,6+i*32,116,plank?20:12,3)+pin(16,12+i*32,.6)+pin(112,12+i*32,.6),64,12+i*32))+
    (has('mossy')?repeat(9,i=>gem(l,15+i*37%100,7+i*32%128,.73)):has('railed')?plate(d,0,0,9,128,2):'')
  }
  if(kind==='iron_bars'){
   if(top)return plate(s,0,56,128,16,3)+plate(s,56,0,16,128,3)
   const n=has('harp')?7:has('loose')?2:has('sturdy')?3:4
   const rods=repeat(n,i=>at((i+.5)*128/n,0,plate(s,-5,-3,10,134,2)+
    (has('pike')||has('thorn')?gem(has('victorian')?b:s,0,17,.76):'')+
    (has('stepped')?plate(d,-16,i*32,32,9,2):'')))
   const chain=repeat(4,i=>loop(s,16+i*32,64,19,9))
   if(has('sighthole'))return frame(s)+loop(s,64,64,51,8)
   if(has('chained'))return chain+rot(90,chain)
   return rods+(has('cross')?cross(s):has('linked')?chain:has('floral')?spin(6,gem(b,64,41,.8)):
    has('woven')?rot(90,rods):has('zippered')?rot(90,chain):has('railed')?band(s,21)+band(s,95):
    has('supported')?brace(s):has('thorn')?rot(90,rods):band(s,56))+(has('bolted')?studs:'')
  }
  if(!item&&kind==='cobweb'){
   const spoke='M0 0L36 32 69 57 128 128 M0 128L33 94 69 57 128 0 M0 64L69 57 128 64 M64 0L69 57 64 128'
   const threads='M33 94Q51 94 66 100Q79 88 100 94Q94 80 104 61Q95 48 98 29Q79 34 67 21'+
    'Q50 35 36 32Q44 48 33 61Q43 84 33 94Z'
   const gap='M33 94Q51 94 66 100 M100 94Q94 80 104 61Q95 48 98 29Q79 34 67 21'+
    'Q50 35 36 32 M33 61Q43 84 33 94'
   const silk=has('broken')?gap:threads
   const strand=has('thick')?7:has('stringy')?2:3.5
   const loop=k=>at(69,57,at(-69,-57,f.stroke(silk,q[5],strand/k)),k)
   const web=f.stroke(spoke,q[5],strand)+loop(.49)+loop(1)+loop(1.59)+(has('dense')?loop(.71)+loop(1.31):'')
   if(has('arch'))return at(-69,-57,web,1.49)
   if(has('scattered'))return at(0,0,web,.55)+at(64,64,web,.5)
   if(has('floor'))return at(0,98,web,1.02)
   if(has('hanging'))return at(0,-35,web)
   return has('stretched')?at(-32,0,f.group('scale(1.5 1)',web)):web
  }
  if(kind==='cobweb'){
   const strands=spin(has('dense')?16:has('stringy')?5:8,plate(q,62,0,has('thick')?7:3,64,1))
   const web=strands+loop(q,64,64,52,2)+loop(q,64,64,33,3)+(has('broken')?'':loop(q,64,64,16,5))
   if(has('arch'))return at(-64,-64,web)+at(64,-64,web)
   if(has('scattered'))return at(0,0,web,.51)+at(64,64,web,.5)
   return has('hanging')?at(0,-49,web):has('floor')?at(0,67,web):has('stretched')?f.group('scale(1.5 1)',web):web
  }
  if(kind.endsWith('torch')){
   const red=has('redstone')
   const m=red?color({crimson:'e23357',green:'4cca49',yellow:'ffca23',blue:'3599ee',lightstick:'d7fce5'},'ed3626'):
    has('glow')?t:a
   if(!item){
    // Vanilla template_torch takes the crown from the central 2 by 2 UV units at row six.
    const active=has('_on')||!red
    const core=red?(has('crimson')||has('lightstick')?m:h):has('iron')?s:has('glow')?a:wood
    const shaft=fill(core,active?3:2,56,48,16,80)+fill(core,active?4:3,57,48,3,80)+fill(core,1,69,48,3,80)
    const crown=fill(m,active?4:1,56,48,16,16)+path(m,active?5:2,'M56 48H69L66 58 56 62Z')
    const bulb=has('crimson')&&red?fill(m,active?3:1,56,32,16,16):
     red&&active&&!has('lightstick')?gem(m,64,56,.87):''
    return shaft+bulb+crown
   }
   const stick=has('iron')?s:red?d:wood
   return plate(stick,53,44,22,88,4)+plate(m,49,50,30,14,3)+
    (red&&!has('_on')?gem(m,64,41,1.1):f.place(36,1,56,f.fire(m)))
  }
  if(kind==='lantern'||kind==='soul_lantern'){
   const m=color({ender:'7e46af',dark_blue:'3456bf',green:'52b73f',golden:'ffd03a',blue:'377ee9'},
    has('soul')?'4bebee':'ffac32')
   const rim=has('wooden')?wood:has('wrought')?d:has('paper')?b:s
   const shell=plate(m,24,28,80,82,10)+plate(rim,18,22,92,15,4)+plate(rim,17,97,94,14,4)+
    (has('bowl')?plate(rim,20,79,88,25,9):has('cage')?repeat(4,i=>plate(wood,28+22*i,30,7,70,2)):
     has('checkered')?repeat(3,i=>plate(s,30+i*27,36,10,61,2)):gem(m,64,68,1.73))
   if(item)return loop(rim,64,21,16,10)+(has('small')?at(11,8,shell,.83):shell)
   return fill(m,3)+frame(rim)+(has('bottom')?cross(b):has('ender')?gem(t,64,64,2):ring(rim,64,64,1.25))
  }
  if(has('weathered'))return base+path(d,2,'M0 10L23 17 31 39 58 51 29 45 20 25 0 22Z M128 97L91 107 79 128H93Z')+
   repeat(21,i=>at(7+i*49%115,12+i*31%110,path(d,i%3?3:5,'M-3 0L4 -4 7 1 0 3Z'),.78,i*43))
  if(has('glass')){
   const trim=has('line')?plate(wood,60,0,8,128,2):has('diamond')?rot(45,frame(wood)):''
   return kind==='glass_pane'?base:base+frame(wood)+trim
  }
  if(kind.endsWith('_wool'))return base+four(plate(color(f.dyes,'eeeedd'),12,6,104,6,2))+
   repeat(8,i=>fill(color(f.dyes,'eeeedd'),4,8+i*16,60,9,4))
  if(has('shrunken'))return f.repeatGrid(2,2,()=>f.group('scale(.5)',base))
  if(has('mud')){
   const m=ramp(kind==='mud'?'514544':kind==='packed_mud'?'926549':'82513a')
   const rows=has('hard')?2:has('placed')?4:3
   return fill(m,2)+(has('smooth')?plate(m,0,0,128,128,6):repeat(rows,i=>
    at(0,i*128/rows,repeat(4,j=>rot(has('leaning')?9:0,plate(m,j*52-36+i%2*26,0,52,128/rows,4))))))
  }
  if(has('lodestone')&&kind==='lodestone')return base+(has('blank')?frame(s):has('sea')?gem(t,64,64,2):
   has('watching')?gem(d,64,64,2)+gem(b,64,64,.74):has('diamond')?gem(s,64,64,2):
   ring(s,64,64,1.47)+(has('smooth')?ring(s,64,64,.83):studs))
  if(/light|glowstone|sea_lantern|redstone_lamp/.test(kind)){
   const m=color({glowstone:'edab47',sea_lantern:'99e7db',shroomlight:'fa7831',ochre:'ffd473',
    pearlescent:'ffb8ed',verdant:'b5eb89'},'b2a595')
   const rim=has('redstone')?d:has('sea')?t:h
   const face=fill(m,3)+plate(m,0,0,128,128,11)+path(m,4,'M7 86L19 23 86 9Z M55 120L112 66 109 107Z')
   const bars=repeat(4,i=>plate(rim,14+i*32,0,7,128,2))
   const rays=n=>spin(n,gem(m,64,25,.92))+gem(q,64,64,1.09)
   if(has('cracked'))return face+path(rim,1,'M23 0H31L44 31 75 44 72 78 113 128H98L64 80 67 50 38 37Z')
   if(has('barred')||has('lantern')&&kind!=='sea_lantern')return face+bars+(has('framed')?frame(rim):'')
   if(has('tiled')||has('hived'))return face+bars+rot(90,bars)
   if(has('engraved'))return face+frame(d)+rays(has('nether')?4:3)
   if(has('lodestone')||has('round'))return face+ring(rim,64,64,1.42)
   if(has('framed')||has('edged'))return face+frame(rim)
   if(has('inlayed'))return face+frame(rim)+gem(rim,64,64,has('thick')?2:1.45)+gem(m,64,64,.92)
   if(has('shimmering')||has('glass'))return face+path(q,5,'M12 71L72 11H90L11 89Z M45 87L95 37 87 56Z')
   if(has('smooth')||has('exposed')||has('polished'))return face
   if(has('reinforced')||has('ancient'))return face+cross(rim)+studs
   return face+rays(has('fancy')?6:has('nice')?5:has('ornate')?9:has('bulbed')?3:has('special')?7:8)
  }
  if(has('stem')||has('stripped')){
   const m=has('warped')?t:has('jungle')?wood:r
   const bark=top?ring(m,64,64,1.47):plate(m,53,0,22,128,3)
   return base+bark+(has('glittering')?studs:has('glowing')?gem(a,64,64,1.27):
    has('mixed')?cross(t):has('rot')?gem(d,64,64,1.4):'')
  }
  if(has('planks'))return base+(has('ringed')?ring(wood,64,64,1.33):has('shelved')?band(wood,62):
   has('sided')?frame(wood):has('cut')?brace(wood):has('bricked')?band(wood,29)+band(wood,99):
   has('tied')?band(h,12)+band(h,103):spin(4,plate(wood,25,8,76,12,3)))
  if(has('gilded'))return base+(has('chunky')?four(gem(b,37,21,.88)):has('reinforced')?frame(b):
   has('spiraled')?spin(4,plate(b,20,25,75,11,3)):gem(b,64,64,1.25))
  if(has('pearlescent'))return base+(top?ring(v,64,64,1.45):plate(v,59,0,10,128,3))
  if(has('pillartop'))return base+ring(color(f.dyes,'aaaaaa'),64,64,1.48)
  if(has('polished'))return base+f.alpha(.5,path(q,5,'M8 85L84 9H110L8 109Z M49 88L87 50 78 65Z'))
  throw Error(name)
 }
}

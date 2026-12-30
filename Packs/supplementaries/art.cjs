module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const material=f.palette({...f.rock,...f.timber,ash:'766f80',ashen:'544f62',daub:'e4d5b7',salt:'efdbde',
  brittlestone:'af8871',cupric:'419990',ender:'2c8875',soul:'3ae6e6',spectacle:'ba66cb',glow:'fce486',
  arcane_edelwood:'755378',cherrywood:'a0544b',edelwood:'523935',fungyss:'6778ae',mysterywood:'5d6888',
  dreadwood:'423644',painted_acacia:'dbab72',enigma:'cc6a71',light_green:'acd379',breeze:'96cddd',blaze:'f7ae42'})
 const bunting=c=>line(h,'M0 10Q62 27 128 10',5)+path(c,3,'M17 17L109 19 67 113Z',5)+
  path(c,5,'M27 25L67 29 45 36 59 77Z')
 const hourglass=c=>path(e,4,'M29 17H99L86 48 69 64 92 87 98 111H30L38 87 58 64 40 48Z',4)+
  path(c,3,'M44 37H85L64 62Z M37 105L64 81 92 105Z',2)+repeat(2,i=>plate(h,17,7+i*98,94,17))
 const lantern=c=>ring(c,64,22,.45)+plate(c,25,31,78,89,10)+plate(a,36,42,56,65)+small(f.fire(q),51)
 const bell=c=>ring(h,64,18,.33)+gem(d,64,103,.96)+path(c,3,'M14 97L29 74 35 33 60 22 89 29 98 76 114 97Z',5)+
  path(c,5,'M39 43L58 32 46 72 36 78Z')+plate(c,10,87,108,16)
 const arrows=c=>path(c,3,'M4 34H94L124 63 94 94H4Z',4)+line(c,'M12 45H84',3)+f.pin(19,75,.8)
 const stripes=(c,k)=>repeat(4,i=>plate(i%2?q:c,i*32,0,32,128,2))+(k?plate(c,0,92,128,23):'')
 const digits=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg','abfgcd']
 const digit=(number,ink)=>[...digits[number]].map(id=>{
  const i='abcdefg'.indexOf(id)
  return i===0||i===3||i===6?plate(ink,36,i===0?8:i===3?107:58,56,13):
   plate(ink,i<=2?90:24,i===1||i===5?18:68,14,42)
 }).join('')
 const cycles=require('./cycles.json')
 const animated=require('../../Workshop/animated_items.cjs')(f)
 const landmarks=require('./landmarks.json')
 const marker=require('../../Workshop/landmarks.cjs')(f)
 const gauges=require('./gauges.json')
 const gauge=require('../../Workshop/gauges.cjs')
 return key=>{
  if(Object.hasOwn(gauges,key))return gauge(key,gauges[key])
  if(Object.hasOwn(landmarks,key))return marker(key)
  if(Object.hasOwn(cycles,key))return animated(key,cycles[key])
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=material(n,h),top=has('top'),side=has('side'),bottom=has('bottom'),on=has('_on')
  const trim=has('gold')?b:has('netherite')?d:has('iron')?s:c
  if(folder('way_signs'))return item?plate(c,55,49,17,70)+arrows(c):f.boards(c,3)
  if(folder('buntings'))return item?small(rot(18,bunting(c)),97):has('wall')?plate(h,0,2,128,17)+bunting(c):bunting(c)
  if(folder('awnings'))return stripes(has('green2')?l:c,side)
  if(folder('presents')){
   const wrap=has('side_2')?o:c
   return (has('inside')?f.strip(c):f.cushion(wrap))+(has('inside')?'':plate(q,53,0,22,128))+
    (side?'':plate(q,0,54,128,20))+(top?small(rune(b,'bloom')):has('trapped')?gem(j,64,64,1):'')
  }
  if(folder('books')){
   const cover=has('enchanted')?v:has('tome')?d:has('written')?u:has('red1')?j:c
   return slab(cover)+frame(b)+small(rune(q,has('quill')?'wing':has('enchanted')?'star':has('tattered')?'no':
    has('gene')?'chain':has('tome')?'eye':has('written')?'field':has('red1')?'heart':'gem'))
  }
  if(folder('end_lamps')){
   const rank=n.charCodeAt(n.length-1)-97
   return slab(q)+frame(h)+rot(60*Math.floor(rank/5),spin(3+rank%5,gem(v,64,23,.97)))+
    rot(60*Math.floor(rank/5),line(b,'M64 64V36',6))+gem(e,64,64,1.12)
  }
  if(folder('brittlestone')){
   if(has('brick'))return f.pave(c,'running_bond')
   return (top?slab(c):f.strip(c))+(has('break')?repeat(index+1,i=>rot(i*115,line(d,'M62 69L42 48 53 38 22 8',4))):'')
  }
  if(has('illuminator'))return slab(d)+repeat(15,i=>plate(i<index?j:h,14+i%5*21,20+Math.floor(i/5)*31,17,26))
  if(has('display')){
   const match=n.match(/display_(\d+)/)
   if(match){
    const value=Number(match[1]),ink=has('_e')?a:j
    return value<10?digit(value,ink):place(0,32,64,digit(1,ink))+place(64,32,64,digit(value%10,ink))
   }
   return side?f.strip(h):has('back')?port(h):slab(d)+frame(has('full')?b:h)
  }
  if(has('sconce')){
   const metal=has('brass')?b:has('lever')?h:s
   return plate(metal,22,68,22,44)+plate(metal,27,83,65,17)+plate(h,66,46,19,46)+
    place(42,5,65,f.fire(has('green')?l:has('soul')?e:has('ender')?t:has('glow')?q:a))
  }
  if(has('hourglass'))return hourglass(has('gunpowder')?d:has('glowstone')?b:has('blaze')?a:has('redstone')?j:q)
  if(has('spikes'))return has('base')?f.strip(has('tipped')?t:l,true):rune(has('tipped')?t:b,'spike')
  if(has('timber')||has('daub')){
   const structure=has('frame')?frame(h):rot(has('_f')?90:0,line(h,'M1 2L127 126',14)+
    (has('cross')?line(h,'M1 126L126 1',14):''))
   return item?small(structure,103):(has('daub')?fill(c,3):'')+(n==='daub'?'':structure)
  }
  if(has('door'))return f.draw(key,trim,s)
  if(has('flax')){
   if(has('seeds'))return f.dust(h)
   if(has('block'))return f.strip(top?l:bottom?h:b,true)
   if(has('seal'))return f.seal(h,rune(q,'plant'))
   if(item)return small(f.sprig(l,u),115)
   if(has('pot')||has('wild'))return f.sprig(l,has('pot')?e:v)
   const width=37+index*13
   return place(64-width/2,128-width,width,f.sprig(l,top?u:null))
  }
  if(has('pancake')){
   const syrup=has('chocolate')?d:has('honey')?a:has('jam')?j:has('syrup')?h:q
   if(item)return repeat(3,i=>plate(b,11,81-i*23,106,26,12))+plate(q,44,25,37,18)
   return (side?f.strip(b):slab(b))+(bottom?'':side?plate(syrup,0,0,128,22):small(f.round(syrup,64,64,1),89))
  }
  if(has('bell')&&!has('bellows'))return item?bell(has('cracked')?o:b):top?port(b):bottom?port(d,b):
   f.strip(on?a:has('cracked')?o:b,true)
  if(has('goblet'))return plate(b,57,53,14,56)+plate(b,33,103,62,15)+path(has('silver')?s:b,3,'M17 12H111L90 69H39Z',5)
  if(has('faucet'))return line(s,'M23 110V33Q23 12 57 15H82Q107 16 106 51',20)+plate(b,87,46,34,16)
  if(has('wind_vane'))return plate(s,58,11,12,109)+arrows(b)
  if(has('crank'))return item?f.wrench(o):has('base')?port(h,b):f.pipe(h,s)
  if(has('basket'))return has('cloth')?small(f.cushion(j),item?96:128):
   item?f.bag(h,!has('open')):f.boards(top?b:bottom?h:o)
  if(has('fire_pit'))return item?f.place(22,4,84,f.fire(a))+plate(d,10,86,108,24):side?f.strip(d):port(d,top?h:d)
  if(has('flower_box'))return item?small(f.sprig(l,j),93)+plate(h,10,78,108,37):top?slab(h):f.boards(h)
  if(has('shelf'))return item?f.board(h,5,39,118,39):f.boards(h,3)
  if(has('pignata'))return item?f.box(m):fill(m,2)+repeat(5,i=>plate([j,b,t,l,m][i],0,26*i,128,26))
  if(item||key.startsWith('mob_effect')){
   if(has('altimeter'))return f.dial(s,-18)
   if(has('dagger'))return f.tool(c,'dagger')
   if(folder('candle_holders'))return has('base')?plate(has('_m')?b:s,13,88,102,23):place(25,13,78,f.candle(c))
   if(folder('cannon_boat'))return f.draw('item/oak_boat',c,s)+plate(d,35,31,81,34)+ring(s,98,47,.4)
   if(has('cannonball'))return round(d,64,64,1.18)
   if(has('cannon'))return f.wheel(h)+rot(-20,plate(d,16,35,103,39))
   if(has('ash'))return has('brick')?f.ingot(c):f.dust(c)
   if(has('map'))return f.paper(q)+small(rune(h,has('slice')?'field':'aim'))
   if(has('ink'))return f.flask(d)
   if(has('bandage'))return rot(32,plate(q,38,8,52,112)+small(rune(j,'heal'),46))
   if(has('binding'))return f.part(b,'shard')
   if(has('bomb'))return line(h,'M60 38L79 12 99 20')+round(has('blue')?u:d,60,76,1.02)+f.spark(a,103,22,.55)
   if(has('blower'))return rot(39,plate(h,54,49,20,82)+ring(s,64,36,.75)+(has('using')?round(e,64,35,.54):''))
   if(has('candy'))return path(q,3,'M9 31L67 64 118 32V98L61 65 10 100Z',4)+round(has('christmas')?j:
    has('halloween')?o:m,64,64,.69)
   if(has('quill'))return leaf(q,31,111,34,2.51)
   if(has('popper'))return rune(o,'spike')+spin(4,gem(m,64,18,.7))
   if(has('arrow'))return rot(-42,rune(h,'arrow'))+small(f.link(has('crossbow')?s:h),52)
   if(has('flesh'))return f.part(w,'raw')
   if(has('minecart'))return small(port(s,d),79)+plate(d,9,81,110,31)
   if(has('banner'))return f.paper(q)+small(f.skull(d))
   if(has('flute'))return rot(38,plate(b,53,5,22,118)+repeat(5,i=>gem(d,64,33+i*15,.38)))
   if(has('globe'))return ring(b,64,55,1.29)+round(has('sepia')?h:u,64,55,.84)+
    small(rune(has('sepia')?q:l,'earth'),54)+plate(b,27,104,74,13)
   if(has('stand'))return plate(h,55,15,18,100)+plate(h,10,28,108,16)+plate(h,26,101,76,17)
   if(has('key'))return rot(37,plate(b,55,31,18,86)+plate(b,37,87,28,18)+ring(b,64,29,.61))
   if(has('lumisene'))return has('bucket')?f.bucket(s,t):f.flask(t)
   if(has('lantern'))return lantern(s)
   if(has('disc'))return f.disc(t)
   if(has('party_hat'))return path(has('christmas')?j:v,3,'M15 111L64 14 111 111Z',5)+gem(q,64,22,.87)+
    repeat(3,i=>plate(b,50-i*10,46+i*24,28+i*20,9))
   if(has('quiver'))return f.bag(h,true)+repeat(3,i=>place(24+i*26,1,30,rune(q,'up')))
   if(n==='rope')return f.spool(h)
   if(has('salt'))return f.dust(q)
   if(has('slingshot')){
    const y=has('pulling')?43+index*17:26
    return line(h,'M25 17L62 73 101 17M62 73V114',13)+line(d,'M25 17L63 '+y+' 101 17',6)+gem(s,63,y,.82)
   }
   if(has('soap'))return plate(e,14,40,100,64,14)+round(q,88,29,.4)
   if(has('statue'))return rune(s,'life')
   if(has('book'))return f.book(h)
   if(has('wrench'))return f.wrench(s)
   if(has('template'))return f.seal(s,rune(j,'spike'))
   if(has('bleeding'))return f.drop(j)
   if(has('flammable'))return f.fire(a)
   if(has('overencumbered'))return f.bag(d,true)
   throw Error(key)
  }
  if(has('bricks')||has('tiles'))return f.pave(c,has('tiles')?'square_paving':top?'flagstone':
   has('_2')?'basket_weave_paving':'running_bond')+(has('suspicious')?gem(h,64,64,.67):'')
  if(has('ash')||has('dirt')||has('flint')||n==='sugar')return f.pave(n==='sugar'?q:has('flint')?d:c,'flagstone')
  if(has('barnacles'))return repeat(4,i=>ring(q,30+i%2*64,33+Math.floor(i/2)*63,.68))
  if(has('bellows'))return top?port(h):f.strip(w)
  if(has('blackboard'))return side?f.boards(h):has('back')?slab(h):
   fill(has('white')?q:d,has('black')?1:2)+frame(h)+(has('grid')?f.alpha(.28,f.grille(s)+f.grille(s,true)):'')
  if(has('lamp'))return has('salt')?slab(c)+small(f.spark(q),94):top?port(c,b):f.switcher(c,a)
  if(has('rod')||has('stick')||has('propelplant'))return plate(c,54,0,20,128)+(has('cross')?plate(c,0,54,128,20):'')
  if(has('bubble'))return f.glass(has('colors')?m:e)
  if(has('siding'))return top||has('end')?slab(h):f.boards(h)
  if(has('cage'))return side?f.grille(s,true):slab(top?s:d)
  if(has('holder'))return rot(has('ceiling')?180:0,plate(s,56,30,16,82)+plate(s,16,97,96,18))
  if(has('cannon'))return has('arrow')?rune(s,'arrow'):has('lit')?port(d,a):has('gunpowder')?f.dust(d):
   has('ball')?slab(d):has('particle')?f.strip(d):f.pipe(d,b)
  if(has('checker'))return repeat(16,i=>fill((i+Math.floor(i/4)+index/2)%2?d:q,3,32*(i%4),32*Math.floor(i/4),32))
  if(has('clock'))return side?f.boards(h,index?5:4):slab(h)+small(f.dial(b,37),115)
  if(has('cog'))return slab(h)+f.wheel(d)
  if(has('confetti'))return repeat(19,i=>rot(i*47,plate([j,b,u,t][i%4],59,11+i*7%56,12,7)))
  if(has('lantern'))return f.switcher(c,has('off')?d:q)
  if(has('doormat'))return f.cushion(h)
  if(has('feather')||has('fodder'))return f.pave(has('feather')?q:b,'basket_weave_paving')
  if(has('post')||has('stand'))return f.strip(h,true)
  if(has('bars')||has('gate'))return f.grille(trim,true)+plate(trim,0,top?12:100,128,16)
  if(n.startsWith('urn_')||has('golden_urn'))return top?port(c):f.strip(c,true)+plate(b,0,24,128,12)
  if(has('grouper')||has('relayer')||has('laser')){
   const active=on?j:has('semi')?a:d
   if(has('laser'))return bottom?slab(d):f.switcher(side?s:b,active)
   if(side)return f.strip(h)
   if(top)return slab(h)
   return port(has('front')?b:has('relayer')?o:s,active)
  }
  if(has('gunpowder'))return has('dot')?round(d,64,64,.73):rot(90*index,plate(d,0,49,128,30))
  if(has('jar'))return has('cork')?slab(h):f.glass(e)+(side?'':frame(top?h:s))
  if(n==='lock_block')return f.control(h,rune(b,'shield'))
  if(has('notice'))return side||top?f.boards(h,top?5:3):slab(h)+(has('full')?small(f.paper(q),94):'')
  if(has('pedestal')||has('statue'))return side?f.strip(s,true)+(top||bottom?plate(q,0,top?0:105,128,23):''):
   slab(s)+frame(top?q:bottom?d:s)
  if(has('planter'))return side?f.boards(has('soul')?d:h):slab(has('soul')?d:h)
  if(folder('plants')){
   if(has('block'))return f.strip(has('squash')?o:has('honey')?l:b,true)
   if(has('cane'))return repeat(3,i=>plate(l,22+34*i,11+i*9,20,116-i*9))
   const flower=has('rose')?j:has('peony')?m:has('sunflower')?b:has('lilac')?v:has('berries')?a:null
   return rot(has('_vine_vine')?180:0,f.sprig(has('twisting')?t:has('weeping')?j:l,flower))
  }
  if(has('pulley'))return rot(has('_f')?90:0,top?port(h,b):f.boards(h)+
   (has('chain')?f.link(s):has('rope')?plate(b,51,0,26,128):f.wheel(h)))
  if(has('raked'))return has('curved')?slab(s)+repeat(5,i=>ring(s,0,0,.5+i*.62)):f.strip(s)
  if(has('rope'))return f.strip(h,true)+(has('knot')?plate(b,0,64-index*2,128,4*index):'')
  if(has('sack'))return f.cushion(bottom?b:h)+(has('open')?ring(d):has('closed')?gem(b,64,64,1.45):'')
  if(has('safe'))return side?f.strip(s):bottom?slab(d):has('open')?fill(d,1)+frame(s):slab(s)+small(f.dial(b),90)
  if(has('halite'))return top?slab(q):f.pave(q,'flagstone')
  if(has('salt_flower'))return bottom?plate(l,56,0,16,128):f.sprig(l,top?m:q)
  if(has('slidy')||has('soap'))return slab(has('soap')?e:t)
  if(has('speaker'))return bottom?slab(h):side?f.boards(h):slab(h)+f.grille(d)
  if(has('launcher'))return top?port(s,b):bottom?slab(s):f.strip(side?h:has('arm')?s:d)
  if(has('turn_table'))return top?port(h,d):bottom?slab(h):f.boards(h)+small(rune(on?j:q,has('right')?'arrow':'back'))
  if(has('wicker'))return top?slab(h):f.pave(h,'basket_weave_paving')
  throw Error(key)
 }
}

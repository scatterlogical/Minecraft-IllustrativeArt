module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const pine=f.ramp('236644'),colors=[j,b,t,v,l,u,m,o,q,s]
 const wood=f.palette({...f.timber,pine:'b67b4c',aged_pine:'845536',weathered_pine:'717461',exposed_pine:'94603b'})
 const bow=c=>path(c,3,'M60 48L16 10 5 58 44 66 17 111 46 104 59 121 66 68 90 117 97 96 121 102 82 62 121 55 109 8Z',5)+
  path(c,5,'M19 25L50 50 16 38Z M78 50L106 20 104 35Z')+gem(c,64,56,1.54)
 const bulbs=(mix,size=1,phase=0,color=q)=>repeat(4,i=>{
  const x=16+i*32,y=42+(i%2)*14
  return plate(d,x-5,31,10,y-19)+round(mix?colors[(i+phase)%6]:color,x,y+18,.27*size)+gem(q,x-3,y+14,.28)
 })
 const wreath=(lights,mix)=>spin(12,leaf(pine,66,25,79,.83)+leaf(l,66,33,55,.66))+
  spin(6,round(lights?q:j,64,23,.17))+(mix?spin(4,gem(b,81,28,.63)):'')+place(39,69,50,bow(j))
 const tree=()=>plate(h,54,92,20,32)+path(pine,3,'M64 9L29 55H39L16 82H27L6 107H122L102 82H113L90 55H99Z',5)+
  line(l,'M31 81L83 63M45 51L77 39',4)
 const cookie=shape=>path(o,3,shape,6)+gem(q,62,54,.51)+gem(q,62,71,.51)
 const mug=c=>ring(q,95,66,.59)+plate(q,10,32,84,82,14)+plate(c,16,28,73,19,8)+place(29,51,46,rune(c,'frost'))
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const mix=has('multi'),lit=has('light'),ink=f.hueFor(n,j)
  if(has('mantel'))return f.board(wood(n,h),5,30,118,35)+repeat(2,i=>plate(wood(n,h),15+i*75,65,23,34))
  if(has('door'))return plate(wood(n.split('_wreath')[0]),27,5,74,118)+plate(d,34,12,60,60)+
   place(30,8,68,wreath(lit,mix))+gem(b,88,85,.5)
  if(has('present')){
   const paper=colors[index%10],ribbon=index>10?q:b
   if(item)return f.box(j)+plate(b,55,23,19,87)+place(37,3,54,bow(b))
   return f.cushion(paper)+plate(ribbon,0,49,128,26)+plate(ribbon,51,0,26,128)+
    small(bow(index>10?j:pine),has('stocking')?56:84)
  }
  if(folder('overlay'))return spin(6,gem(mix?j:q,64,23,.65))
  if(has('wreath'))return wreath(lit||has('white'),mix)
  if(folder('leaves')||has('holly_leaves')||has('holly_full')){
   if(has('log'))return f.strip(h,true)+plate(q,0,0,128,19)
   const greens=(has('full')?fill(pine,2):'')+f.canopy(has('tree')?l:pine)
   return (has('layer')?'':greens)+(has('snowy')?f.alpha(.69,f.canopy(q)):'')+
    (lit||has('layer')?bulbs(mix,has('large')?1.35:1):has('holly')?spin(4,gem(j,36,30,.65)):'')
  }
  if(has('bow')&&!has('bowl'))return bow(ink)
  if(has('berry_string'))return small(line(h,'M11 27Q49 136 117 29',4)+
   repeat(7,i=>gem(j,13+i*17,35+45*Math.sin(i*Math.PI/6),.75)),111)
  if(has('garland')||has('layer')||has('berry_string')){
   const angle=has('diag')?45:has('vert')?90:0
   const trim=repeat(7,i=>leaf(pine,i*19,66,36,.75)+leaf(l,i*19,61,121,.61))
   const chain=(has('layer')?'':trim)+(lit||mix||has('layer')?bulbs(mix):repeat(4,i=>gem(j,13+i*32,61,.66)))
   return rot(angle,(item?small(chain,90):chain)+(has('corner')?rot(has('right')?90:-90,small(chain,86)):''))
  }
  if(folder('lights')||lit||has('wire')||has('bulbs')){
   if(item&&has('wire'))return f.spool(ink)
   const phase=Number(n.match(/multi_?(\d)/)?.[1]||0)
   const wire=plate(has('white')?q:pine,0,29,128,has('mini')?5:10)
   const group=wire+(has('wire')?'':bulbs(mix,has('mini')?.65:has('icicle')?1.3:1,phase,ink))
   if(item&&has('bulbs'))return rot(-15,small(group,106))
   if(item)return rot(-24,small(group,94)+place(17,49,94,group)+(has('twinkling')?f.spark(b,80,35,.59):''))
   return rot(has('vertical')?90:has('diag')?45:has('top')?180:0,group)
  }
  if(has('ornament'))return plate(b,51,8,26,24)+round(has('metal')?s:ink,64,72,1.04)+small(rune(q,'frost'),59)
  if(has('santa_hat'))return f.cap(ink)+plate(q,12,83,95,23,9)+round(q,108,29,.32)
  if(has('sweater'))return f.chest(ink)+small(rune(q,'frost'),54)
  if(has('slippers'))return f.boot(has('snow')?q:has('santa')?j:h)+gem(j,86,79,.7)
  if(has('pants'))return f.legs(has('plaid')?j:pine)
  if(has('ears'))return leaf(h,54,99,-29,1.8)+leaf(h,74,99,29,1.8)+small(bow(j),38)
  if(has('christmas_cookie_tree'))return cookie('M64 7L16 83H47V117H81V83H112Z')
  if(has('christmas_cookie_stocking'))return cookie('M30 9H83V70H111V110H30Z')
  if(has('stocking'))return f.boot(j)+plate(q,24,12,67,24)
  if(has('mitten'))return cookie('M36 113L21 69 6 48 19 36 33 49 39 17 68 7 98 24 108 62 90 114Z')
  if(has('tree')||has('tiny'))return tree()+(has('tiny')?'':place(46,0,36,rune(b,'star'))+
   spin(3,gem(has('white')?q:j,64,92,.77)))
  if(has('gingerbread_cookie'))return cookie('M47 40L39 20 54 6H75L87 23 79 40 117 37 121 56 84 69 103 108 80 119 '+
   '63 92 46 119 24 107 40 68 8 58 10 36Z')
  if(has('candy_cane'))return small(rot(24,line(q,'M45 118V35Q45 1 77 9Q108 16 96 45',20)+
   repeat(4,i=>line(j,'M38 '+(38+i*22)+'l15 -7',6))),103)
  if(has('star'))return rune(b,'star')
  if(has('dreidel'))return f.strip(ink,true)
  if(folder('dreidel'))return f.boards(h)+small(rune(q,{share:'twin',all:'yes',none:'no',half:'down'}[n]))
  if(has('lamp'))return f.switcher(d,has('_on')?b:s)
  if(has('log'))return (has('inside')?slab(h):f.strip(h,true))+small(f.fire(has('burning')?a:d))
  if(has('disc'))return f.disc(index===1?j:pine)
  if(has('manual'))return f.book(j)+small(rune(q,'frost'),47)
  if(has('template'))return f.seal(d,f.jewel(has('diamond')?t:s))
  if(has('ground'))return f.dust(b)
  if(has('seeds'))return f.dust(has('mint')?l:o)
  if(has('holly')||has('greenery')||has('poinsettia'))return small(f.sprig(pine,j),109)
  if(has('leaf'))return leaf(t,41,108,28,2.32)
  if(has('bottle')||has('extract'))return f.flask(has('extract')?j:t)
  if(has('mint_cocoa')||has('cocoa')||has('beer')||has('nog')||has('mug')||has('cider')){
   return mug(has('mint')?t:has('cocoa')?h:has('nog')?q:has('cider')?o:has('glass')?e:ink)
  }
  if(has('gingerbread_dough'))return plate(o,12,32,103,67,17)+gem(b,51,53,.6)+gem(h,89,67,.64)
  if(has('rugelach'))return rot(-24,path(o,3,'M7 44L36 22 114 42 96 99 31 88Z',5)+
   repeat(3,i=>plate(b,30+23*i,33+i*3,12,58,4)))
  if(has('latke'))return round(b,64,64,1.06)+spin(7,line(o,'M55 23L73 33',4))
  if(has('gingerbread'))return f.pave(o,index===1?'square_paving':index===2?'running_bond':'flagstone')
  if(folder('pie')||has('cake')||has('pie')||has('pudding')){
   if(item)return f.box(has('pie')?a:h)+plate(q,28,33,72,17)+gem(j,65,26,.73)
   return fill(has('pudding')?h:has('pumpkin')?a:o,3)+repeat(14,i=>gem(has('fruit')?j:b,9+i*37%111,10+i*21%106,.42))+
    (has('side')?plate(q,0,0,128,36):has('top')?f.frame(q):'')
  }
  if(has('ham')||has('dinner'))return rot(38,plate(q,53,6,22,108)+round(has('cooked')?h:has('ham')?m:o,64,54,1))
  if(has('berries'))return spin(5,gem(j,64,38,1))+leaf(l,64,44,53)
  if(has('apple')||has('beetroot'))return round(has('beet')?v:j,64,76,1.03)+leaf(l,60,40,58,1.24)
  if(has('corn')||has('carrot')||has('wheat'))return rot(38,plate(has('corn')?b:o,45,12,38,102,17)+
   repeat(5,i=>plate(h,46,29+14*i,36,4))+leaf(l,61,114,31,1.52))
  if(has('potato')||has('latke')||has('dough')||has('root')||has('rugelach'))
   return f.part(has('sweet')?o:has('root')?h:has('dough')?q:b,'raw')
  if(has('fudge'))return f.box(h)
  if(has('icing'))return f.jar(q)
  if(has('roof'))return item?f.part(j,'plate'):f.pave(j,'running_bond')
  if(has('bamboo'))return f.boards(b)
  if(has('wool')||has('mkeka'))return f.cushion(ink)
  if(has('platter')||has('metal')||has('concrete'))return slab(has('metal')?s:has('platter')?q:ink)
  if(has('cobble'))return f.pave(s,'flagstone')
  if(has('snow'))return fill(q,5)
  if(has('torch'))return f.candle(h)
  throw Error(key)
 }
}

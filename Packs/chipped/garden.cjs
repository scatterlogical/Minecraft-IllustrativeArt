// Crossed plants sit on the lower edge of the sprite. Lily pads use a top-down view.
module.exports=f=>{
 const {at,rot,repeat,spin,gem,path,ramp,mirror,plate,match,group}=f
 const {h,d,q,b,t,l,r,v,a}=f.c
 const colors={brown_mushroom:'ae7051',red_mushroom:'e54234',warped_fungus:'14b8aa',crimson_fungus:'be2952'}
 const sizes={bolby:[4,79],bushy:[8,72],corny:[5,94],corrupted:[7,55],creeping:[7,34],crusted:[6,64],
  fired:[5,81],flimsy:[3,64],grizly:[6,89],large:[5,109],weeds:[8,98],seeded:[6,68],short:[4,38],
  shroomy:[4,70],tall_shroomy:[4,110],thin:[3,91],tubed:[5,76],warty:[6,79],wide:[8,56],
  budding:[4,72],bloom:[5,91],bramble:[8,76],bud:[3,73],bulb:[4,68],floret:[5,62],
  small:[3,45],sprouting:[4,56],wilted:[3,49],bloomed:[5,91],flowering:[3,87],half_grown:[4,51],
  lily:[4,77],mangled:[6,71],overgrown:[8,101],stem:[3,111],wiggly:[4,89],young:[3,47]}
 const petal=m=>path(m,3,'M0 1L-10 -10 -6 -25 1 -32 9 -21 8 -9Z',2)+path(m,5,'M0 -1L-5 -20 0 -28Z')
 const bloom=(x,y,size,m)=>at(x,y,repeat(7,i=>rot(i*360/7,petal(m),0,0))+gem(b,0,0,.72),size)
 return (kind,name)=>{
  const has=part=>name.includes(part)
  if(colors[kind]){
   const cap=ramp(colors[kind]),spots=has('fungus')?a:q,stem=has('fungus')?v:ramp('e6c69d')
   const mushroom=(x,scale,lean)=>{
    const stipe=path(stem,3,'M-19 0L-12 -43 -16 -76H12L9 -53 19 0Z',4)+
     path(stem,5,'M-12 -4L-7 -47 -10 -63H-2L-4 -11Z')+path(stem,1,'M-12 -49L12 -44 12 -76H-15Z')
    const outline=has('umbrella')?'M-60 0L-38 -19 -7 -42 8 -42 42 -15 60 0 13 7 -28 5Z':
     has('hooded')?'M-42 17L-34 -22 -6 -55 14 -48 41 -12 47 12 0 0Z':
     has('wicked')?'M-52 9L-29 -20 -26 -57 7 -37 24 -42 39 -11 55 0 6 6Z':
     has('franken')?'M-49 0L-48 -37 31 -42 48 -28 47 2 0 9Z':
     'M-51 0L-46 -22 -24 -43 11 -48 37 -36 52 -7 42 3 0 9Z'
    const hat=path(cap,3,outline,4)+path(cap,1,'M-43 -4L0 0 37 -9 42 -3 4 5Z')+
     path(cap,4,'M-27 -15L-6 -34 11 -33 -5 -27Z')+
     (has('franken')?path(d,2,'M-31 -24H31V-19H-31Z M-15 -30H-10V-13H-15Z M5 -32H10V-12H5Z'):
      gem(spots,13,-20,.42)+gem(spots,-18,-11,.29))
    const short=has('button')||has('bulb')
    return at(x,128,group('scale(1 '+(short?.76:1)+')',stipe)+
     at(0,short?-42:-64,hat,has('bulbed')?.73:1,lean),scale)
   }
   if(has('bushel')||has('cluster')||has('trio')||has('double')){
    const n=has('bushel')?6:has('clustered')?5:has('cluster')?4:has('trio')?3:2
    return repeat(n,i=>mushroom(33+i*62/(n-1),(.53+.13*(i%2))*(n>3?.73:1),i%2?8:-8))
   }
   return mushroom(64,has('micro')?.33:has('mini')?.55:has('button')?.66:.97,has('bulbed')?-9:0)
  }
  if(kind==='lily_pad'){
   const m=ramp(has('dark')?'296649':has('light')?'92c952':'5d9f39')
   const outline=has('leaf')?'M-5 -55L31 -35 42 0 27 36 -8 55 -41 13 -37 -26Z':
    has('paddle')?'M-30 -54H29L49 -18 21 19 6 23 5 56H-6L-9 23 -44 -7Z':
    has('broken')?'M-51 -15L-20 -51 2 -46 -7 -13 24 -35 51 -6 33 31 1 22 -24 49 -49 22Z':
    has('pacman')?'M52 -31L0 0 49 32 13 54 -31 45 -55 3 -39 -38 3 -56Z':
    'M-54 -16L-30 -48 9 -56 43 -34 55 6 32 43 3 52 0 0 -19 47 -48 22Z'
   const pad=path(m,3,outline,4)+path(m,4,'M-30 -15L-16 -33 8 -42 -10 -28Z')+
    path(m,1,'M-20 -20L-4 -5 0 -32 3 -4 18 -15 0 5Z')+
    (has('rough')?repeat(9,i=>gem(m,-30+i*17%61,-25+i*31%48,.29)):'')
   if(has('micro'))return at(35,38,pad,.49)+at(88,82,pad,.57,40)+at(34,95,pad,.36,-60)
   return at(64,64,pad,has('large')?1.09:has('smol')?.56:.92)+(has('flower')?bloom(65,61,has('big')?1.4:.72,q):'')
  }
  if(kind==='mangrove_roots'){
   const m=has('blue')?t:has('crimson')?r:has('muddy')?d:h
   const root=path(m,3,'M3 -4H16L22 31 9 72 23 132H7L-3 70 11 28Z',3)+path(m,4,'M7 0L17 32 5 67 13 33Z')
   const row=repeat(has('thin')?3:4,i=>at(i*32,0,root))
   const net=row+mirror(128,at(10,0,rot(180,row)))
   return (has('top')?row+rot(90,row):net)+(has('flowery')?bloom(60,52,.7,q):
    has('leafy')||has('lush')?repeat(has('lush')?19:9,i=>at(9+i*37%114,18+i*23%99,petal(l),.67,i*87)):'')
  }
  if(kind.startsWith('special')){
   const m=has('soul')?t:a,w=has('wide')?108:has('tall')?49:86
   const lamp=plate(m,-w/2,1,w,80,12)+gem(q,0,43,1.32)
   const halo='<circle cx="0" cy="43" r="36" fill="none" stroke="#'+m[4]+'" stroke-width="18"/>'
   return at(64,29,plate(d,-15,-24,30,30,7)+plate(b,-8,-18,16,14,3)+(has('donut')?halo:lamp)+
    plate(d,-w/2-4,-4,w+8,13,4)+plate(d,-w/2-4,78,w+8,13,4))
  }
  const [count,height]=sizes[has('small')?'small':has('wilted')?'wilted':match(sizes,name)]
  const m=has('crimson')?r:has('corrupted')?v:t
  return repeat(count,i=>{
   const tall=height-i*17%31,lean=(i-(count-1)/2)*26/count
   const tip=has('flowered')?bloom(0,0,.53,q):
    has('bulb')||has('bolby')?gem(a,0,0,.68):has('shroomy')?plate(r,-15,-6,30,15,6):
    /bloom|flower|floret|lily/.test(name)?bloom(0,0,.5,has('lily')?q:b):
    /seeded|warty|corny|fired|bud/.test(name)?gem(has('fired')?a:b,0,0,.49):at(0,0,petal(m),.55)
   const shoot=path(m,3,'M-6 0L-2 -34 -6 -68 -2 -100H5L3 -65 9 -32 6 0Z',2)+path(m,4,'M0 -8L0 -84 4 -28Z')
   return at(30+i*68/(count-1),128,group('scale(1 '+tall/100+')',shoot)+at(0,-tall,tip)+
    at(0,-tall*.28,petal(m),.7,i%2?48:-48),1,lean)
  })
 }
}

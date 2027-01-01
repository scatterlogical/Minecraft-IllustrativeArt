const rails=require('./rails.cjs')
// Chipped numbers its connected faces from zero. Unnumbered names are the standalone faces.
module.exports=f=>{
 const {rock,ramp,repeat,fill,plate,at,rot,group,mirror,gem,path,paint,frame,ring,alpha,ashlar,pave,
  repeatGrid,spin,four,mark,heart,eye,place,pin}=f
 const tones={...rock,dripstone_block:'917162',amethyst_block:'986fd2',
  ancient_debris:'74493e',basalt:'565765',blue_ice:'659ee7',
  borderless_bricks:'bb6951',bricks:'a45b48',clay:'98a2b6',coal_block:'39343e',crying_obsidian:'513080',
  end_stone:'dedea1',gilded_blackstone:'56414a',ice:'9cc8f3',lapis_block:'2e58a2',lodestone:'858090',
  magma_block:'923b24',mossy_stone_bricks:'777956',mud:'474044',mud_bricks:'805943',nether_bricks:'522737',
  netherrack:'733536',obsidian:'342747',packed_ice:'7ca8dd',packed_mud:'94745c',prismarine:'5aaba7',
  purpur_block:'ac79a5',quartz_block:'eee6dd',raw_copper_block:'af7558',raw_gold_block:'d79532',
  raw_iron_block:'bb9881',red_nether_bricks:'8f292e',redstone_block:'b02623',snow_block:'e1f1f0'}
 return (material,style,id)=>{
  if(!tones[material])throw Error(material)
  const m=ramp(tones[material])
  const has=fragment=>style.includes(fragment)
  const base=fill(m,3)
  const cut=(x,y,w,h,i=1)=>ashlar(m,x,y,w,h,i)
  const face=base+cut(0,0,128,128)
  const trim=(size=11)=>{
   return rails(f,m,size,id,style,material)
  }
  const rough=repeat(17,i=>at(6+i*47%115,8+i*71%111,path(m,i%3?2:4,'M-4 3L1 -3 8 0 3 1Z')))
  const crack=path(m,0,'M23 0H32L38 21 59 38 55 64 85 82 78 105 94 128H88L72 109 76 86 49 68 52 40 33 24Z')
  const relief=plate(m,13,13,102,102,10,true)+plate(m,21,21,86,86,7)
  const pattern=kind=>pave(m,kind)
  const scale=(count,body)=>repeatGrid(count,count,i=>at(0,0,body,1/count))
  const horn=path(m,2,'M12 8L52 29 38 45 15 30Z',3)
  const curl=f.scroll(m)
  const expressions={
   angry:'M21 34L56 46V60L21 50Z M107 34L72 46V60L107 50Z M33 99L52 78H78L95 99 75 91H53Z',
   glad:'M18 65L40 34 57 62 40 53Z M72 63L88 34 110 65 89 52Z M26 76L64 89 102 76 81 103H47Z',
   sad:'M20 50L55 34V49L20 62Z M108 50L73 34V49L108 62Z M29 102L47 78H81L99 102 77 92H51Z',
   crying:'M19 42H54V57H39V86H26V57H19Z M74 42H109V57H101V86H88V57H74Z M45 98L54 74H74L83 98Z',
   duh:'M22 34H50V62H22Z M75 39H99V58H75Z M45 99L50 78 90 72 87 91Z',
   unamused:'M18 45H55V57H18Z M73 45H110V57H73Z M32 80H96V92H32Z',
   creeper:'M19 24H52V57H19Z M76 24H109V57H76Z M48 57H80V73H95V107H75V96H53V107H33V73H48Z'
  }
  function draw(){
   const expression=expressions[style.split('_')[0]]
   if(expression)return face+path(m,1,expression,3)
   if(has('spider'))return face+spin(8,path(m,1,'M60 55L51 33 62 11 57 34 67 48Z'))+ring(m,64,64,.8)
   if(style==='granite_X') {
    const granite=ramp('a36754')
    return fill(granite,3)+alpha(.26,rough)+trim(13)
   }
   if(style==='hard_X')return pattern('square_paving')+trim(7)
   if(style==='scaly_X')return pattern('diamond_paving')+trim(8)
   if(has('common_textures')){
    const alternate=['basalt','blackstone','bricks','crying_obsidian','gilded_blackstone','magma_block']
    const shaft=alternate.includes(material)?2:['mud','packed_mud','mud_bricks'].includes(material)?1:3
    if(id===shaft)return f.column(m[3],'simple_X_pillar',2)
    return base+alpha(.26,rough)+trim(6)
   }
   if(style==='bordered_X'){
    const inset=path(m,2,'M0 64L64 0 128 64 64 128ZM13 64L64 115 115 64 64 13Z')
    const facet=path(m,4,'M13 64L64 13 85 34 64 23Z M64 115L115 64 103 87Z')
    return base+inset+facet+alpha(.33,rough)+trim(13)
   }
   if(has('bordered'))return base+(has('brick')?scale(has('tiny')?2:1,pattern('running_bond')):
    has('tiled')?pattern('square_paving'):cut(0,0,128,128))+trim(13)
   if(style.endsWith('_pillar'))return f.column(m[3],style,id)
   if(has('pillar')&&!has('bricks')||has('column')){
    const inset=has('cut')||has('fine')||has('carved')
    const ribs=has('fine')?8:has('simple')?2:has('smooth')?3:has('fancy')?6:4
    const flutes=repeat(ribs,i=>plate(m,128/ribs*i,0,128/ribs,128,4,inset))
    const cap=plate(m,0,0,128,15,3)+plate(m,0,15,128,7,2)
    if(has('top')||id===1&&has('pillar'))return face+relief+ring(m,64,64,1.12)
    const detail=has('symbolic')?gem(m,64,64,2):has('ornate')?spin(4,gem(m,64,34,.8))
     :has('curly')?curl:has('tiled')?pattern('square_paving'):''
    return base+flutes+detail+(has('column')?trim(7):id===3?rot(180,cap):id===0?cap:'')
   }
   if(has('massive')){
    const large=cut(0,0,128,64,2)+cut(-64,64,128,64,1)+cut(64,64,128,64,1)
    return id<0?large:at(id%2?-128:0,id>=2?-128:0,large,2)
   }
   if(has('arrow'))return face+f.arrow(m,64,64,1.81,-90)
   if(has('button'))return face+plate(m,31,43,66,42,6)
   if(has('centered'))return face+ring(m,64,64,.86)
   if(has('fancy_chiseled'))return face+relief+four(horn)
   if(has('chiseled'))return face+relief+gem(m,64,64,1.22)
   if(has('horned'))return face+horn+mirror(128,horn)
   if(has('keyhole'))return face+path(m,0,'M43 43L63 20 86 43 73 59 84 106H43L54 59Z')
   if(has('leaning')||has('angled'))return base+rot(45,scale(2,pattern('running_bond')))+four(horn)
   if(has('loreful'))return face+eye(m)+horn
   if(has('pancake'))return base+repeat(6,i=>cut(0,i*21,128,22,i))
   if(has('panelled'))return base+repeatGrid(2,2,i=>plate(m,0,0,64,64,5,true))+(has('rough')?rough:'')
   if(has('quad'))return scale(2,face)
   if(has('rune'))return face+curl+frame(m)
   if(has('sigil'))return face+spin(has('large')?7:5,horn)
   if(has('symbol'))return face+mark(m,'info')
   if(has('scaly'))return pattern('diamond_paving')
   if(has('crunched'))return pattern('flagstone')+rough
   if(has('diamond_X_bricks'))return pattern('running_bond')+gem(m,64,64,1.32)
   if(has('double_X_bricks'))return base+repeat(2,i=>cut(0,64*i,128,64,i))
   if(has('tiled_X_bricks'))return pattern('square_paving')
   if(has('tiny_layered'))return scale(2,pattern(has('slabs')?'basket_weave_paving':'running_bond'))
   if(has('tiny'))return scale(2,pattern('square_paving'))
   if(has('vertical_disordered'))return rot(90,pattern('flagstone'))
   if(has('disordered'))return pattern('flagstone')+crack
   if(has('cracked_flat'))return base+repeatGrid(2,2,i=>cut(0,0,64,64,i))+crack
   if(has('cracked'))return pattern(has('tiles')?'square_paving':'running_bond')+crack
   if(has('edged'))return pattern('running_bond')+trim(10)
   if(has('rounded'))return base+repeatGrid(2,3,()=>plate(m,1,1,62,41,12))
   if(has('stacked'))return base+repeatGrid(2,4,i=>cut(0,0,64,32,i))
   if(has('small'))return scale(2,pattern('running_bond'))+trim(4)
   if(has('offset'))return rot(180,pattern('running_bond'))
   if(has('etched'))return pattern('running_bond')+spin(4,gem(m,64,29,.63))
   if(has('pillar_bricks')||has('pillar_X_bricks'))return rot(90,pattern('running_bond'))
   if(has('brick'))return pattern('running_bond')+(has('layed')?rough:'')
   if(has('scales')||has('scaly'))return pattern('honeycomb_paving')
   if(has('runic'))return face+curl+four(horn)
   if(has('inscribed'))return face+repeatGrid(2,2,i=>at(0,0,rot(i*90,curl),.5))
   if(has('spiral'))return face+curl
   if(has('overlapping'))return pattern('basket_weave_paving')+trim(5)
   if(has('mini'))return scale(2,pattern('diamond_paving'))
   if(has('checkered'))return repeatGrid(4,4,i=>fill(m,(i+Math.floor(i/4))%2?3:2,0,0,32,32))
   if(has('flat'))return pattern('square_paving')
   if(has('tiled'))return pattern('clover_paving')
   if(has('inlayed'))return face+relief+(has('double')?ring(m,64,64,1.13):has('thick')?trim(19):
    has('smooth')?plate(m,28,28,72,72,7):four(gem(m,64,30,.61)))
   if(has('vertical_cut'))return base+repeat(4,i=>cut(i*32,0,32,128,i))
   if(has('weathered')||has('eroded'))return face+rough+crack
   if(has('rough'))return face+rough
   if(has('cobbled'))return pattern('flagstone')
   if(has('polished'))return face+path(m,4,'M8 79L81 7H100L8 96Z M16 105L100 16 83 44Z')+trim(4)
   if(has('sanded'))return base+rough
   if(has('trodden'))return pattern('flagstone')+rough
   if(has('prismal'))return pattern('crystal_floor')
   if(has('loded'))return face+spin(8,gem(m,64,24,.68))+ring(m,64,64,.89)
   if(has('engraved'))return face+spin(4,horn)+gem(m,64,64,1)
   if(has('blank'))return face+(has('cut')?plate(m,17,17,94,94,3,true):relief)
   if(has('watching')||has('eye'))return face+eye(m)
   if(has('heart'))return face+place(20,20,88,heart(m))
   if(has('ring'))return face+ring(m,64,64,has('wider')?1.54:1.13)
   if(has('star'))return face+mark(m,'star')
   if(has('diamond'))return face+gem(m,64,64,2.4)
   if(has('carved'))return face+four(path(m,1,'M14 14L60 25 22 48Z'))+gem(m,64,64,1.2)
   if(material==='gilded_blackstone'){
    if(has('ancient'))return face+relief+ring(m,64,64,1.1)
    if(has('chunky'))return pattern('flagstone')
    if(has('reinforced'))return face+trim(12)+four(pin(12,12,1.2))
    if(has('special'))return face+relief+spin(6,gem(f.c.b,64,37,.71))
   }
   if(material==='lodestone'&&has('dot'))return face+gem(m,64,64,1.15)
   if(material==='lodestone'&&has('sea_lantern'))return face+relief+gem(f.c.t,64,64,1.84)
   if(has('smooth'))return face
   if(has('placed'))return pattern('running_bond')
   if(has('fancy'))return face+relief+curl
   throw Error('No masonry composition '+material+' '+style)
  }
  const art=draw()
  if(material==='gilded_blackstone'||material==='magma_block'||material==='crying_obsidian'){
   const accent=material==='crying_obsidian'?f.c.v:material==='magma_block'?f.c.a:f.c.b
   return art+repeat(7,i=>gem(accent,7+i*47%114,5+i*31%116,.27))
  }
  return art
 }
}

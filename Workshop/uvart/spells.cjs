const {at,scale,path,rect,mix,repeat}=require('../surface.cjs')
const {cut,runs,outline,pigment,stroke,turn,fade,rune,ink,ivory}=require('./materials.cjs')
const letters=[
 'M1 1V15M1 7L9 1M1 10L9 4','M1 15V1L9 15','M1 1V15M1 3L9 8 1 13','M1 15V1L9 4M1 4L9 7',
 'M1 15V1L8 5 1 9 9 15','M9 1L1 8 9 15','M1 1L9 15M9 1L1 15','M1 15V1L9 5 1 9',
 'M1 1V15M9 1V15M1 5L9 11M1 7L9 13','M1 1V15M1 4L9 12','M5 1V15','M9 1L2 7 8 10 2 15',
 'M1 13L4 15V1L9 3','M1 15V1L5 4 9 1M1 15L5 12 9 15','M5 15V1M1 1L5 5 9 1','M9 1L1 7 9 10 1 15',
 'M5 15V1M1 5L5 1 9 5','M1 15V1L8 5 1 8 8 11 1 15','M1 15V1L5 5 9 1V15','M1 15V1L9 6M9 15V1L1 6',
 'M1 15V1L9 6','M5 1L1 8 5 15 9 8ZM2 8H8','M1 15L9 5 5 1 1 5 9 15','M1 1V15L9 1V15Z'
]
const emblems={
 air:'M2 10H14L8 2ZM3 8H13',base:'M2 12H14L8 2ZM4 9H12',binding:'M3 5L6 2 14 10 11 13ZM3 10L10 3',
 bloodlight:'M8 1Q0 10 8 13Q16 10 8 1ZM4 6H12',bounce:'M2 4L8 10 14 4M3 12H13',
 collection:'M2 4L5 10H11L14 4M8 1V7M6 5L8 7 10 5',default:'M5 4H11L13 8 8 13 3 8Z',
 deflection:'M1 7H8L5 4M5 10L8 7M10 3V10L13 13',divination:'M1 8Q8 -1 15 8Q8 17 1 8ZM8 6L6 8 8 10 10 8Z',
 elevator:'M3 7L8 2 13 7M3 12L8 7 13 12',endersever:'M3 12L13 2M2 6H6V2M10 12V8H14',
 fastminer:'M4 2Q10 2 13 8M10 4L3 12M8 12L13 7',fountain:'M8 13V6Q8 0 3 5M8 11Q10 3 14 7',
 freeze:'M8 2V14M2 8H14M4 4L12 12M4 12L12 4',furnace:'M3 3H13V12H3ZM5 12V8H11V12',
 growth:'M8 13V7L3 3 4 8H8L13 2 12 8H8',holding:'M3 4H13V12H3ZM3 7H13M8 7V9',
 imprisonment:'M3 3H13V13H3ZM6 3V13M10 3V13',lava:'M4 12L1 6 6 8 8 2 11 8 14 6 11 12Z',
 light:'M8 1L10 6 15 8 10 10 8 15 6 10 1 8 6 6Z',liquifiedexperience:'M2 6Q8 12 14 6M3 10Q8 15 13 10M8 2V7',
 magnetism:'M3 3V9L6 13H10L13 9V3H10V9H6V3Z',miner:'M3 2Q11 1 14 9M10 4L3 12',
 moon:'M10 2Q4 8 13 12Q4 15 3 8Q3 2 10 2Z',movement:'M2 4L7 8 2 12M8 4L13 8 8 12',
 phantombridge:'M2 5H14M2 12Q8 1 14 12',rain:'M5 2L2 7M9 3L5 12M13 5L10 13',
 repulsion:'M8 2L2 8 8 14M8 8H14M12 5L15 8 12 11',sight:'M1 8L8 3 15 8 8 13ZM8 5V11',
 signal:'M8 12V9M5 9Q8 6 11 9M2 6Q8 0 14 6',spike:'M1 12L4 4 6 12 8 2 10 12 12 4 15 12Z',
 spiritsiphon:'M8 13V7M4 9L8 13 12 9M2 5L8 2 14 5',sun:'M4 8L8 4 12 8 8 12ZM8 1V4M2 8H4M12 8H14M8 12V15',
 suppression:'M2 4H14M4 7L8 12 12 7',teleportation:'M2 8H14M5 5L2 8 5 11M11 5L14 8 11 11',
 teleposition:'M2 6H14L11 3M14 10H2L5 13',trigger:'M8 2V7L14 13H2L8 7M4 3H12',
 undertow:'M2 2L8 8 14 2M2 7L8 13 14 7',updraft:'M2 10L8 3 14 10M8 3V13',
 void:'M2 4H14L8 13ZM5 8H11',vortex:'M8 8L11 9 12 6 8 3 3 6 5 12 11 13 14 9',
 water:'M2 4L8 13 14 4ZM6 6H10',wip:'M3 3H13L3 13H13Z'
}
function sigil(name){
 const glyph=emblems[name.replace(/(array|sigil)$/,'')]
 if(!glyph)throw Error('Unknown glyph '+name)
 const white='#ffffff'
 return stroke('M8 .7A7.3 7.3 0 1 0 8 15.3A7.3 7.3 0 0 0 8 .7Z',white,1)+
  repeat(4,i=>at(8,8,turn(i*90,at(0,-6.8,rune(white,1.2)))))+
  at(2.1,2.1,scale(.74,.74,stroke(glyph,white,1.6)))
}
function fold(key,seed){
 const gate=key==='entity/gateway',growth=key.includes('_grow_'),portal=key.includes('abyss')
 const step=Number(key.slice(-1))||0
 const start=key.includes('soul')?'#48deff':key.endsWith('sigil')?'#ff852f':portal?'#702ee5':gate?'#6d5679':'#a640c8'
 const radius=growth?(step+1)/(portal?8:4):1
 return repeat(gate?9:1,i=>{
  const w=gate?.49:1,angle=(gate?i:step)*18
  const z=scale(w,1,turn(angle,scale(radius,radius,
   fade(.68,path(ink,'M0 -43A43 43 0 1 0 0 43A43 43 0 0 0 0 -43'))+
   repeat(9,j=>turn(40*j,path(start,'M0 -60Q-34 -26 0 -6Q-14 -22 0 -37L8 -29Z')+
    path(mix(start,ivory,.65),'M-1 -53L-11 -32 -5 -37Z')+at(5,-55,rune(ivory,3))))+
   at(0,0,rune(mix(start,'#ffffff',.55),12+seed%6)))))
  return at(64,64+i*128,z)
 })
}
function noise(count,seed){
 return repeat(count,frame=>at(0,frame*16,repeat(196,index=>{
  const level=Math.abs(Math.sin((index+1)*781+(frame+seed)*17)*1e4)%1
  return rect(index%14+1,Math.floor(index/14)+1,1,1,mix('#282131','#e6e6e6',level))
 })))
}
const palette=[
 ['#19132a','#267caa','#22609c','#243978','#237957','#43b74e','#78b652',
  '#9cca54','#ecce72','#fcfbeb','#91d5d3','#429ab9','#916d6f'],
 ['#251628','#dacca9','#bca689','#907663','#75614a','#5e4936','#483832',
  '#604030','#735442','#a18263','#d1ab7e','#916d53','#754f3f']
]
function globe(name,seed,id){
 const c=pigment(id),land=rampMap(name,c)
 const tile=path(mix(land[0],ink,.2),'M0 0H8V8H0Z')+path(land[0],'M0 .3H8V7L4 8 0 7Z')
 return [[8,0],[16,0],[0,8],[8,8],[16,8],[24,8]].map(([x,y],index)=>{
  const dots=repeat(3,i=>{
   const n=(seed+29*index+11*i)%41
   return at(.85+(n*29)%6,.8+(n*13)%6,rune(land[2],.3))
  })
  const continent=turn(((seed+index)%4)*90,at(-4,-4,
   path(land[1],'M1 1L4 2 6 .8 7 3 5 4 4 7 2 6 3 4 1 3Z')+
   path(land[2],'M1 1L4 2 6 .8 7 3 5 2 3 3 1 3Z')+
   path(land[3],'M4 3L5 6 2 5Z')))
  return at(x,y,tile+at(4,4,continent)+dots)
 }).join('')
}
function rampMap(name,c){
 if(name.endsWith('sepia'))return ['#d6c39a','#896545','#e5b974','#53363b']
 if(name.endsWith('moon'))return ['#74768e','#535267','#acb1c9','#414662']
 if(name.endsWith('sun'))return ['#f38b2f','#ffc83a','#fff4ad','#d45132']
 if(name.endsWith('world'))return ['#2672a5','#4ab557','#d4c770','#327652']
 return [mix(c,'#265a93',.42),mix(c,'#73b64b',.48),mix(c,ivory,.6),mix(c,ink,.42)]
}
module.exports=(key,kind,w,h,data,seed)=>{
 const name=key.split('/').pop()
 if(kind==='sigil'){
  const dots=name.endsWith('sigil')?repeat(4,i=>at(8,8,turn(i*90,at(4,4,rune('#ffffff',.75))))):''
  return scale(w/16,h/16,sigil(name)+dots)
 }
 if(kind==='rune')return at(1,0,scale((w-2)/10,h/16,stroke(letters[Number(name)],'#ffffff',1.45)))
 if(kind==='portal')return scale(w/128,w/128,fold(key,seed))
 if(kind==='screen')return repeat(9,i=>at(0,32*i,
  fade(.52,rect(2,1,28,28,'#54bfc6'))+at(4,3,scale(1.5,1.5,sigil(i%2?'signal':'magnetism')))+
  rect(2,2+i*3,28,2,'#cbfcf9')))
 if(kind==='noise')return w===16?noise(8,seed):scale(w/14,h/14,at(-1,-1,noise(1,seed)))
 if(kind==='palette')return palette[Number(name==='sepia')].map((c,i)=>rect(i,0,1,1,c)).join('')
 if(kind==='globe'){
  const d=outline(runs(data[1]))
  return cut('world',d,rect(0,0,w,h,pigment(data[0]))+scale(w/32,h/16,globe(name,seed,data[0])))
 }
 throw Error('Unknown UV effect '+key)
}

// Honey supers, landing ledges, cut comb and apiary tools.
module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {plate,fill,rot,board,boards,pin,repeat,gem,paint,at,neutral,path,place}=f
 const {b,s,a,d,q,h,e,y,v}=f.c
 const swatches={...f.timber,aspen:'e1bb83',grimwood:'604d67',river:'486858',rosewood:'ad5051',kousa:'a7855f',
  maple:'ce7851',wisteria:'9c7fad',yucca:'c48549',umbran:'513449',redwood:'a04c40',fir:'80563c',
  driftwood:'9e917c',willow:'928146',magic:'5192a5',snake_block:'78a348',mahogany:'813b37',jacaranda:'ce91cc',
  dead:'766e67',palm:'c6a364',hellbark:'452133',concrete:'bcbcbc',comb:'eda433'}
 const wing=path(e,4,'M57 61L28 48 17 18 38 8 55 22 65 57Z',4)+path(q,5,'M23 19L38 13 49 26 34 20Z')
 const bee=m=>wing+f.mirror(128,wing)+path(d,1,'M21 70L3 78 22 85Z',3)+plate(m,14,44,102,63,19)+
  repeat(2,i=>plate(d,33+i*25,45,14,61,4))+plate(d,89,58,14,21,6)+pin(94,63,.58)+path(d,1,'M88 88L108 85 99 94Z')
 const honey=paint(a,[[3,'M26 67H102L89 75V97L79 103 72 96V78H53L47 88 38 86 35 73Z',3],
  [5,'M41 75L46 78 42 84Z M77 78H83L78 95Z']])
 const hive=(m,part,wood)=>{
  const end=part.startsWith('end'),front=part.startsWith('front')
  const rails=repeat(2,i=>plate(m,0,i*111,128,17,3)+pin(9,8+111*i,.77)+pin(119,8+111*i,.77))
  const edge=plate(b,13,2,102,12,3)+pin(24,8,.72)+pin(104,8,.72)
  const angle=part.includes('right')?90:/back|down/.test(part)?180:part.includes('left')?270:0
  const linked=/right|left|back|down|up|end_front/.test(part)
  const badge=front?plate(d,21,51,86,20,8,true)+plate(m,15,70,98,9,3)+gem(b,64,33,.8):''
  const trim=(end?f.frame(m):rails)+(linked?rot(angle,edge):'')
  if(part==='honey')return honey
  if(part.endsWith('overlay'))return neutral(trim)
  const base=wood==='comb'?f.pave(m,'honeycomb_paving'):wood==='concrete'?f.ashlar(m,0,0,128,128):
   wood==='rainbow'?repeat(5,i=>board([v,e,b,f.c.l,f.c.j][i],0,i*26,128,26,i)):boards(m,5)
  return (end?rot(90,base):base)+trim+badge+(part.endsWith('_honey')?honey:'')
 }
 return key=>{
  const [type,kind,part,species,last]=key.split('/')
  if(type==='item'){
   if(kind==='iron_bee')return bee(s)
   if(kind==='all_bees')return place(0,0,83,bee(b))+place(43,45,84,bee(a))
   if(kind==='honey_bucket2')return f.bucket(s,a)
   if(kind==='honey_treat_type')return neutral(rot(31,plate(h,57,50,14,74)+
    repeat(4,i=>plate(a,32,7+i*15,64,17,7))))
   if(kind==='obsidian_shard')return rot(21,path(d,2,'M26 83L55 8 102 31 85 98 52 119Z',5)+
    path(v,2,'M55 13L44 87 84 94 62 76 98 33Z')+path(v,5,'M31 81L52 19 40 77Z'))
  }
  if(kind==='advanced_beehive'){
   if(last)return hive(f.ramp(swatches[species]),last,species)
   return hive(h,part.replace(/^oak_beehive_|^rainbow_eucalypsus_/,''),part.startsWith('rainbow')?'rainbow':'oak')
  }
  if(kind==='centrifuge')return fill(d,2)+f.frame(s)+f.flange(b)+f.gear(a,64,64,.85)
  if(kind==='cryo_stasis')return fill(s,3)+f.frame(d)+plate(e,19,15,90,98,9)+f.spin(6,plate(q,61,27,6,40))
  if(kind==='petrified_honey'){
   const m=f.color({...f.dyes,honey:'da8d18'},part)
   const cells=f.pave(m,'honeycomb_paving')
   return part.endsWith('top')?cells:part.endsWith('bottom')?cells+f.alpha(.35,fill(m,1)):
    cells+f.alpha(.57,repeat(4,i=>plate(m,5+i*32,-8,24,39+i%3*23,10)))
  }
  throw Error(key)
 }
}

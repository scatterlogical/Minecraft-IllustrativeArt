// The large symbol identifies the target. A smaller sign carries the operation or value.
const {glyph,group,trace}=require('../../Workshop/interface.cjs')
module.exports=f=>{
 const {plate,gem,place,rot,repeat,fill,arrow,ring,rune,at}=f
 const {d,s,q,t,b,u,j,l,v,e,m,h}=f.c
 const types={block:'box',entity:'person',inventory:'chest',audio:'music',effect:'explosion',empty:'frame',
  extradimensional:'infinity',fluid:'fluid',machine:'gear',network:'broadcast',redstone:'pulse',world:'world',
  fe:'energy',recipehandler:'book',temperature:'test_tube',weather:'world',energy:'battery',fluidstack:'bucket'}
 const colors={inventory:b,fe:b,energy:b,fluid:u,world:l,weather:e,redstone:j,entity:q,network:t,temperature:j,
  extradimensional:v,audio:m}
 const op={value:'info',block:'box',applicable:'check',canextract:'up',caninsert:'down',isempty:'frame',
  empty:'frame',isfull:'battery',full:'battery',nonempty:'plus',isnonempty:'plus',isprovider:'right',
  isreceiver:'left',canwork:'power',haswork:'check',isworker:'person',isworking:'gear',clock:'clock',
  high:'up',low:'down',nonlow:'plus',istemperature:'check',animal:'crop',entity:'person',isday:'rays',
  isnight:'star',item:'ingredient',mob:'face',player:'head',clear:'rays',raining:'fluid',thunder:'energy',
  tps:'pulse',fillratio:'thirds',defaulttemperature:'reset',maxtemperature:'up',mintemperature:'down',
  temperature:'test_tube',fluid:'fluid',light:'rays',itemframerotation:'reset',playercount:'team',
  random:'shuffle',ticktime:'clock',amount:'one',capacity:'maximize',tanks:'bucket',totalamount:'list',
  totalcapacity:'grid',count:'one',slots:'grid',slotsfilled:'layout',elementcount:'ten',batterycount:'ten',
  consumptionrate:'pulse',max:'maximize',stored:'save',comparator:'vertical',daytime:'calendar',
  lightlevel:'rays',raincountdown:'fluid',itemstack:'ingredient',itemframecontents:'frame',entities:'person',
  players:'team',capacities:'maximize',fluidstacks:'fluid',itemstacks:'chest',recipes:'list',time:'clock',
  totaltime:'calendar',tile:'tag',variablebyid:'id',biome:'crop',dimension:'infinity',worldname:'tag',
  redstone:'pulse',pulse:'power',particle:'star',sound:'speaker',text:'book'}
 Object.assign(types,{charsetpipe:'link',tesla:'energy',thaumcraft:'test_tube',refinedstorage:'grid',
  ic2:'battery',signals:'flag'})
 Object.assign(colors,{charsetpipe:e,tesla:u,thaumcraft:v,refinedstorage:t,ic2:b,signals:j})
 Object.assign(op,{hascontents:'box',isaspectcontainer:'bucket',isessentiaprovider:'right',
  isessentiareceiver:'left',isessentiatransport:'link',auraflux:'pulse',auravis:'energy',aurabase:'low',
  essentiaminsuction:'down',content:'ingredient',contents:'list',craftableitems:'gear',craftingitems:'clock',
  allaspects:'world',aspectcontainer:'test_tube',essentia:'fluid',suction:'filter',shifter:'move',
  shifterfluid:'bucket',cancelcraft:'cross',destindex:'one',craft:'gear',destinations:'map'})
 const signs={posx:'M5 4L19 20M19 4L5 20',posy:'M5 4L12 12 19 4M12 12V21',posz:'M5 4H19L5 20H19'}
 function icon(id,tone){
  if(id==='rays'||id==='star')return rune(tone,id)
  const drawing=signs[id]?trace(signs[id],'#201a31',5)+trace(signs[id],'#'+tone[4],2.6):glyph(id,'#'+tone[4])
  return group('translate(4 4) scale(5)',drawing)
 }
 const instruments={banjo:'ring',basedrum:'disc',bass:'low',bell:'radio',bit:'grid',chime:'spark',
  cow_bell:'face',didgeridoo:'slash',flute:'vertical',guitar:'music',harp:'thirds',hat:'hat',
  iron_xylophone:'layout',pling:'star',snare:'horizontal',xylophone:'list'}
 const data={thaumcraftaspect:m,boolean:l,integer:b,double:t,long:h,list:v,operator:u,entity:q,fluidstack:e,any:s,
  inventory:b,itemstack:j,string:m,nbt:d}
 return key=>{
  const parts=key.split('/'),name=parts.at(-1)
  if(parts[0]==='part'){
   const type=name.split('_')[0],ink=colors[type]||s
   const status=name.endsWith('inactive')?s:name.endsWith('error')?j:l
   const back=name.includes('back'),writer=name.includes('writer')
   if(name.startsWith('panel_front'))return fill(d,1)+plate(name.endsWith('dark')?d:q,3,3,122,122,4)
   const edge=plate(s,1,1,126,126,12)+plate(d,10,10,108,108,12)
   const iconName=type==='panel'?'monitor':type==='part'?name.includes('omni')?'move':'right':types[type]
   return fill(d,1)+edge+place(23,11,82,icon(iconName,ink))+
    (back?plate(status,29,94,70,12,3):arrow(status,64,99,1.05,writer?0:180))
  }
  const write=parts[1]==='write',value=parts[2]
  const type=parts[4]==='energy'?'energy':value==='inventory'?'inventory':parts[3]||name
  const color=colors[type]||s,base=types[type]||types[name]
  if(key.includes('/instrument/')){
   const sign=instruments[name]
   return place(1,7,86,icon('music',write?j:m))+place(58,56,68,sign==='spark'?rune(b,sign):icon(sign,q))+
    arrow(write?j:t,96,25,.85,write?0:180)
  }
  if(parts.length===3)return icon(base,color)
  const first=place(0,3,87,icon(base,color))
  const symbol=op[name]||name
  const recipe=name.startsWith('recipeinput')||name.startsWith('recipeoutput')
  const action=recipe?arrow(t,91,87,1.04,name.startsWith('recipeinput')?180:0):place(59,58,67,icon(symbol,q))
  const badge=recipe?(name.endsWith('list')?'list':name.endsWith('single')?'one':'box'):null
  const tag=badge?place(80,4,44,icon(badge,b)):key.includes('/weather/')?place(77,4,44,rune(e,'mist')):
   write?arrow(j,94,23,.83):gem(data[value],100,22,.72)
  return first+plate(data[value],60,59,65,65,10)+action+tag
 }
}

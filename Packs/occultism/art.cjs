module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const {d,v,b,h,l,m,s,u,e,t,q,a,j,k}=f.c
 const {ramp,plate,fill,path,gem,rot,round,repeat,place,ring,slab,ashlar,spark,frame,rune}=f
 const materials={...f.metals,iesnium:'4e94b4',silver:'c4cdda',golden:'daa341',platinum:'aecfdb',eldritch:'a15bb4',
  otherworld:'87668d',otherplanks:'87668d',afrit:'d75837',djinni:'75b7b1',foliot:'a4be65',marid:'6475c5',
  witherite:'4a4149',blackstone:'423c52',obsidian:'422861',netherite_scrap:'866963',ice:'9cddff',blue_ice:'589ff8',
  packed_ice:'78bdef',calcite:'e0dfd7',end_stone:'e1dfab',amethyst:'ae70c7',echo:'258d8a',dragonyst:'93419b',
  research:'e3bf75',lapis:'345fba',emerald:'41bf73',beaver:'ac7442'}
 const glyphs=['M18 99L64 14 110 99H18L64 55 110 99','M25 23H103L64 105Z M64 12V115',
  'M11 64L64 13 116 64 64 115Z M36 64H92','M20 25L64 57 108 25M64 57V111M31 87H97',
  'M25 107L98 24M20 30L103 96M64 12V115','M14 85L37 29 63 86 91 29 114 85M64 85V114',
  'M21 65H108L64 19Z M64 65V110M42 87H86','M29 19L97 19 65 67 97 109H29L65 67Z',
  'M23 19V71L64 105 105 71V19M64 105V14','M15 96Q67 -60 111 96M12 65H116M64 65V112',
  'M34 15H93L36 67 94 114H36M12 67H116','M13 22L63 108 114 22M13 108L63 22 114 108',
  'M32 108V23L95 55 32 90M64 15V114','M65 11L94 57 65 88 35 57Z M13 89H115M65 88V117']
 const pentacle=c=>f.line(c,'M64 9L96 110 12 45H116L32 110Z',6)
 const bookSymbols={cleaner:'wind',farmer:'plant',lumberjack:'blade',machine:'gear',items:'earth'}
 const effects={bat_lifesteal:'heart',beaver_harvest:'plant',double_jump:'up',dragon_greed:'gem',mummy_dodge:'wind',
  pumpkin_head:'death',step_blocked:'no',step_height:'boot',third_eye:'eye'}
 const cycles=require('./cycles.json')
 const animated=require('../../Workshop/animated_items.cjs')(f)
 return key=>{
  if(Object.hasOwn(cycles,key))return animated(key,cycles[key])
  const name=key.split('/').pop(),has=x=>name.includes(x),end=name.split('_').at(-1),n=Number(end)||0
  const rock=has('otherrock')?k:ramp('635f73'),c=f.match(materials,key)?f.color(materials,key):rock
  if(key.includes('/chalk_glyph/'))return f.stroke(glyphs[n],q[5],9)
  if(key.includes('vitality_compass'))return ring(b,64,64,1.53)+(has('base')?'':
   rot(n*11.25,path(j,4,'M64 107L52 63 64 19 76 63Z',4)+path(q,4,'M64 23L55 63H73Z')+gem(t,64,64,.66)))
  if(key.includes('divination_rod')||key.includes('true_sight_staff')){
   const tool=has('staff')?f.wand(b,f.eye(v)):rot(32,plate(h,56,37,16,90)+f.line(b,'M27 25L64 56 99 25'))
   return tool+place(51,7,64,rot(n*45,f.arrowAt(t)))
  }
  if(key.startsWith('mob_effect'))return rune(has('bat')?j:has('beaver')?l:b,effects[name])
  if(has('bowl'))return (has('dark')?fill(d,2):fill(rock,3))+ring(c,64,64,1.71)+pentacle(has('dark')?v:q)
  if(has('actuator'))return slab(has('dark')?d:s)+f.gear(has('inert')?h:has('iesnium')?u:b,64,64,1.3)
  if(has('chalice'))return plate(c,51,45,26,62)+plate(b,23,99,82,17)+
   path(has('celestial')?b:v,3,'M12 16H116L98 59 64 79 30 59Z',4)+gem(q,64,48)
  if(has('datura_stage')){const n=Number(name.at(-1));return place(46-n*8,92-n*18,36+n*18,f.sprig(l,n>=4?m:null))}
  if(has('otherflower')||name==='datura')return has('otherflower')?f.sprig(v,q):f.small(f.sprig(l,q),115)
  if(has('lantern'))return f.lantern(d,t)
  if(has('otherworld')&&has('leaves')&&key.startsWith('item'))return place(21,22,86,f.canopy(v))
  if(key.startsWith('item/otherworld_')&&/log|sapling/.test(key))return f.draw('block/'+name,c,rock)
  if(has('otherplanks_'))return f.draw(key.replace('otherplanks','other'),c,rock)
  if(has('silver_ore'))return f.ore(has('deepslate')?d:s,c)
  if(has('othercobblerock'))return f.pave(k,'flagstone')
  const shared=f.draw(key,has('infused')?v:c,rock)
  if(shared)return shared
  if(key.startsWith('block/')){
   if(has('ore'))return f.ore(has('deepslate')?d:s,c)
   if(has('wormhole'))return has('center')?ring(d):frame(has('dark')?d:has('entity')?v:s)
   if(has('dimensional'))return f.machine(d,rune(v,has('matrix')?'field':has('extractor')?'pull':'portal'))
   if(has('lamp'))return slab(d)+ring(b)+round(has('red')?j:a,64,64,.67)
   if(has('candle'))return f.candle(has('white')?q:k,true)
   if(has('anvil'))return slab(c)+(has('top')?plate(d,12,25,104,78):frame(d))
   if(has('cobble')||has('raw'))return f.pave(c,'flagstone')
   if(has('grindstone'))return has('faces')?slab(rock)+f.wheel(s):f.boards(h)
   if(has('pedestal'))return slab(has('dark')?d:rock)+frame(b)
   if(has('tallow'))return fill(q,3)+f.glass(q)
   if(has('otherstone')||has('otherrock'))return ashlar(rock,0,0,128,128)+(c===rock?'':frame(c)+gem(c,64,64,1.4))
   if(has('crystal'))return fill(v,2)+f.jewel(t)
   if(has('block'))return slab(c)
   if(has('old_gold'))return f.pave(b,'square_paving')
   throw Error(key)
  }
  if(has('dust')||has('crushed')||has('ashes')||has('paste'))return f.dust(has('nature')?l:has('gray')?s:c)
  if(has('raw'))return f.part(c,key)
  if(has('book')||has('dictionary'))return f.book(has('taboo')?j:has('dictionary')?v:c)+
   (has('calling')?place(40,28,58,rune(q,bookSymbols[end])):has('empty')?'':gem(b,68,58,.95))
  if(has('knife'))return f.tool(has('iesnium')?c:s,'dagger')
  if(has('pickaxe'))return has('head')?
   path(t,3,'M8 88L37 37 70 32 112 62 118 93 68 63Z',5):f.tool(has('infused')?v:c,key)
  if(has('satchel'))return f.bag(has('ender')?t:has('t2')?v:has('t1')?k:h,has('ritual'))
  if(has('pentacle'))return pentacle(has('auto')?b:v)
  if(has('chalk'))return rot(39,plate(has('impure')?s:has('void')?d:has('rainbow')?m:q,48,12,32,104)+
   (has('auto')?f.gear(b,64,64,.68):''))
  if(has('lamp'))return f.lantern(b,has('empty')?d:v)
  if(has('essence'))return f.drop(has('cruelty')?j:has('demons')?m:c)
  if(has('attuned_gem'))return f.jewel(v)
  if(has('gem'))return ring(has('trinity')?b:has('fragile')?s:t,64,64,1.44)+gem(d,64,64,1.3)
  if(has('shard')||has('shattered'))return f.part(has('shard')?t:v,'shard')
  if(has('goggles')||has('lenses')||has('lens'))return plate(b,12,56,104,15)+repeat(2,i=>
   ring(has('goggles')?h:b,36+i*56,64,.8)+(has('frame')?'':round(has('infused')?v:t,36+i*56,64,.43)))
  if(has('seeds'))return repeat(3,i=>gem(k,30+i*34,53+i%2*32,.92))
  if(has('honey'))return has('heart')?f.heart(a):f.jar(b)
  if(has('frame'))return frame(rock)
  if(has('wormhole'))return rune(v,'portal')
  if(has('ring'))return ring(b,64,64,1.39)+gem(v,64,27,1.12)
  if(has('remote'))return f.seal(d,has('inert')?ring(s):f.mark(j,'no'))
  if(has('ritual'))return f.scroll(k,rune(b,has('summon')?'life':has('craft')?'gear':has('possess')?'eye':'star'))
  if(has('brush'))return rot(43,plate(h,56,37,16,85)+plate(q,45,9,38,47)+plate(b,42,45,44,14))
  if(has('meat'))return round(j,65,64,1.14)+gem(q,48,52,.86)
  if(has('ink'))return f.jar(d)
  if(has('tallow'))return f.ingot(q)
  if(has('tablet'))return f.seal(s,pentacle(v))
  if(has('automation'))return f.gear(s,64,64,1.31)+f.small(f.fire(b))
  if(has('campfire'))return f.fire(t)+plate(h,12,95,104,21)
  if(has('burnt'))return place(16,16,96,f.pave(rock,'flagstone'))
  throw Error(key)
 }
}

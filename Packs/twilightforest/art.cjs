module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const track=require('../../Workshop/tracks.cjs')(kit)
 const blocks=require('./blocks.cjs')(f)
 const {s,d,b,q,v,k,t,e,l,h,w,j,u,a,m}=f.c
 const {rot,repeat,plate,place,path,gem,ring,round,rune,small}=f
 const colors={...f.dyes,...f.metals,arctic:'d3dae4',yeti:'88c9de',canopy:'87633a',dark:'674142',darkwood:'674142',
  mining:'afa897',mine:'afa897',time:'88745c',transformation:'87b6bd',trans:'87b6bd',mangrove:'9b594a',
  sorting:'bb8868',sort:'bb8868',twilight_oak:'ae7748',cinder:'565465',ironwood:'7a8370',knightmetal:'849cad',
  fiery:'e96c23',steeleaf:'80ae53',phantom:'796491',naga:'559754',carminite:'b53049',glass:'b2ddd9',
  blackberry:'403346',blueberry:'4d67bc',raspberry:'ca3358',maloberry:'bf80bb',duskberry:'7e568f',skyberry:'60b9ee',
  stingberry:'dbc640',blightberry:'848440',essence:'80cf51',ice:'7fcae6',seeker:'67b973',triple:'bd7d35',
  ender:'57406e',violet:'7e57b7',travellers:'996544',forcefield:'ece6dc',mazebreaker:'cbab78'}
 const phases=['new','waxing_cresent','first_quarter','waxing_gibbous','full','waning_gibbous','third_quarter',
  'waning_cresent']
 const music=['findings','home','maker','motion','radiance','steps','superstitious','thread','wayfarer']
 const meats=['beef','chicken','cod','fugu','meef','monster','mutton','pork','rabbit','salmon','tropical','venison']
 const cycles=require('./cycles.json')
 const animated=require('../../Workshop/animated_items.cjs')(f)
 const landmarks=require('./landmarks.json')
 const marker=require('../../Workshop/landmarks.cjs')(f)
 return key=>{
  if(Object.hasOwn(landmarks,key))return marker(key)
  if(Object.hasOwn(cycles,key))return animated(key,cycles[key])
  const name=key.split('/').pop(),has=x=>name.includes(x),n=Number(name.at(-1))||0
  const c=f.match(colors,name)?f.color(colors,name):s
  if(key.startsWith('block/'))return blocks(key,c)
  if(key.startsWith('item/track'))return track(key)
  if(has('frosted'))return rune(e,'frost')
  if(key.includes('moon_dial/')){
   const phase=phases.indexOf(name)
   const shadow=round(d,64+(phase<4?-1:1)*[0,24,48,72,96,72,48,24][phase],64,1.12)
   return ring(b,64,64,1.63)+round(q,64,64,1.08)+f.clip('moon',
    'M64 17A47 47 0 1 1 63.9 17Z',shadow)
  }
  if(has('bow'))return f.bow(has('clear')?q:c,has('pulling')?1+n:0)
  if(has('sword'))return f.tool(has('clear')?has('glass')?q:t:c,name)
  if(has('arctic')&&has('_0'))return f.neutral(f.mantle(c,name))
  if(has('boots')||has('helmet')||has('chestplate')||has('leggings'))return f.mantle(c,name)
  if(has('shard'))return f.part(s,has('cluster')?'clump':'shard')
  if(has('charm'))return f.pendant(has('life')?j:b,repeat(n,i=>gem(q,64,26+30*i,.91)))
  if(has('flask')){
   const mark=['chipped','cracked','damaged','splintered','labelled'].findIndex(has)
   return f.flask(has('greater')?t:e)+(mark>=0?rot(33*mark,path(d,1,'M43 48L72 74 55 91 37 99 63 73Z')):
    repeat(n,i=>gem(v,36+i*26,73,.63)))
  }
  if(has('jerky'))return rot(-26,repeat(3,i=>plate(i===1?w:h,16,24+27*i,96,24,9))+
   plate([j,b,q,l,k,t,m,w,h,a,u,d][meats.findIndex(has)],47,16,25,93))
  if(has('cooked')||has('raw_meef')||has('raw_venison')||has('chop'))return round(has('raw')?m:w,64,64,1.1)+
   gem(has('meef')?b:has('chop')?l:q,48,43)
  if(has('ore_magnet'))return f.line(j,'M30 20V80Q64 136 98 80V20',19)+repeat(n,i=>gem(s,55+i*24,19,.66))
  if(has('ore_meter'))return f.seal(h,f.aim(has('active')?l:d))
  if(has('trophy'))return f.medallion(has('minor')?s:has('quest')?t:b,rune(q,has('hydra')?'fire':has('lich')?'death':
   has('naga')?'eye':has('snow')?'frost':has('ghast')?'mist':'star'))
  if(has('scepter'))return f.wand(b,rune(has('life')?j:has('zombie')?l:v,has('fortification')?'shield':
   has('life')?'heart':has('zombie')?'death':'star'))
  if(has('music'))return f.disc([j,u,l,m,b,t,h,v,q][music.findIndex(has)])
  if(has('map'))return has('focus')?f.pendant(has('magic')?v:t,f.aim(b)):f.paper(q)+
   small(rune(has('magic')?v:has('maze')?h:t,has('filled')?'aim':'spark'))
  if(has('soup')||has('stroganoff')||has('medley'))return f.jar(has('medley')?m:has('soup')?l:h)
  if(has('berry')||has('berries'))return f.leaf(l,65,57,40)+repeat(3,i=>round(has('torch')?a:c,38+i*26,61+i%2*29,.5))
  if(has('thread'))return rot(25,repeat(4+n,i=>plate(j,27,24+i*11,74,13,5))+(has('bundle')?plate(h,52,13,22,102):''))
  if(has('chain'))return f.link(s)+place(has('thrown')?5:48,44,75,f.wheel(d))
  if(has('cube'))return has('talisman')?f.pendant(b,f.box(v)):rot(has('thrown')?22:0,small(f.box(v),101))
  if(has('shield'))return has('fill')?f.glass(v):f.frame(b)
  if(has('trave')){
   if(has('belt'))return f.belt(h)
   if(has('wings'))return f.wings(h,'')
   if(has('vest'))return f.chest(h)
   if(has('gloves'))return f.boot(h)
   return plate(h,7,56,114,14)+repeat(2,i=>ring(b,37+i*54,64,.76))
  }
  const base=f.draw(key,c,c)
  if(base)return base
  if(has('fur')||has('leather')||has('cloth'))return small(f.cushion(has('tanned')?w:has('treated')?h:
   has('cloth')?v:c),95)
  if(has('horn'))return path(q,3,'M17 106Q82 86 94 8L117 21Q98 117 27 119Z',4)
  if(has('crown'))return f.part(b,'shard')
  if(has('ring'))return ring(c,64,64,1.51)
  if(has('fan'))return repeat(5,i=>f.leaf(i%2?u:t,64,110,i*22-44,1.72))+gem(b,64,103,.84)
  if(has('feather'))return f.leaf(d,32,112,31,2.48)
  if(has('four_leaf'))return f.spin(4,f.leaf(l,64,64,0,1.2))
  if(has('key'))return rot(35,plate(b,55,29,18,98)+ring(b,64,23,.79)+plate(b,61,93,32,17))
  if(has('watch'))return f.medallion(b,rune(q,'time'))
  if(has('lamp'))return f.lantern(d,a)
  if(has('flames'))return f.fire(t)
  if(has('powder'))return f.dust(has('transformation')?v:t)
  if(has('beans'))return repeat(3,i=>gem(l,32+i*33,43+i%2*44,1.22))
  if(has('slime'))return f.drop(has('maze')?t:l)
  if(has('moonworm'))return f.line(has('alt')?b:l,'M24 95Q14 27 64 64T99 17',22)
  if(has('experiment')||has('think')||has('wafer')||has('senbei'))return round(has('wafer')?q:has('senbei')?b:m,
   64,64,1.15)+(has('think')?f.spark(q):'')
  if(has('pattern')||has('painting'))return f.paper(q)+small(has('pattern')?f.star(h):f.bud(v))
  if(has('liveroot'))return f.line(l,'M25 102L67 42 112 23',15)
  if(has('carminite')||has('bomb')||has('essence')||has('scale'))return f.jewel(c)
  if(has('tannin'))return f.jar(h)
  if(has('wrought')||has('blank'))return f.ingot(c)
  if(has('raw_ironwood'))return f.part(c,'raw')
  if(has('blood')||has('tears'))return f.drop(has('blood')?j:a)
  throw Error(key)
 }
}

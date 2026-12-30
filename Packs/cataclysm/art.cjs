module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const metal=f.palette({...f.rock,ancient:'b59065',black_steel:'4b4958',abyss:'196983',abyssal:'20647a',
  azure:'479aa7',amethyst:'a477cc',cursium:'725493',enderite:'3e937c',ignitium:'ff7131',witherite:'484356',
  purpur:'a371b0',end_stone:'dfd89e',void:'65318d',void_infused:'8855b1',frosted:'8aabc3',chorus:'9d699e',
  coral:'fc7969',monstrous:'90443a',remnant:'b89255',desert:'d48e38',tide:'32b3aa',bone:'ebe0d1',lava:'ed6517'})
 const accent=f.palette({ignitium:'ffdc43',cursium:'e987ff',black_steel:'db6e49',void:'db85ef',abyssal:'60ebe5'})
 const motifs={cindaria:'fire',clawdian:'paw',harvest:'plant',hippocamtus:'wing',sea:'wave',smithing:'gear',
  thunder:'bolt',underworld:'death',urchinkin:'spike',wisdom:'eye'}
 const effects={burn:'fire',curse:'death',fear:'eye',brand:'spark',blessing:'heal',fracture:'spike',
  form:'mist',sickness:'spore',monstrous:'paw',stun:'bolt',wetness:'water'}
 const claw=c=>repeat(3,i=>rot((i-1)*25,path(c,3,'M51 76L66 8 78 42 73 85Z',4),64,96))+
  plate(d,27,76,74,36,10)+gem(c,64,89,1.21)
 const fang=(c,ink)=>rot(39,path(c,3,'M44 83L49 32 77 1 76 33 87 27 74 84Z',5)+
  path(ink,4,'M51 69L69 21 62 63Z')+plate(d,55,72,18,49)+path(c,3,'M19 58L65 76 103 56 93 88H31Z',4)+gem(ink,63,80,1))
 const cycles=require('./cycles.json')
 const animated=require('../../Workshop/pulses.cjs')(f)
 return key=>{
  if(Object.hasOwn(cycles,key))return animated(key,cycles[key])
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=metal(n,s),ink=accent(n,b),top=has('top'),active=has('_on')
  if(key.startsWith('mob_effect'))return rune(metal(n,has('wet')?e:a),effects[f.match(effects,n)])
  if(n==='door_of_seal')return item?f.draw('item/seal_door',b,d):slab(d)+frame(b)+small(rune(b,'eye'))
  if(has('icicle')){
   if(item)return rot(31,path(e,4,'M45 17L61 4 88 23 64 123Z',4))
   const radius=has('base')?54:has('middle')?39:has('frustum')?28:has('merge')?14:18
   const end=has('tip')?has('merge')?9:1:radius-12
   const points='M'+(64-radius)+' 0H'+(64+radius)+'L'+(64+end)+' 128H'+(64-end)+'Z'
   return rot(has('up')?180:0,path(e,3,points,3)+path(q,5,'M62 0H72L64 105Z'))
  }
  if(has('tombstone'))return (item?plate(d,25,12,78,108,17):slab(d))+small(f.skull(active?v:s),69)
  if(!item){
   if(folder('azure_seastone_ink_mural'))return small(rune(t,motifs[n]),111)
   if(has('altar'))return port(c,has('abyss')?t:has('void')?m:v)
   if(has('egg'))return path(t,3,'M12 90L26 39 61 7 103 31 119 86 88 121H38Z',6)+small(f.eye(e),86)
   if(has('trap')&&!has('trapdoor')){
    const symbol=has('explosion')?'rays':has('teleport')?'portal':has('rune')?'gem':has('ignite')?'fire':
     has('falling')?'down':has('left')?'back':has('right')?'arrow':'aim'
    return f.pave(c,'running_bond')+small(rune(active?j:d,symbol),84)
   }
   if(has('pillar')){
    const body=top?slab(c)+frame(d):f.strip(c,true)
    return body+(has('chiseled')?rot(has('reverse')?180:0,small(rune(d,has('mid')?'gem':'up'),96)):'')
   }
   if(has('chiseled'))return slab(c)+small(rune(d,has('purpur')?'eye':has('azure')?'wave':'death'))
   if(has('melting'))return f.pave(w,'flagstone')+repeat(index+1,i=>rot(i*91,line(a,'M15 0L52 44 40 76 64 64',6)))
   if(has('bricks')||has('tiles'))return f.pave(has('void')?v:c,top?'flagstone':has('tiles')?
    'square_paving':'running_bond')
   if(has('polished'))return slab(c)
   if(has('chorus'))return has('stem')?f.strip(c,true):f.draw(key,c,s)
   if(has('azure'))return fill(c,1)+f.ashlar(c,0,0,128,128)
   if(has('respawner'))return f.control(d,f.skull(j))
   if(has('anvil'))return f.press(d,true)
   if(has('statue'))return rune(q,'life')
   if(has('emp'))return f.control(d,f.bolt(t))
   if(has('spear'))return port(d,l)
   if(has('lantern'))return f.switcher(d,v)
   if(has('crystal'))return f.part(c,'crystal')
   if(has('stone')||has('dungeon'))return f.pave(has('dungeon')?d:c,'flagstone')
   if(has('block'))return slab(c)+frame(d)+small(rune(ink,'gem'),55)
  }
  if(has('disc')){
   const album={ancient:b,guardian:v,ignis:a,monstrosity:j,scylla:t,cataclysmfarer:q,harbinger:s,leviathan:u}
   const label=album[f.match(album,n)]
   return f.disc(label)+small(rune(label,'spike'),43)
  }
  if(has('elytra'))return f.wings(c,n)+small(f.chest(c),88)
  if(has('targe')||has('shield')||has('bulwark_of'))return rune(has('flame')?o:c,'shield')+small(f.spark(ink),70)
  if(has('belt'))return f.belt(has('beginner')?h:d)
  if(has('sacrifice'))return f.heart(t)
  if(has('crab_meat')||has('clot'))return f.part(has('meat')?m:j,'raw')
  if(has('shell'))return f.helm(v)
  if(has('spear'))return f.tool(c,'spear')
  if(has('amulet')||has('necklace'))return f.pendant(c,rune(ink,has('tide')?'wave':has('desert')?'star':'death'))
  if(has('gauntlet')||has('gloves')||has('grips')){
   const trim=has('maelstrom')?t:has('guard')?s:has('grips')?a:has('sticky')?l:o
   return plate(d,26,43,78,75,12)+repeat(4,i=>plate(trim,17+i*24,12+Math.abs(i-1)*5,22,56,7))+
    gem(has('new')?v:b,64,86,1.35)
  }
  if(has('pauldrons'))return f.chest(l)+small(rune(m,'bloom'),51)
  if(has('chain'))return f.link(has('soul')?t:b)
  if(has('claw'))return claw(has('tidal')?t:h)
  if(has('crystallized'))return f.part(o,has('fragments')?'shard':'crystal')
  if(has('chunk'))return f.part(f.color(f.dyes,n),'raw')
  if(has('eye'))return f.eye(b)
  if(has('bow')||has('wrath'))return f.bow(has('wrath')?b:v,0)
  if(has('bone')&&!has('reptile'))return rot(39,plate(q,53,14,22,99)+repeat(2,i=>plate(q,42,10+88*i,44,19))+
   (has('blazing')?small(f.fire(a),58):''))
  if(has('forge'))return small(f.tool(has('void')?v:has('infernal')?a:j,'hammer',d),99)
  if(has('weapon')||has('gatling'))return small(f.gun(has('void')?v:has('wither')?s:j,rune(e,'beam')),107)
  if(has('cell'))return f.battery(o,4)
  if(has('spike'))return rune(has('urchin')?v:o,'spike')
  if(has('lionfish'))return f.fish(o)
  if(has('bucket'))return f.bucket(s,has('baby')?t:has('netherite')?j:b)
  if(has('shredder'))return f.wheel(j)+small(f.skull(s),62)
  if(has('helm')&&!has('helmet'))return f.helm(d)+small(rune(o,'spike'),65)
  if(has('horn'))return f.hook(q)
  if(has('effigy'))return rune(d,'life')
  if(has('geode'))return f.part(v,'raw')+leaf(l,65,61,45)
  if(has('skull'))return f.skull(has('remnant')?b:d)
  if(has('ring'))return ring(v,64,72,1.19)+gem(a,64,28,1.12)
  if(has('bottle'))return f.flask(b)
  if(has('ankh'))return ring(b,64,31,.65)+plate(b,55,49,18,73)+plate(b,19,55,90,17)
  if(has('core'))return f.medallion(d,f.eye(v))
  if(has('jaw'))return rot(180,claw(v))
  if(has('arrow'))return rot(-42,rune(v,'arrow'))
  if(has('lacrima'))return f.drop(t)
  if(has('athame'))return f.tool(v,'dagger')
  if(has('khopesh')||has('render'))return f.tool(has('render')?t:b,'sickle')
  const blades={astrape:e,brontes:s,ceraunus:b,fractal:l,annihilator:d,immolator:j,incinerator:o,zweiender:v}
  if(f.match(blades,n))return fang(blades[f.match(blades,n)],has('zwei')?t:b)
  return f.draw(key,c,s)||f.component(c,n)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const blocks=require('./blocks.cjs')(f)
 const {h,s,d,b,v,k,t,e,j,a,q,u,w,m,l,z}=f.c
 const {plate,ring,round,gem,place,rot,repeat,path,spark,rune,small}=f
 const pigments={...f.metals,invictus:'75ca73',nihilum:'9851cd',ruina:'eb533b',vindicta:'ebe06d',raw:'4baabb',
  air:'d2efec',water:'4481bb',earth:'80ac45',fire:'ec782c',deus:'d59942',tenebrae:'423c58',master:'b58cc6',
  arcane:'bc65cd',awakened:'a73336',divinus:'e2a233',creative:'d580d4',weak:'837c88',demonite:'762f45',
  hellforged:'b84531',amethyst:'925fd6',lava:'f27918',corrupted:'80558e',dormant:'736679',ice:'96dcee',
  base:'a19388',blood:'c5394a',primitive:'776355',strong:'bc6649',advanced:'bd864f',intermediate:'999bbd'}
 const symbols={air:'wind',fast_miner:'gear',divination:'eye',blood_light:'spark',bound_treasures:'earth',
  binding:'link',damned:'fire',frost:'frost',green_grove:'plant',growth:'plant',holding:'item',lava:'fire',
  magnetism:'pull',necromancy:'death',phantom_bridge:'field',seer:'eye',sight:'eye',suppression:'no',
  teleposition:'portal',void:'mist',water:'water',affinity:'heart',bounce:'up',bridge:'field',claw:'paw',
  compression:'pull',haste:'rays',severance:'blade',transposition:'twin',wind:'wind'}
 const oils={bow_power:'arrow',bow_velocity:'wind',fortune:'star',hidden_knowledge:'book',holy_water:'water',
  looting:'item',melee:'blade',quick_draw:'rays',silk_touch:'plant',smelting:'fire',voiding:'portal',
  weapon_repair:'gear',will_power:'bolt'}
 const effects={blessed_sacrifice:'heart',bloom_cloak:'bloom',bounce:'up',fire_cloak:'fire',firefuse:'spark',
  flight:'wing',gravity:'down',grounded:'earth',hard_cloak:'shield',heavy_heart:'heart',obsidian_cloak:'shield',
  passivity:'no',plantleech:'plant',sacrificiallamb:'paw',soft_fall:'wind',soulfray:'death',soulsnare:'link',
  spectral_sight:'eye',suspended:'time'}
 const tiers={weak:s,apprentice:t,magician:b,master:v,archmage:j,transcendent:q}
 const tool=(name,c)=>name.includes('scythe')?f.tool(c,'sickle'):f.tool(c,name)
 return key=>{
  const name=key.split('/').pop(),has=x=>name.includes(x),n=Number(name.at(-1))||0
  const c=f.match(pigments,name)?f.color(pigments,name):j
  if(key.startsWith('block/'))return blocks(key,c)
  if(key.startsWith('mob_effect/'))return rune(has('heavy')||has('obsidian')?d:c,effects[name])
  if(key.includes('lex_vitae'))return has('base')?f.book(c):small(tool(name,c),has('in_hand')?128:84)
  if(has('blood_orb')){
   const trim=tiers[name.split('_')[2]]
   if(has('fill'))return f.clip('level','M27 46L46 27H82L101 46V82L82 101H46L27 82Z',
    f.fill(j,3,24,101-15*n,80,15*n)+f.fill(m,4,24,101-15*n,80,4))
   return ring(trim,64,64,1.52)+f.four(gem(trim,64,13,.54))
  }
  if(has('anointment')){
   const id=name.split('_anointment')[0],count=has('_xl')?5:name.endsWith('_l')?4:has('_strong')?6:n||1
   return f.flask(h)+place(38,49,52,rune(q,oils[id]))+repeat(count,i=>gem(b,14,113-i*17,.46))
  }
  if(has('sigil_')||has('reagent')){
   const id=name.replace(/^(sigil_|reagent_?)/,'')
   const sign=rune(id==='divination'?q:id==='damned'?k:id==='bridge'||id==='compression'?t:c,symbols[id])
   return has('sigil_')?f.seal(d,sign):f.medallion(b,sign)
  }
  if(has('spiritus_gem')){
   const size=['petty','lesser','common','greater','grand'].findIndex(has)
   return gem(c,64,64,1.53+.3*size)+repeat(size+1,i=>spark(q,33+15*i,100,.29))
  }
  if(has('sentient')){
   if(has('plate'))return f.chest(j)
   if(has('helmet')||has('boots')||has('leggings'))return f.mantle(j,name)
   return tool(name,has('deactivated')?s:c)+(has('activated')&&!has('deactivated')?spark(q,86,35,.71):'')
  }
  if(has('spawn_egg')){
   const names=['animaris','corrodis','cruoris','doloris','fervidis','glaciaris','ignis','pestis','rancoris','voraxis']
   const hue=[v,l,j,m,b,e,a,z,d,k][names.findIndex(has)]||t
   return path(hue,3,'M20 70L37 26 63 9 91 25 109 72 102 102 76 118H49L23 99Z',5)+
    repeat(5,i=>gem(d,42+i*27%56,43+i*19%60,.59))+spark(q,40,51,.54)
  }
  if(has('scribe'))return rot(39,plate(d,55,6,18,105)+gem(c,64,20,1.25)+gem(s,64,115,.77))
  if(has('ribbon'))return repeat(has('three')?3:has('two')?2:1,i=>rot(32,plate([j,b,t][i],33+i*25,16,20,96)))
  if(has('activation'))return f.jewel(c)+ring(b,64,64,.43)
  if(has('soul'))return f.fire(c)
  if(has('catalyst')){
   const trim=has('average')?b:has('mundane')?s:has('strengthened')?j:has('cycling')?t:has('combinational')?v:h
   return f.medallion(trim,rune(c,has('lengthening')?'time':has('power')?'bolt':'gem'))
  }
  if(has('filter')){
   const glyph={composite:'field',enchant:'book',exact:'aim',mod:'gear',tag:'item'}
   return f.filter(s,rune(j,glyph[name.split('_').pop()]))
  }
  if(has('lantern')||has('lamp'))return f.lantern(has('demon')?d:b,has('demon')?a:j)
  if(has('key'))return rot(37,plate(b,56,24,16,105)+plate(b,60,99,29,12)+
   ring(has('boss')?j:has('entrance')?u:has('mine')?h:has('simple')?s:b,64,20,.74))
  if(has('tabula'))return f.seal(d,rune(q,({aetherea:'wind',ampoule:'flask',animata:'life',rasa:'field',
   robur:'earth',spiritus:'fire',vial:'water'})[name.slice(7)]))
  if(has('dagger'))return has('potion')?f.flask(j):f.tool(has('syringe')?t:c,'dagger')+(has('partial')?gem(b,60,68):'')
  if(has('guide')||has('ledger')||has('tome'))return f.book(has('scriptura')?d:has('upgrade')?b:
   has('experience')?l:has('ledger')?v:j)
  if(has('ritual'))return f.wand(c,rune(b,has('reader')?'book':has('designer')?'gear':'eye'))
  if(has('teleposer'))return f.medallion(has('demonic')?j:has('reinforced')?s:has('enhanced')?b:h,rune(t,'portal'))
  if(has('tau'))return has('oil')?f.drop(h):f.bud(c)
  if(has('resonator'))return f.gear(c,64,64,1.27)+gem(q,64,64,1.23)
  if(has('core'))return f.medallion(c,rune(q,has('speed')?'wind':has('permafrost')?'frost':'gear'))
  if(has('orb')||has('pearl'))return round(has('glass')?e:j,64,64,1.16)
  if(has('gravel')||has('raw_demonite'))return f.part(c,'raw')
  if(has('shard')||has('fragment'))return f.part(has('frozen')?e:c,'shard')
  if(has('dust')||has('sulfur')||has('saltpeter'))return small(f.dust(has('sulfur')?b:has('saltpeter')?q:c),
   has('tiny')?76:124)
  if(has('ingot'))return f.ingot(c)
  if(has('plate')||has('plating')||has('whetstone'))return f.part(has('plating')?s:d,'plate')
  if(has('cell'))return f.seal(c,has('furnace')?f.fire(a):f.drop(e))
  if(has('ampoule'))return plate(s,44,7,40,112,11)+plate(has('full')?j:d,50,33,28,80,7)
  if(has('alchemic_liquid'))return f.flask(t)
  if(has('bottled'))return f.jar(k)
  if(has('alchemic_vial'))return f.jar(has('green')?l:has('labeled')?v:t)
  if(has('cutting_fluid'))return f.flask(has('basic')?s:c)
  if(has('whetstone'))return f.part(h,'plate')
  if(has('vial')||has('ampoule')||has('flask')||has('fluid')||has('liquid')||has('agent')||has('bottled')){
   const color=has('empty')?s:has('lingering')?v:has('throwable')?a:has('green')?l:c
   return f.flask(color)+(has('labeled')?plate(q,41,72,46,24):'')
  }
  if(has('parts'))return f.gear(c,64,64,1.18)+f.part(b,'nugget')
  if(has('reverter'))return f.seal(c,f.arrowAt(q,180))
  if(has('bracelet'))return ring(h,64,64,1.41)+gem(j,64,28,1.16)
  if(has('router'))return f.seal(s,rune(j,'rays'))
  if(has('gauge'))return f.aim(t)
  if(has('sigil'))return f.seal(d,'')
  if(has('accumulator'))return f.box(d)+gem(t,64,64,1.32)
  if(has('crystal')||has('gem'))return f.jewel(c)
  if(has('marrow'))return rot(42,plate(q,54,15,20,99)+repeat(4,i=>round(q,54+20*(i%2),19+90*(i>>1),.34)))
  if(has('fang'))return path(q,3,'M23 16L94 11Q106 85 32 117Q65 54 23 16Z',5)
  if(has('gut'))return f.line(m,'M19 37Q89 2 55 64T108 88',18)
  if(has('flesh')||has('morsel'))return round(has('flesh')?w:j,64,64,1.05)+gem(q,56,47)
  if(has('oil')||has('gland')||has('sweat'))return f.drop(has('oil')?b:has('gland')?l:j)
  if(has('residue'))return f.dust(t)
  if(has('mote'))return spark(v,64,64,1.45)
  if(has('animated'))return f.fire(t)
  throw Error(key)
 }
}

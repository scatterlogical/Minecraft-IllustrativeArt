module.exports=kit=>{
 const f=require('./arcana.cjs')(kit)
 const {b,t,v,s,q,d,j,l,m,e,a,u,h,k}=f.c
 const {rot,place,plate,gem,ring,round,rune,repeat,small,path}=f
 const signs={
  aerial:'wind',aquatic_f:'water',arc_projectile:'arc',bubble_shield:'shield',carian_phalanx:'blade',
  cauterize:'heal',cavitate:'mist',chaining:'link',charm:'heart',conflagrate:'fire',conjure_terrain:'earth',
  contingency:'shield',blink:'eye',death:'death',fall:'down',fire:'fire',heal:'heal',health:'heart',time:'time',
  discharge:'bolt',effect:'rays',envenom:'flask',feed:'plant',fiery:'fire',flatten:'field',form:'cross',
  geyser:'up',homing_projectile:'aim',insect:'wing',lay_on_hands:'heal',life_link:'link',missile:'arrow',
  mist:'mist',nullify:'no',overhead:'down',oxidize:'gear',phantom_grasp:'paw',pickup_fluid:'water',
  place_fluid:'water',plow:'field',poison_spores:'spore',arc:'arc',base:'gem',homing:'aim',rage:'blade',ray:'beam',
  resize:'repel',reverse_direction:'back',ride:'paw',shuffle:'twin',slip_feet:'boot',spark:'spark',spike:'spike',
  summon:'life',summon_bee:'bee',summon_slime:'earth',teleport:'portal',trail:'field',undead:'death',
  water_jet:'wave',watery_grave:'death',mark:'aim',recall:'back',retaliate:'blade',apply:'yes',carve:'blade',
  fuse:'link',insert:'down',obliterate:'no',pack:'earth',polish:'spark',press:'field',superheat:'fire',
  telefeast:'portal',whirl:'wind',archwood_forest:'plant',archwood_island:'earth',attraction:'pull',detection:'eye',
  flashing_base:'spark',pollination:'bloom',repulsion:'repel',squirrels:'paw',tesla:'bolt',chunk_loading:'field',
  locate_structure:'aim',aquatic_summon:'wave',air_focus:'wind',cheap_damage:'blade',earth_focus:'earth',
  fire_focus:'fire',knockback:'repel',scritchance:'star',scritdamage:'bolt',shaper_focus:'gear',sharp_paper:'item',
  slow_power:'time',summon_focus:'life',water_focus:'wave',wild_magic:'rays',reach:'pull',pressure:'down',
  shock:'bolt',spore:'spore',allow:'yes',animal:'paw',block:'earth',deny:'no',entity:'life',is_baby:'heart',
  item:'item',light:'spark',living:'plant',monster:'death',player:'chest',soaked:'water',marked:'aim',
  enderference:'portal',enthralled:'heart',frozen:'frost',hellfire:'fire',hymn_of_order:'music',mana_shield:'shield',
  repel:'repel',rust:'gear',static_charged:'bolt',venom:'spore'
 }
 const palette=name=>{
  if(/water|fluid|soak|aqua|geyser|bubble/.test(name))return u
  if(/fire|fiery|rage|conflagrate|cauterize|rust|heat/.test(name))return a
  if(/health|heart|heal|life|retaliate|charm|enthrall/.test(name))return m
  if(/slime|poison|venom|spore|archwood|feed|terrain|plow|insect/.test(name))return l
  if(/death|undead|grave|phantom|obliterate/.test(name))return d
  if(/spark|light|shock|charge|bee|tesla|discharge/.test(name))return b
  if(/aerial|mist|slip|frozen|whirl/.test(name))return e
  return f.hue(name)
 }
 const spell=key=>{
  const name=key.split('/').pop(),id=name.replace(/^(ritual|thread|filter|contingency|propagator|glyph)_/,'')
  const c=palette(name)
  if(name==='filter'||name==='filter_base')return f.filter(name==='filter'?b:s,'')
  if(name.includes('thread')&&name.startsWith('blank'))return spool(q,'')
  if(!signs[id])throw Error(name)
  const icon=rune(c,signs[id])+(id==='conflagrate'?f.spark(q,87,37,.71):'')
  if(key.startsWith('mob_effect'))return icon
  if(name.startsWith('filter'))return f.filter(t,icon)
  if(name.startsWith('ritual'))return f.scroll(b,icon)
  if(name.startsWith('thread'))return spool(c,icon)
  if(name.startsWith('contingency_'))return f.seal(v,icon)
  if(name.startsWith('propagator'))return f.medallion(t,icon)
  const extra=/^(pickup|place)_fluid/.test(name)?f.arrow(q,90,81,.86,name.startsWith('pickup')?-90:90):''
  return ring(name.startsWith('glyph')?b:c,64,64,1.59)+small(icon,89)+extra
 }
 const spool=(c,icon)=>rot(16,plate(h,20,10,88,17)+plate(h,20,101,88,17)+
  repeat(6,i=>plate(c,29,25+i*13,70,14))+small(icon,61))
 const prism=(c,icon)=>path(c,3,'M64 4L123 102 61 122 5 100Z',5)+path(c,5,'M62 19L26 90 53 73Z')+
  path(c,1,'M68 30L112 97 64 114Z')+place(41,49,48,icon)
 const lantern=(c,light)=>ring(c,64,21,.47)+plate(c,26,27,76,85,9)+plate(light,35,41,58,54)+
  f.spark(q,64,68,.79)+plate(c,17,24,94,15)+plate(c,22,98,84,14)
 return {...f,spell,prism,lantern}
}

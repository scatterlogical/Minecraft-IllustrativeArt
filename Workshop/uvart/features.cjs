// Landmarks on the UV sheet, in source texels. Eye passes use the same anchors as the body beneath them.
const {at,scale,path,rect}=require('../surface.cjs')
const {eyes,pollen}=require('./fauna.cjs')
const {ink,ivory,rune}=require('./materials.cjs')
const anchors=require('./landmarks.json')
const variants={
 allay:[5,5,6,5],armadillo:[14,13,8,5],axolotl:[5,11,8,5],bat:[6,6,6,6],bear:[8,8,7,7],
 camel:[6,6,14,7],cat:[5,5,5,4],chicken:[3,3,4,5],cow:[6,6,8,7],dolphin:[0,0,20,6],
 cod:[4,0,6,4],salmon:[4,0,9,5],fox:[7,10,8,6],frog:[5,6,10,4],goat:[3,5,5,5],
 guardian:[16,16,12,12],guardian_elder:[16,16,12,12],hoglin:[19,19,14,10],horse:[14,18,4,5],
 illager:[8,8,8,10],iron_golem:[8,8,8,10],llama:[6,6,4,6],panda:[9,9,13,10],
 parrot:[3,3,3,4],pig:[8,8,8,7],piglin:[8,8,10,7],rabbit:[4,4,5,4],sheep:[8,8,6,6],
 skeleton:[8,8,8,8],slime:[8,8,8,8],strider:[12,12,16,14],tadpole:[2,2,3,2],
 turtle:[5,5,6,4],villager:[8,8,8,10],wandering_trader:[8,8,8,10],witch:[8,8,8,10],
 wolf:[4,4,6,6],zombie:[8,8,8,8],zombie_villager:[8,8,8,10],vex:[6,6,5,5],ravager:[16,22,16,14]
}
const beasts={
 ancient_blaze:[8,8,8,8],crab:[49,24,12,5],elephant:[61,36,13,13],giraffe:[5,11,11,9],
 koala:[69,52,16,9],lion:[96,48,14,10],nether_knight:[8,8,8,8],ostrich:[20,24,21,6],
 owl:[14,12,14,10],penguin:[8,33,9,7],seahorse:[13,3,6,5]
}
function details(ns,key,w,h){
 const [,name,part]=key.split('/'),base=ns+':'+key
 if(/(_eyes|_saddle|_hat|_overlay|_emissive|_glowing|_e|_glowmask|_collar)$/.test(key))return ''
 if(/\/(profession|profession_level|type)\//.test(key))return ''
 const shut=/(sleep|blink|injured)/.test(key),angry=/(angry|aggressive|charged|charging|brute)/.test(key)
 const c=angry?'#f75229':/(fire|lava|iceandfire|blaze)/.test(base)?'#ffd15c':'#54d5c6'
 const pair=(x,y,a,b)=>at(x,y,eyes(a,b,angry,c,shut))
 const lens=(x,y,a,b)=>at(x,y,scale(a,b,shut?path(ink,'M0 .2L.5 .6 1 .2 .5 1Z'):
  path(ink,'M0 .4L.4 0 .8 .1 1 .8 .4 1 0 .7Z')+path(c,'M.2 .3L.65 .15 .85 .6 .5 .85 .2 .7Z')+
  path(ink,'M.42 .15L.6 .36 .49 .87 .34 .35Z')+rect(.26,.19,.2,.22,ivory)))
 const points=anchors[base]||anchors[base.replace(/_\d+$/,'')]
 if(points)return points.map(p=>lens(...p)).join('')
 if(ns==='productivebees'){
  const spec={butcher:[5,22,7,7],beebee:[34,57,7,7],nomad:[8,8,5,5],villager:[8,8,8,7]}[part]
  if(!spec||!key.split('/').pop().startsWith('bee'))return ''
  return pair(...spec)+(key.endsWith('nectar')?pollen(spec[0]-4,spec[1]+1):'')
 }
 if(/\/bee(s)?\//.test(key)||name.startsWith('bee')){
  return pair(10,10,7,7)+(key.endsWith('nectar')?pollen(3,14)+pollen(20,14):'')
 }
 if(ns==='shiny'){
  if(name==='creeper')return lens(9,10,2,2)+lens(13,10,2,2)+path(ink,'M10 15V13L12 12 14 13V15L12 14Z')
  if(name==='horse')return lens(5,19,2,2)+lens(18,19,2,2)
  if(name==='sniffer')return lens(7,16,4,3)+lens(56,16,4,3)
  if(name==='guardian'||name==='guardian_elder')return lens(20,19,4,4)
  const spec=variants[part]||variants[name]
  return spec?pair(...spec):''
 }
 if(ns==='livingthings'&&beasts[name])return pair(...beasts[name])
 if(ns==='quark'&&key.includes('allay'))return pair(5,5,6,5)
 if(ns==='sussysniffers'&&name!=='saddle')return lens(7,16,4,3)+lens(56,16,4,3)
 if(ns==='aether'&&key.includes('/moa/'))return lens(13,34,3,3)+lens(37,34,3,3)
 if(ns==='ars_elemancy'&&key.endsWith('buncle'))return pair(6,13,13,8)
 if(ns==='ars_elemental'){
  if(name.endsWith('_mage'))return pair(8,8,8,8)
  if(name.startsWith('mermaid'))return pair(5,4,8,7)
  if(name==='slime')return pair(8,8,8,8)
 }
 if(ns==='iceandfire'){
  if(name==='amphithere')return lens(17,117,4,2)+lens(28,117,4,2)
  if(name==='hippocampus'&&/hippocampus_|rainbow/.test(part))return lens(3,8,2,2)+lens(14,8,2,2)
  if(name==='hippogryph'&&!/bridle|chest|saddle|armor/.test(part))return lens(5,77,4,2)+lens(12,77,4,2)
  if(name==='seaserpent'&&part.startsWith('seaserpent'))return lens(17,117,6,3)+lens(27,117,6,3)
  if(name==='cyclops'&&part.startsWith('cyclops_'))return lens(100,9,7,5)
  if(name==='pixie'&&part.startsWith('pixie_'))return pair(8,8,8,8)
  if(name==='siren')return pair(8,8,8,8)
  if(name==='ghost'&&!part.includes('chest'))return pair(8,8,8,8)
 }
 if(ns==='twilightforest'){
  const woodland=require('./woodland.cjs')(name)
  if(woodland)return woodland
  if(/^(adherent|redcap|snowqueen|wraith|skeletondruid|phantomskeleton|knightphantom)/.test(name))return pair(8,8,8,8)
  if(name.startsWith('tinybird'))return pair(3,3,4,4)
  if(name.startsWith('towerghast')||name.startsWith('towerboss')){
   return lens(19,21,3,3)+lens(26,21,3,3)+(name.endsWith('fire')?at(24,27,rune('#fa6426',3)):'')
  }
 }
 if(ns==='railways'&&key.includes('/custom_conductors/'))return pair(8,8,8,8)
 if(/^(merchant|christmas_merchant|red_merchant|orange_merchant|plunderer|wondering_trader)$/.test(name)){
  return pair(8,8,8,10)
 }
 if(/^(air_mage|earth_mage|fire_mage|water_mage|shady_wizard|humanoid)$/.test(name))return pair(8,8,8,8)
 return ''
}
module.exports=details

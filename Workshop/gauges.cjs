// Preserve the native aspect ratio of each HUD element. The client clips progress by the source UV.
const f=require('./arcana.cjs')(require('./fittings.cjs')(require('./base.cjs')))
const {plate,at,rot,place,fill,path,gem,group,rune,ring,round,repeat,spin,alpha,clip,frame,ramp}=f
const {b,j,q,t,e,l,s,d,u,h,v,a,m}=f.c
const {glyph}=require('./interface.cjs')
const icon=(name,tone)=>group('translate(4 4) scale(5)',glyph(name,'#'+tone[4]))
const dyes=require('./finishes.cjs')(require('./fittings.cjs')(require('./base.cjs'))).dyes
function bird(id){
 const colors={arctic:'8acdec',battle_sentry:'647184',bronze:'b87444',chicken:'fff6e6',cockatrice:'74c967',
  construction_bot:'e49d39',frozen_phoenix:'4cbbf6',gargoyle:'706b73',gilded_gharrix:'ffe168',gold:'feb035',
  medical_bot:'f2f7f5',molten:'fa4924',mossy_statue:'759542',peacock:'15aba3',phoenix:'ff8625',
  prehistoric:'966955',sentry:'96a7bb',silver:'c5d3e1',skeleton:'e4d6bd',stratus:'bbd5e9',undead:'7c9377',
  valkyrie:'e9e4fa',...dyes}
 const c=f.color(colors,id)
 if(id.includes('bot'))return plate(c,13,23,102,86,16)+plate(d,25,44,78,44,11)+
  gem(t,47,66,.85)+gem(t,81,66,.85)+(id.includes('medical')?place(44,1,41,rune(j,'heal')):plate(b,18,15,92,23))
 const beak=id.includes('skeleton')?s:id.includes('crookjaw')?j:b
 const plume=id.includes('phoenix')?a:id.includes('chicken')?j:id.includes('peacock')?u:c
 const crest=id.includes('cockatrice')?repeat(3,i=>rot(17*i,gem(j,20+i*12,30-i*5,.84))):
  id.includes('peacock')?repeat(3,i=>gem(t,26+i*16,18,.71)+gem(u,26+i*16,18,.35)):
  id.includes('prehistoric')?path(h,3,'M12 72L5 33 16 36 11 6 52 26Z',5):
    path(plume,3,'M36 50L7 17 44 25 35 4 76 29 81 48Z',5)
 const face=path(c,3,'M12 113L24 60 17 45 46 24 86 29 102 55 92 94 60 120Z',6)+
  path(c,4,'M26 48L45 29 86 33 52 39 36 65Z')+path(c,1,'M21 105L42 98 61 108 86 89 59 116Z')
 const bill=path(beak,3,'M73 80L90 59 112 67 124 90 100 85 91 98Z',5)+path(beak,5,'M85 71L92 65 111 73Z')
 const armor=/sentry|statue|valkyrie|gargoyle/.test(id)
 const detail=id.includes('skeleton')?path(d,2,'M33 65L46 79 37 103 26 93Z'):
   id.includes('chicken')?gem(j,86,97,.73):id.includes('undead')?gem(j,66,62,.39):''
 return crest+face+bill+round(d,66,62,.38)+gem(q,61,56,.39)+detail+
  (armor?plate(s,23,30,78,19,4)+gem(b,63,39,.62):id.includes('moa')?'':gem(q,39,84,.55))
}
function heart(key){
 const has=x=>key.includes(x)
 const shade=has('absorbing')?b:has('poisoned')?l:has('frozen')?e:has('withered')?d:
  has('virulence')?v:has('brittleness')?s:has('utheric')?j:t
 const tone=has('blinking')?shade.map((x,i)=>i===0?x:shade[Math.min(5,i+1)]):shade
 let body=f.heart(tone)
 if(has('brittleness'))body=rune(tone,'chest')
 if(has('utheric'))body=rune(tone,'water')
 if(has('empty'))body=alpha(.36,body)
 if(has('hardcore'))body+=path(q,5,'M31 44L56 57H33Z M97 44L72 57H95Z')
 if(has('lethal'))body+=place(30,43,65,rune(d,'death'))
 if(has('shard'))body+=gem(q,64,60,.61)
 return has('half')?clip('left','M0 0H64V128H0Z',body):body
}
function mechanism(key,name){
 const has=x=>key.includes(x)
 if(has('/dye_color/'))return f.drop(ramp(dyes[name]))
 if(has('/conduit_icon/')){
  const symbol=has('fluid')?'water':has('energy')?'bolt':has('redstone')?'spark':'earth'
  const tone=has('ender_')?v:has('enhanced_')?b:has('pressurized')?t:s
  const ink=has('fluid')?e:has('energy')?b:has('redstone')?j:q
  return plate(tone,7,7,114,114,24)+plate(d,17,17,94,94,18)+place(23,23,82,rune(ink,symbol))
 }
 if(has('machine_state')){
  const [tone,sign]={active:[l,'check'],error:[j,'alert'],disabled:[s,'cross'],idle:[b,'clock']}[name]
  return has('_new/')?icon(sign,tone):round(d,64,64,1.34)+place(20,20,88,icon(sign,tone))
 }
 if(has('smelter'))return name==='alloys'?rune(s,'item'):name==='all'?icon('infinity',t):rune(a,'fire')
 if(has('glass_collision'))return place(0,1,95,rune(b,has('animals')?'paw':'life'))+
  place(58,58,70,has('pass')?icon('check',l):icon('cross',j))
 if(has('glass_lighting'))return name==='emitting'?rune(b,'rays'):rune(s,'rays')+icon('slash',j)
 const percent=Number(name.split('_').at(-1))
 if(percent)return plate(d,5,83,118,31,6)+plate(t,10,89,108*percent/100,19,3)+
  place(24,4,80,rune(q,has('more')?'up':'down'))
 return icon({ignore:'slash',not_damageable:'shield',is_damageable:'sword',
  only_damaged:'alert',not_damaged:'check'}[name],s)
}
module.exports=(key,[width,height])=>{
 const name=key.split('/').pop(),has=x=>key.includes(x),bg=has('background')
 const factor=Math.max(2,Math.min(16,2*Math.round(64/Math.min(32,Math.max(width,height)))))
 const w=factor*width,hgt=factor*height
 const square=body=>group('scale('+w/128+' '+hgt/128+')',body)
 const center=body=>place((w-Math.min(w,hgt))/2,(hgt-Math.min(w,hgt))/2,Math.min(w,hgt),body)
 const track=(tone,back=bg)=>{
  const edge=Math.min(w,hgt)*.16
  return plate(back?d:tone,0,0,w,hgt,edge)+plate(back?tone:d,edge,edge,w-2*edge,hgt-2*edge,edge*.5,true)+
   (back?alpha(.74,fill(d,1,edge,edge,w-2*edge,hgt-2*edge)):fill(tone,4,edge,edge,w-2*edge,hgt-2*edge))
 }
 function draw(){
  if(has('/skins/'))return square(bird(name))
  if(/heart|brittleness|utheric/.test(key))return square(heart(key))
  if(has('boss_bar')||has('cooldown'))return track(has('sun_')?a:has('valkyrie')?m:has('slider')?s:t)
  if(has('jumps'))return square(rune(bg?d:e,'wing'))
  if(has('incubation'))return track(b)
  if(has('lit_progress'))return square(alpha(has('transparent')?.53:1,rune(bg?d:a,'fire')))
  if(has('burn_progress'))return square(rune(b,'arrow'))
  if(has('recipe_book')){
   const c=has('highlighted')?e:has('disabled')?s:b
   return plate(c,0,0,w,hgt,10)+plate(d,7,7,w-14,hgt-14,7)+
    place(10,9,hgt-18,rune(c,has('altar')?'book':has('freezer')?'frost':'life'))+
    place(w-hgt*.68,hgt*.23,hgt*.55,icon(has('enabled')?'check':'cross',has('enabled')?l:j))
  }
  if(has('infuser')){
   if(has('vertical'))return track(t)
   if(has('blocked'))return square(rune(j,'no'))
   return square(rune(t,has('left')?'back':'arrow'))
  }
  if(/dye_color|conduit_icon|machine_state|smelter|glass_|damage_filter/.test(key))return square(mechanism(key,name))
  if(has('energy_bar')){
   const broken=has('error'),tint=broken?b:t
   const ticks=repeat(13,i=>alpha(.25,fill(d,1,2,hgt*(i+1)/14,w-4,1.5)))
   const warning=plate(b,0,0,w,hgt*8/52,2)+place(w*.30,1,w*.4,icon('priority',d))
   return track(tint)+ticks+(broken?warning:'')
  }
  if(has('crosshair_wand'))return has('full')?square(rune(v,'spark')):track(v)
  if(has('/icon/'))return square(({aureal:rune(b,'spark'),souls:rune(t,'fire'),
   blood:rune(j,'water'),experience:rune(l,'gem')})[name])
  if(has('/unlock/')){
   const i=Number(name.at(-1))
   return square(alpha(1-i*.087,rot(6*i,spin(8,gem(b,64,49-5*i,.3+.55*Math.sin(i*.4))))))
  }
  if(has('research/frame')){
   const c=has('master')?b:has('advanced')?v:s
   return square(frame(c)+f.four(gem(has('highlighted')?e:c,14,14,.64))+
    (has('locked')?place(72,71,54,icon('locked',q)):''))
  }
  if(has('maneuver'))return square(icon('move',has('disabled')?s:has('highlighted')?e:b))
  if(has('/cannon/'))return track(has('depleted')?j:has('empty')?s:b,has('highlighted'))
  if(has('cannon_charge'))return track(a)
  if(has('cannon_crosshair')){
   const tick=plate(has('_hit')?l:has('miss')?j:q,56,5,16,39,3)
   return square(rot(has('aim')?0:45,f.four(tick)))
  }
  if(has('trajectory')){
   if(has('shown'))return square(icon('eye',q))
   if(has('hidden'))return square(icon('eye',s)+icon('slash',j))
   return square(rot(Number(name.at(-1))*-22,rune(b,'arc')))
  }
  if(has('selectable_item_overlay'))return square(frame(b))
  if(has('hotbar')||has('selectable_item_bar')){
   const tile=frame(has('hotbar')?s:h)
   return repeat(9,i=>place(factor*(1+20*i),factor,20*factor,tile))
  }
  throw Error(key)
 }
 return {body:draw(),w,h:hgt}
}

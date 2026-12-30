const {at,scale,path,rect,repeat,ramp,mix,bevel}=require('../surface.cjs')
const {rune,stroke,ink,ivory,brass,fade}=require('../uvart/materials.cjs')
const {eyes}=require('../uvart/fauna.cjs')
const {hues}=require('../uvart/devices.cjs')
const arsFaces=require('./faces.json')
const faces={
 piglich:[8,8,10,8],copper_golem:[8,8,8,8],controlled_zombie:[8,8,8,8],valkyrie:[8,8,8,8],
 valkyrie_queen:[8,8,8,8],flying_cow:[6,6,8,8],sheepuff:[8,8,6,6],phyg:[8,8,8,8],cow:[6,6,8,8],
 chicken:[3,3,4,6],wolf_spectral:[4,4,6,6],foxhound:[4,4,6,6],shiba:[4,4,6,6],pig:[8,8,8,8],
 slime:[8,8,8,8],wraith:[8,8,8,8],forgotten:[8,8,8,8],piglin:[8,8,10,8],rabbit:[4,4,5,4],
 moa:[4,4,5,5],aerbunny:[4,4,5,4],stoneling:[8,8,8,8],swet:[8,8,8,8],sentry:[8,8,8,8],
 zephyr:[8,8,8,8],sun_spirit:[8,8,8,8],cockatrice:[4,4,5,5],werewolf:[8,8,8,8]
}
function portrait(ns,key){
 if(/(saddle|collar|_eye|_wings|_wool|_layer|_emissive|_overlay|_lit|glow|_shine|profession|armor)/.test(key))return ''
 const markers=ns==='ars_nouveau'?arsFaces:faces
 const hit=Object.keys(markers).find(id=>key.includes('/'+id)||key.endsWith('_'+id))
 if(!hit)return ''
 const [x,y,w,h]=markers[hit]
 const angry=/angry|hostile|wilden|lich|controlled|wraith|werewolf/.test(key)
 return at(x,y,eyes(w,h,angry,angry?'#f44236':'#4ddaed',/sleeping|asleep/.test(key)))
}
const symbols={
 analog_signal_controller_box:'M4 10L6 6 8 10 10 6 12 10',
 connected_side:'M4 8H12M8 4V12',
 side:'M5 5H11V11H5Z',
 signal_block_relay_box:'M4 4H7V7H4ZM9 9H12V12H9ZM6 6L10 10',
 signal_capacitor_box:'M4 8H7M7 4V12M9 4V12M9 8H12',
 signal_controller_box:'M8 4V12M4 6H12M4 10H12',
 signal_interlock_box:'M4 4L12 12M4 12L12 4',
 signal_receiver_box:'M4 6L8 10 12 6M8 4V12',
 signal_sequencer_box:'M4 7H6V4H10V12H12',
 token_signal_box:'M4 8L8 4 12 8 8 12ZM7 8H9'
}
function rail(key,name){
 if(key.includes('signal_box/')){
  const shape=symbols[name]
  return at(2,2,bevel(ramp('#928d98'),12,12))+(shape?stroke(shape,'#423b4e',1.34):'')
 }
 if(key.includes('flux_core'))return repeat(20,i=>{
  const c=mix('#a12439','#ffbb27',i/19)
  return at(0,16*i,bevel(ramp(c),16,16)+at(8,8,rune('#711839',7)+rune(c,6)+rune(ivory,1+i*.19)))
 })
 return ''
}
function slider(key){
 const asleep=key.includes('asleep'),critical=key.includes('critical')
 const c=critical?'#ff4b37':'#52b6ff'
 const eye=path(ink,'M3 16L10 8 22 8 29 16 22 24H10Z')+path(c,'M5 16L12 9 20 9 27 16 20 23H12Z')+
  path(ink,'M16 9L19 16 16 23 13 16Z')+rect(11,12,3,3,ivory)
 const lid=stroke('M4 16L16 18 28 16',ink,2)
 return repeat(4,i=>at(i*32,32,asleep?lid:eye))+at(48,16,rune(ink,12)+rune(c,8)+rune(ivory,3))
}
// GeckoLib maps six separate faces to the torso. The north face carries the single crystal eye.
// Continue the light quartz band around the sides without repeating the eye on the back.
function amethystGolem(){
 const quartz=(w)=>path('#39244d','M0 7L'+w*.5+' 8.7 '+w+' 7V12H0Z')+
  path('#85739b','M0 7.5L'+w*.5+' 9.2 '+w+' 7.5V11L'+w*.5+' 12 0 11Z')+
  path('#e1d8ef','M0 7.5L'+w*.5+' 9.1 '+w+' 7.5V8.8L'+w*.5+' 10.9 0 8.8Z')
 const eye=path('#382044','M3.5 5.4L6 1.3 8.5 5.4 6 9.6Z')+
  path('#9058ca','M4.4 5.5L6 2.2 7.6 5.5 6 8.7Z')+
  path('#92e7ff','M5 5L6 3 7 5 6 8Z')+path('#ffffff','M5 5L6 3V7Z')+
  path('#dab1fa','M0 2L1.8 .3H5L3 1.3ZM7 .3H10.2L12 2 9 1.3Z')
 const point=path('#a06ae1','M1 8L3 3 5 4 6 0 9 4 10 3 11 8Z')+
  path('#f5daff','M4 6L6 0 7 2ZM8 6L10 3 10.4 4Z')+path('#714eaf','M6 0L8 3 6 7 7 2Z')
 return quartz(12)+eye+at(0,12,quartz(12))+at(12,0,quartz(10))+at(12,12,quartz(10))+
  at(22,20,point)+at(0,24,point)
}

module.exports=(ns,key,w,h,seed)=>{
 if(ns==='ars_nouveau'&&key==='entity/amethyst_golem')return amethystGolem()
 const name=key.split('/').pop()
 if(ns==='railcraft')return rail(key,name)
 if(ns==='aether'&&key.includes('/slider/'))return slider(key)
 if(ns==='powah'&&name.startsWith('reactor_block')){
  const c=hues[name.split('_').pop()]
  return fade(.35,rect(0,0,w,h,c))
 }
 if(ns==='railways'&&key.includes('/steamcart/')){
  const frame=bevel(ramp('#434152'),16,16)
  const band=rect(1,11,14,1,brass)
  if(name.includes('vent'))return frame+repeat(4,i=>at(2,i*3+2,bevel(ramp('#84818a'),12,2)))
  if(name.includes('tank'))return frame+repeat(2,i=>at(i*10+2,0,bevel(ramp('#ae7245'),2,16)))
  if(name.includes('front')){
   const flame=name.endsWith('-active')?'#ff9431':'#504054'
   return frame+band+at(3,2,bevel(ramp(flame),4,8))+at(5,6,rune(mix(flame,ivory,.43),1.9))+
    repeat(4,i=>rect(9,2+2*i,5,1,ink))
  }
  if(name.includes('powertrain'))return frame+band+at(8,6,rune(ink,6)+rune(brass,4)+rune(ivory,2))
  return frame+band+repeat(2,i=>at(3+10*i,4,rune(brass,1.2)))
 }
 if(ns==='railways'&&key.includes('caps/'))return at(12,10,rune(ink,2.9)+rune(brass,2.1)+rune(ivory,.7))
 if(key.includes('layer_1')&&w===64&&h===32){
  const c=[brass,'#75daf4','#fd8058','#b576dc'][seed%4]
  return path(ink,'M20 20L24 22 28 20 24 24Z')+at(24,22,rune(c,1.52)+rune(ivory,.57))
 }
 if(key.includes('gloves_accessory'))return repeat(2,i=>at(44+i*4,29,rune(brass,1.34)))
 if(key.includes('/bed/')||key.includes('/sleeping_bag/')){
  return at(14,12,scale(.87,.87,stroke('M0 0H16V8H0Z',ivory,.42)+
   repeat(5,i=>at(2+i*3,4,rune(ivory,i===2?1.92:1)))))
 }
 if(ns==='stevescarts'&&key.includes('warning'))return fade(.44,rect(0,0,w,h,'#fd582d'))
 if(ns==='stevescarts'&&/fire[1-4]/.test(name)){
  const offset=Number(name.at(-1))
  return repeat(5,i=>at(i*w/5,(offset+i)%4,scale(w/16,h/16,path('#ffa131','M0 12L1 4 2 7 3 1 4 12Z'))))
 }
 if(ns==='reliquary'&&key.includes('_shot'))return at(w/2,h/2,rune(ivory,w*.25))
 return portrait(ns,key)
}

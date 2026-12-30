// The GUI metadata dimensions describe the logical rectangle. Keep borders on its sampling grid.
const {group,at,scale,rect,path,repeat}=require('./surface.cjs')
function panel(key,scaling,base){
 const {width:w,height:h,border:b}=scaling
 const mcmeta={gui:{scaling}}
 if(scaling.type==='stretch')return {body:base.body||base,mcmeta}
 if(key.includes('/switch_')){
  // Original switch icons are square. The illustrated toggle targets a wide destination.
  return {w:256,h:256,body:scale(256/base.w,256/base.h,base.body),mcmeta}
 }
 if(key==='gui/scrollbar_background'){
  const face=rect(0,0,3,3,'#251d32')+rect(1,1,1,1,'#4c4459')
  return {w:96,h:96,body:scale(32,32,face),mcmeta}
 }
 const disabled=key.endsWith('_disabled'),hot=key.endsWith('_highlighted')
 const selected=key.endsWith('_selected'),lore=key.includes('/lore_button')
 const [ink,face,light,shade]=disabled?['#2e2835','#514c56','#827b7c','#3f3542']:
  hot?['#422238','#ab602e','#ffe394','#793c2c']:
  selected?['#14374a','#277576','#9cece1','#225264']:
  lore?['#331b2a','#794533','#f2bc6f','#512538']:['#211d31','#443c51','#897989','#352d40']
 const rim=rect(0,0,w,h,ink)+rect(b,b,w-b*2,h-b*2,face)
 const edge=b*.5
 const cuts=path(light,'M0 0H'+w+'l-'+b+' '+edge+'H'+edge+'V'+(h-b)+'L0 '+h+'Z')+
  path(shade,'M'+b+' '+(h-b)+'H'+(w-b)+'V'+b+'L'+w+' 0V'+h+'H0Z')
 const unit=w>64?4:8
 return {w:w*unit,h:h*unit,body:scale(unit,unit,rim+cuts),mcmeta}
}

function animation(key,rule,base,surface,layout){
 const [count,animation]=rule
 const original=base.body||base
 const frame=i=>{
  if(count===1)return original
  if(layout)return surface(key,layout,i).body
  if(key.startsWith('particle/streamer_')){
   const angle=i*60
   return group('rotate('+angle+' 64 64)',at(64,64,scale([1,.7,.45][i%3],1,at(-64,-64,original))))
  }
  if(key==='item/undying_charm'){
   const intensity=[0,.35,.85,.24,.64,.12][i]
   return original+'<g opacity="'+intensity+'">'+
    path('#fff3b2','M64 38L70 57 88 64 70 70 64 89 58 70 40 64 58 57Z')+'</g>'
  }
  throw Error('No frame recipe for '+key)
 }
 return {body:repeat(count,i=>at(0,128*i,frame(i))),w:128,h:128*count,mcmeta:{animation}}
}

module.exports=(key,rule,base,surface,layout)=>{
 if(rule.metadata){
  const sprite=typeof base==='string'?{body:base}:base
  return {...sprite,mcmeta:{...sprite.mcmeta,...rule.metadata}}
 }
 return Array.isArray(rule)?animation(key,rule,base,surface,layout):panel(key,rule,base)
}

const {tile,plate,control,group,toggle,box}=require('../../Workshop/interface.cjs')
const aliases={
 checkmark:'check',chevron_down:'down',chevron_up:'up',dash:'minus',trash:'delete',close:'cross',refresh:'reset',
 magnifying_glass:'find',volume_none:'silent',volume_low:'low',volume_medium:'speaker',volume_high:'loud',
 volume_off:'silent',clipboard_text:'clipboard',thumbs_down:'thumbs_up'
}
module.exports=()=>key=>{
 const parts=key.split('/')
 const state=key.endsWith('disabled')?'off':key.endsWith('hovered')?'hot':key.includes('danger')?'danger':
   key.includes('primary')?'primary':key.includes('dark')?'dark':'normal'
 if(key.includes('/switch/'))return toggle(key.includes('/on/'),state)
 if(key.includes('/icons/')){
   const name=parts.at(-1)
   if(name.startsWith('battery_')){
     const level={empty:0,low:15,medium:33,full:55}[name.slice(8)]
     return control('battery')+(level?box(31,47,level,34,level<20?'#ff7658':'#62efbc',3):'')
   }
   const badge=name.match(/_(cross|plus|minus)$/)?.[1]
   const base=badge?name.slice(0,-badge.length-1):name
   const symbol=control(aliases[base]||base,state,false,badge||{volume_off:'cross',clipboard_text:'list'}[name])
   return name==='thumbs_down'?group('rotate(180 64 64)',symbol):symbol
 }
 if(/(modal|lists)\/buttons/.test(key)){
   const icon=parts.at(-2)
   return control(aliases[icon]||icon,key.endsWith('/reset')?'primary':state,true)
 }
 if(key.includes('/buttons/')||key.endsWith('/thumb'))return tile(plate(state))
 return tile(plate(state==='normal'?'paper':state,'inset'))
}

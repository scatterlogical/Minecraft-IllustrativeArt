const {control,tile,plate}=require('../../Workshop/interface.cjs')
const icons={
 arrow_next_v2:'right',arrow_previous_v2:'left',bookmark_button:'bookmark',bookmarks_first:'bookmark',
 config_button:'config',config_button_cheat:'config',craftable_first:'grid',flame:'fire',flame_empty:'fire',
 history_button:'clock',list_badge:'list',recipe_bookmark:'bookmark',recipe_transfer:'arrow',
 shapeless_icon_v2:'shuffle',tag_badge:'tag',recipe_plus_sign:'plus'
}
module.exports=()=>key=>{
 const name=key.split('/').pop()
 const state=/disabled|empty/.test(name)?'off':name.includes('pressed_highlight')?'primary':
   /highlight|^tab_selected/.test(name)?'hot':name.includes('pressed')?'pressed':'normal'
 if(key.includes('/icons/')||name==='recipe_plus_sign'){
   const icon=name.replace(/_(enabled|disabled)$/,'')
   return control(icons[icon]||icon,state,false,icon.endsWith('cheat')?'plus':icon.endsWith('first')?'up':null)
 }
 if(/button|tab|marker/.test(name))return tile(plate(state))
 return tile(plate(name==='output_slot'?'primary':'dark','inset'))
}

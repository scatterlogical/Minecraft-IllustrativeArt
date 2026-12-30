const {control,tile,plate}=require('../../Workshop/interface.cjs')
const icons={
 accept:'check',add:'plus',goto:'right',group_collapse:'up',group_expand:'down',restore:'reset',
 action_relog:'login',action_restart:'power',forward:'right',paste:'clipboard',object:'box',open_screen:'monitor',
 entry_error:'alert',entry_no:'cross',entry_ok:'check',entry_ongoing:'dots',menu:'list',scroll_down:'down',
 scroll_up:'up',increment_up:'up',increment_down:'down',keybind_clear:'cross',keybind_add:'plus'
}
module.exports=()=>key=>{
 const state=/disabled|inactive/.test(key)?'off':/highlighted/.test(key)?'hot':'normal'
 const name=key.split('/').pop().replace(/_(inactive|highlighted|disabled)/g,'')
 if(name.startsWith('action_reload'))return control('reset',state,false,
   {action_reload_data:'file',action_reload_resources:'box',action_reload_both:'plus'}[name])
 if(/background|^vertical_slider$/.test(name))return tile(plate(state==='hot'?'primary':'dark','inset'))
 if(/^(button|scroller|vertical_slider_handle)/.test(name))return tile(plate(state))
 return control(icons[name]||name,state,/action\/|scroll\/|keybind\/|menu\//.test(key))
}

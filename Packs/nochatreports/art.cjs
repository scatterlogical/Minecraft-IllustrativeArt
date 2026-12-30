const {control,group}=require('../../Workshop/interface.cjs')
const actions={
 config_reload_button:'reset',checkmark:'check',crossmark:'cross',crossmark_big:'cross',encrypted_tag:'locked',
 error_button:'alert',key_button:'key',lock_button:'locked',random_button:'shuffle',report_server_button:'alert'
}
module.exports=()=>key=>{
 const state=key.endsWith('_hovered')?'hot':key.endsWith('_disabled')?'off':'normal'
 const name=key.split('/').pop().replace(/_(disabled|hovered)$/,'')
 if(name.includes('active_button')){
   return control(name.startsWith('ncr')?'shield':'locked',state,true,name.includes('inactive')?'cross':'check')
 }
 const art=control(actions[name],state,name.endsWith('button'))
 return name==='crossmark'?group('translate(16 16) scale(.75)',art):art
}

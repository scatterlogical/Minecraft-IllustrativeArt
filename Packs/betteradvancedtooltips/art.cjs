const {control}=require('../../Workshop/interface.cjs')
const icons={
 error:'cross',no:'cross',patched_component:'box',prototype_component:'box',warn:'alert',yes:'check',
 banner_pattern:'flag',block:'box',enchantment:'book',entity_type:'person',instrument:'music',item:'sword',
 painting_variant:'painting'
}
module.exports=()=>key=>{
 const name=key.split('/').pop()
 const badge=key.includes('/tag/')?'tag':{error:'alert',patched_component:'plus',prototype_component:'question'}[name]
 return control(icons[name]||name,'normal',false,badge)
}

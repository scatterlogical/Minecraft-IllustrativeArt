const {control,tile,plate}=require('../../Workshop/interface.cjs')
module.exports=()=>key=>{
 const state=key.endsWith('_disabled')?'off':key.endsWith('_focused')?'hot':'normal'
 return key.includes('blank')?tile(plate(state)):control('copy',state,true)
}

const {control,tile,plate,toggle}=require('../../Workshop/interface.cjs')
module.exports=()=>key=>{
 const state=/disabled/.test(key)?'off':/pressed/.test(key)?'pressed':/hovered|highlighted/.test(key)?'hot':
   /dark/.test(key)?'dark':'normal'
 if(key.includes('toggle'))return toggle(key.endsWith('_on'))
 if(key.endsWith('checkbox_selected'))return control('check',state,true)
 if(/background|panel|slot|slider$/.test(key))return tile(plate(state==='normal'?'paper':state,'inset'))
 return tile(plate(state))
}

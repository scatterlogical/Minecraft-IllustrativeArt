// Shared recipes for standalone GUI sprites in packs that also draw items or blocks.
const {plate,tile,toggle,control}=require('./interface.cjs')
module.exports=recipe=>{
 const [icon,state,badge]=recipe.split(' ')
 if(icon==='on'||icon==='off')return toggle(icon==='on',state)
 if(icon==='panel'||icon==='slot')return tile(plate(state,icon==='slot'?'inset':''))
 return control(icon.replace('!',''),state,icon.startsWith('!'),badge)
}

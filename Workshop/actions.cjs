// Shared recipes for standalone GUI sprites in packs that also draw items or blocks.
const {plate,tile,toggle,control}=require('./interface.cjs')
module.exports=recipe=>{
 const [icon,state,badge,extra]=recipe.split(' ')
 if(extra!==undefined||!['dark','paper','hot','primary','normal','off'].includes(state)){
   throw Error('Invalid GUI recipe '+recipe)
 }
 if(icon==='on'||icon==='off')return toggle(icon==='on',state)
 if(icon==='panel'||icon==='slot')return tile(plate(state,icon==='slot'?'inset':''))
 return control(icon.replace('!',''),state,icon.startsWith('!'),badge)
}

const {tile,plate,control,glyph,group}=require('../../Workshop/interface.cjs')
const icons={
 misc:'dots',unknown:'question',shoes:'feet',charm_icon:'charm',accessories_open_icon:'ring',reset_icon:'reset',
 back_dark:'left',line:'list',unused_slots:'grid'
}
module.exports=()=>key=>{
 const name=key.split('/').pop().replace(/_(hovered|disabled|highlighted|shown|hidden)$/,'')
 const state=/hovered|highlighted/.test(key)?'hot':/disabled/.test(key)?'off':'normal'
 if(name==='button')return tile(plate(state))
 if(key.includes('/slot/')||key.includes('/group/')){
   return group('translate(10 10) scale(4.5)',glyph(icons[name]||name,'#b8ad9e'))
 }
 if(name==='back')return control('left')
 return control(icons[name],state,name==='accessories_open_icon',key.endsWith('hidden')?'slash':null)
}

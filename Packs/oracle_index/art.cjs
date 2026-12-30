const {plate}=require('../../Workshop/interface.cjs')
module.exports=()=>key=>{
 const state={danger:'danger',dark:'dark',hover:'hot',disabled:'off',important:'primary',note:'note',
   pressed:'pressed',warning:'normal',cell:'dark'}[key.split('_').pop()]
 return plate(state||'paper',key.endsWith('cell')?'inset':'')
}

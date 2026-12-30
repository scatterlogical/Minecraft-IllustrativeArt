const {control,plate}=require('../../Workshop/interface.cjs')
module.exports=()=>key=>key.endsWith('search')?control('find'):plate(key.includes('dark')?'dark':'paper',
 key.endsWith('inset')?'inset':'')

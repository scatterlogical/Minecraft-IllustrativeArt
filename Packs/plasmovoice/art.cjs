const {control,group,trace}=require('../../Workshop/interface.cjs')
const names={
 microphone:'mic',activation:'power',addons:'plus',advanced:'config',devices:'headset',hotkeys:'key',
 overlay:'layout',volume:'loud',warning:'alert'
}
module.exports=()=>key=>{
 const disabled=key.endsWith('_disabled')
 const [name,mode]=key.split('/').pop().replace('_disabled','').split('_')
 const badges={group:'person',disconnected:'cross',not:'question',menu:'list',whisper:'low',muted:null}
 const icon=control(names[name]||name,disabled?'off':'normal',false,mode in badges?badges[mode]:mode)
 if(mode!=='muted'&&(!disabled||key.includes('/tabs/')))return icon
 const line='M18 17L110 111'
 return icon+trace(line,'#221d32',22)+trace(line,disabled?'#c1b9ca':'#ff544a',12)
}

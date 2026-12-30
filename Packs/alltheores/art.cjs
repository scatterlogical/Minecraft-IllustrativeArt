module.exports=kit=>{
 const f=require('../../Workshop/metallurgy.cjs')(kit)
 const bases={deepslate:'544e61',end:'dedca7',nether:'8d4038',other:'514457'}
 return key=>key.startsWith('item/')?f.part(f.metal(key),key):f.ore(f.ramp(bases[key.split('/')[1].split('_')[0]]),
  f.metal(key))
}

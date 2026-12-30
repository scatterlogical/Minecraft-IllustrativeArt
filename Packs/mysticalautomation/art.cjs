module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {s,d,l,t}=f.c
 const icons={awakening:'star',crafter:'gear',enchanternator:'book',farmer:'plant',fertilizer:'spore',
  infuser:'water',infusion:'rays'}
 return key=>f.machine(s,f.rune(key.endsWith('_on')?t:l,icons[key.slice(6).split('_')[0]]))+
  f.plate(key.endsWith('_on')?l:d,84,99,28,9)
}

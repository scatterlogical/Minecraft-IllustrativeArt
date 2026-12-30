module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 return key=>{
  if(key.includes('ritual'))return f.spell(key)
  if(key.endsWith('vapor'))return f.rune(key.includes('heavy')?f.c.t:f.c.e,'mist')
  return f.charm(key,f.hue(key))
 }
}

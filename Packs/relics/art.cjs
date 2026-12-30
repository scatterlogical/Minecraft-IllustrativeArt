module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {s,d,v,j,w,t,b,q,l}=f.c
 const icons={anti_heal:'no',bleeding:'water',confusion:'wind',glitch:'field',immortality:'heart',
  paralysis:'bolt',stun:'star',vanishing:'mist'}
 return key=>{
  if(key.startsWith('abilities/'))return require('./abilities.cjs')(key)
  const name=key.split('/').pop()
  if(icons[name])return f.rune(name==='bleeding'||name==='anti_heal'?j:v,icons[name])
  if(name.endsWith('meatball'))return f.round(name.startsWith('raw')?j:w,64,64,1.08)+f.gem(q,47,58,.54)
  if(name==='golden_tooth')return f.path(b,3,'M11 27L31 9 61 23 99 10 115 37 85 118 62 64 31 118Z',5)+
   f.path(b,5,'M20 29L32 17 51 29 25 44Z')
  if(name==='pet_bone')return f.rot(39,f.plate(q,54,17,20,94)+f.repeat(4,i=>f.round(q,52+i%2*24,21+(i>>1)*86,.38)))
  if(name.endsWith('bottle'))return f.flask(l)
  throw Error(key)
 }
}

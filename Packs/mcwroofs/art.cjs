module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 return key=>{
  if(key.endsWith('bamboo_block'))return f.rot(90,f.boards(f.ramp(f.timber.bamboo),8))
  const m=f.match(f.dyes,key)?f.color(f.dyes,key):f.c.s
  return f.fill(m,3)+f.plate(m,-8,13,144,102,10,true)+f.fill(m,1,0,82,128,24)+f.fill(m,5,0,7,128,3)+
   (key.includes('water')?f.fill(f.c.u,3,0,28,128,72)+f.path(f.c.e,4,'M8 52L86 39 48 52Z'):'')
 }
}

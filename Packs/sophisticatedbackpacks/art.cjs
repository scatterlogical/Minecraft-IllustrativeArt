module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {d,h,s,b,t,v,j,l,q}=f.c
 const grades=[h,s,b,t,v]
 return key=>{
  const has=k=>key.includes(k)
  if(has('conversion')||has('downgrade')){
   const levels=key.match(/[0-4]/g).map(Number)
   const start=levels.length===2?Number(levels[0]):0,end=levels.at(-1)
   return f.seal(grades[start],f.arrow(has('downgrade')?j:grades[end],64,64,1.87,has('downgrade')?90:-90))+
    f.repeat(end,i=>f.plate(grades[end],28+19*i,91,15,9))
  }
  const icon=has('sawmill')?f.wheel(s):has('alchemy')?f.flask(l):has('jukebox')?f.disc(v):
   has('catcher')?f.figure(t):has('omega')?f.box(v):f.ring(q,37,64,.88)+f.ring(q,91,64,.88)
  return f.seal(has('advanced')?b:has('survival')?l:has('infinity')?v:s,icon)
 }
}

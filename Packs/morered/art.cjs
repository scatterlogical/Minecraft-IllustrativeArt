module.exports=kit=>{
 const f=require('../../Workshop/signals.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const segments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg',
  'abcefg','cdefg','adef','bcdeg','adefg','aefg']
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('symbol'))return f.gate(n)
  if(has('network'))return f.pipe(f.hueFor(n,d),has('bundled')?b:s)
  if(has('hexidec')){
   if(has('side')||has('back'))return has('side')?f.strip(d):port(s,j)
   return slab(d)+repeat(7,i=>{
    const ink=segments[index].includes('abcdefg'[i])?j:d
    return i%3===0?plate(ink,34,[9,103,56][i/3],60,16):plate(ink,i<3?90:22,i===1||i===5?20:67,16,42)
   })
  }
  if(has('torch'))return plate(h,56,29,16,99)+gem(j,64,28,1.37)
  if(has('spool'))return f.spool(has('redwire')?j:d)
  if(has('ingot'))return f.ingot(j)
  if(has('rod'))return f.pipe(h,j)
  if(has('wire'))return plate(j,0,49,128,30)
  throw Error(key)
 }
}

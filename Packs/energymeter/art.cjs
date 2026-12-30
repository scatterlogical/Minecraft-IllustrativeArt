module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const front=has('front'),strip=n.replace('_front','')
  const edges={normal:'urdl',middle:'',horizontal:'ud',vertical:'lr'}[strip]??strip.split('_')[1]
  return fill(front?d:s,front?1:3)+[...edges].map(direction=>rot('urdl'.indexOf(direction)*90,
   plate(front?t:d,0,0,128,13,2)+(has('corner')?f.pin(64,7,.67):''))).join('')
  throw Error(key)
 }
}

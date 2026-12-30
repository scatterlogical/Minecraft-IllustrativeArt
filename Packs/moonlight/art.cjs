module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(folder('gui_slots')){
   const icon=has('banner')?plate(s,25,8,12,112)+plate(s,32,12,72,74):has('map')?f.paper(q)+small(f.aim(d)):
    has('pane')?small(frame(s),98):f.paper(q)
   return f.alpha(.58,f.neutral(icon))
  }
  if(has('spawn'))return has('top')?port(h):f.control(h,rune(has('_on')?l:has('_off')?j:q,'life'))
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {match,dyes,color,alpha,fill,path,four,rot,repeat,plate,c}=f
 const neighbours=require('../../Workshop/neighbours.cjs')
 return (key,rule)=>{
  const m=match(dyes,key)?color(dyes,key):c.e
  const dark=key.startsWith('tinted'),clear=key.startsWith('clear'),rough=key.startsWith('scratched')
  const edge=key.endsWith('_edge')
  const shade=dark?.52:clear?.08:.19
  const pane=alpha(shade,fill(m,dark?1:3))
  const trim=four(plate(m,0,0,128,4,1))
  const glint=path(m,5,'M9 36L36 9H47L9 47Z M16 48L43 21 33 36Z M91 115L114 92 108 107Z')
  const scratch=repeat(4,i=>rot(i*90,path(m,4,'M11 79L53 43 25 71Z M55 51L61 46 56 53Z')))
  const centre=pane+alpha(clear?.13:.49,glint)+(rough?alpha(.43,scratch):'')
  if(rule){
   const opacity=key==='clear_glass/clear_glass'?1:clear?.35:.82
   const border=alpha(opacity,plate(m,0,0,128,dark?6:4,1))
   const corner=alpha(opacity,path(m,3,'M0 0H6L4 4 0 6Z'))
   return neighbours(f,'connectedglass',key,rule,centre,border,corner)
  }
  return centre+(edge?trim:'')
 }
}

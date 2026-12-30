module.exports=kit=>{
 const {match,dyes,color,alpha,fill,path,four,rot,repeat,plate,c}=require('../../Workshop/finishes.cjs')(kit)
 return key=>{
  const m=match(dyes,key)?color(dyes,key):c.e
  const dark=key.startsWith('tinted'),clear=key.startsWith('clear'),rough=key.startsWith('scratched')
  const edge=key.endsWith('_edge')
  const shade=dark?.52:clear?.08:.19
  const pane=alpha(shade,fill(m,dark?1:3))
  const trim=four(plate(m,0,0,128,4,1))
  const glint=path(m,5,'M9 36L36 9H47L9 47Z M16 48L43 21 33 36Z M91 115L114 92 108 107Z')
  const scratch=repeat(4,i=>rot(i*90,path(m,4,'M11 79L53 43 25 71Z M55 51L61 46 56 53Z')))
  return pane+alpha(clear?.13:.49,glint)+(rough?alpha(.43,scratch):'')+(edge?trim:'')
 }
}

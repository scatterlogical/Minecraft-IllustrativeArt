module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const camera=(c,gui)=>plate(d,10,29,108,77,11)+plate(c,12,23,104,29)+plate(d,22,13,19,11)+
  ring(c,68,67,.97)+round(gui?u:t,68,67,.52)+gem(q,62,61,.5)
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=has('gold')?b:s,count=has('three')?3:has('two')?2:1
  if(has('stand'))return item?line(s,'M19 112L64 28 112 112M64 28V115',9)+plate(d,29,10,70,21):f.pipe(d,s)
  if(has('flash'))return item?plate(c,41,48,46,69)+plate(d,17,12,94,60)+plate(q,24,18,80,39):f.switcher(d,q)
  if(has('frame')){
   const wood=has('glass')?e:h
   const trim=has('back')?slab(wood):frame(wood)+small(frame(wood),has('small')?96:has('medium')?105:114)
   return item?small(trim,109):trim
  }
  if(has('lightroom'))return has('bottom')?slab(d):has('side')?f.strip(h):has('top')?port(d,has('printing')?j:s):
   f.panel(h,rune(q,'field'),has('printing'))
  if(has('film'))return rot(-20,plate(d,19,18,62,92)+plate(has('color')?o:s,22,31,56,61)+
   plate(has('developed')?h:d,77,26,32,69)+repeat(4,i=>plate(q,96,29+i*17,7,8,1))+
   (has('high')?place(26,37,45,f.bolt(q)):''))
  if(has('album'))return f.book(has('signed')?v:h)+
   (n==='album'?'':repeat(count,i=>plate(q,39,36+i*17,52,11)))
  if(has('projector'))return small(port(d,has('broken')?j:v),99)
  if(has('photograph'))return repeat(count,i=>rot((i-1)*11,plate(has('aged')?h:q,22,14,85,98)+
   plate(has('aged')?o:t,28,22,73,66)+place(38,33,56,rune(q,'spike'))))
  if(has('sheet'))return f.paper([q,t,m,b][count])
  if(has('camera'))return camera(c,has('gui'))
  if(has('lens'))return ring(c,64,64,1.49)+round(t,64,64,.84)+gem(q,50,50,.68)
  if(has('selfie'))return rot(39,plate(s,55,21,18,105)+plate(d,32,9,64,25))
  if(has('viewfinder'))return small(frame(c),92)+small(f.aim(q),60)
  throw Error(key)
 }
}

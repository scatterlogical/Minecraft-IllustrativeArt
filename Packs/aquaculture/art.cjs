module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const scales={arapaima:[l,j],atlantic_cod:[h,b],atlantic_halibut:[s,h],atlantic_herring:[e,s],bayad:[h,s],
  blackfish:[d,s],bluegill:[t,b],boulti:[s,t],brown_shrooma:[h,q],brown_trout:[h,j],capitaine:[s,b],carp:[b,h],
  catfish:[d,e],gar:[l,s],minnow:[e,l],muskellunge:[l,b],pacific_halibut:[s,u],perch:[b,l],pink_salmon:[m,s],
  piranha:[s,j],pollock:[s,l],rainbow_trout:[e,m],red_grouper:[j,b],red_shrooma:[j,q],smallmouth_bass:[l,d],
  synodontis:[h,d],tambaqui:[d,a],tuna:[u,s]}
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('trap'))return f.grille(h)+f.grille(h,true)+frame(s)
  if(has('hook')){
   const c=has('quartz')?q:has('soul')?h:has('glow')?b:v
   return has('double')?place(1,5,86,f.hook(c))+place(42,33,86,f.hook(c)):
    f.hook(c)+(has('note')?place(3,67,55,rune(b,'music')):'')
  }
  if(n==='jellyfish')return place(36,36,56,round(m,64,43,.77)+repeat(4,i=>plate(v,27+i*20,56,11,53)))
  const [body,fin]=scales[n]
  return place(27,29,74,f.fish(body)+repeat(3,i=>plate(fin,47+i*12,51+i*3,7,22))+
   (has('shroom')?plate(body,43,21,43,22):''))
  throw Error(key)
 }
}

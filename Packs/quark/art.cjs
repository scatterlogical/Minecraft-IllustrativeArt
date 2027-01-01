module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const woods=f.palette({ancient:'65535d',azalea:'9b9054',blossom:'d79293'})
 return key=>{
  if(key.startsWith('block/'))throw Error('Placed artwork belongs in block-recipes.cjs')
  if(key.startsWith('entity_icon/'))return require('./faces.cjs')(key)
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=woods(n)
  if(has('magnet'))return has('side')?plate(j,0,48,128,32):small(rune(has('north')?j:u,has('north')?'up':'down'))
  if(has('track')){
   const gap=has('wide')?48:has('narrow')?25:37
   return small(rot(30,repeat(4,i=>f.board(c,5,6+i*32,118,18,i))+
    repeat(folder('track_incomplete')?1:2,i=>plate(s,56+(i*2-1)*gap,0,16,128))),90)
  }
  if(has('chute'))return item?small(port(s),97):has('side')?f.strip(s):port(d)
  if(has('randomizer'))return small(f.control(h,rune(has('off')?d:j,has('left')?'back':has('right')?'arrow':'twin')),
   item?100:128)
  if(has('bars'))return plate(b,55,0,18,128)
  if(has('cloud'))return f.glass(q)+f.alpha(.48,f.canopy(q))
  if(has('furnace'))return slab(d)+f.grille(s)
  return f.draw(key,c,s)
  throw Error(key)
 }
}

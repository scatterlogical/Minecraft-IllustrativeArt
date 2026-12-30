module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {path,rot,plate,board,repeat,ring,pave}=f
 const rocks={...f.rock,asurine:'587b9e',crimsite:'a94348',limestone:'e6cd9e',ochrum:'c88a27',scoria:'87413d',
  scorchia:'553339',veridium:'43837b',rose_quartz:'e77d95'}
 const neighbours=require('../../Workshop/neighbours.cjs')
 return (key,rule)=>{
  const [name,pattern]=key.slice(6).split('_window_')
  if(!pattern){
   const c=f.color(rocks,key)
   if(rule){
    const wall=key.endsWith('_brick')?pave(c,'running_bond'):f.ashlar(c,0,0,128,128)
    const trim=path(c,0,'M0 0H128L124 5H4Z')+path(c,4,'M2 1H126L123 3H5Z')
    return neighbours(f,'rechiseledcreate',key,rule,wall,trim,path(c,0,'M0 0H6L5 5 0 6Z'))
   }
   if(/brick/.test(key))return pave(c,'running_bond')
   if(/tiles|squares/.test(key))return pave(c,key.endsWith('tiles')?'diamond_paving':'square_paving')
   if(key.endsWith('crushed'))return pave(c,'flagstone')
   return f.ashlar(c,0,0,128,128)+(key.endsWith('chiseled')?ring(c,64,64,1.34):'')
  }
  const m=f.ramp(f.timber[name])
  // Both cube ends use the same full plank face for every window in a timber family.
  if(pattern.endsWith('_end'))return f.boards(m,4)
  if(pattern==='covered_side'){
   // Paper fills every covered pane, including the borderless cells on the simple Fusion sheet.
   const paper=f.fill(kit.paper,5)+path(kit.paper,4,'M0 0H128V8H7V128H0Z M128 81V128H72L109 113Z')+
    f.alpha(.28,path(kit.paper,4,'M12 108L49 28 45 66Z M86 93L108 14 109 46Z'))
   const divider=rot(90,board(m,0,60,128,8))
   const joint=f.four(board(m,0,0,128,8))
   const rail=board(m,0,0,128,16)
   return neighbours(f,'rechiseledcreate',key,rule,paper+divider+joint,rail,plate(m,0,0,16,16,1))
  }
  const glass=f.alpha(.18,f.fill(f.c.e,4))+f.alpha(.63,path(f.c.q,5,'M13 74L65 15 91 12Z M64 113L109 64 98 84Z'))
  const rim=f.four(board(m,0,0,128,pattern.startsWith('slim')?6:12))
  const grid=n=>repeat(n,i=>plate(m,(i+1)*128/(n+1)-4,0,8,128,2))
  const bars=grid(1)+rot(90,grid(1))
  const styles={
   slim:grid(1),large:'',bars:grid(3),
   rounded:f.four(path(m,3,'M9 44L9 8H46L23 23Z',2))+bars,panes:bars,diagonal:rot(45,bars),
   tiles:grid(3)+rot(90,grid(3)),swirling:f.four(path(m,3,'M0 57L71 54 96 86 66 64H0Z',2))
  }
  const style=pattern.split('_')[0]
  if(!(style in styles))throw Error(key)
  const detail=styles[style]
  if(rule){
   const depth=style==='slim'?6:12
   return neighbours(f,'rechiseledcreate',key,rule,glass+detail,
    board(m,0,0,128,depth),plate(m,0,0,depth,depth,1))
  }
  return glass+detail+rim
 }
}

module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {path,rot,plate,board,repeat,ring,at,pave}=f
 const rocks={...f.rock,asurine:'587b9e',crimsite:'a94348',limestone:'e6cd9e',ochrum:'c88a27',scoria:'87413d',
  scorchia:'553339',veridium:'43837b',rose_quartz:'e77d95'}
 return key=>{
  const [name,pattern]=key.slice(6).split('_window_')
  if(!pattern){
   const c=f.color(rocks,key)
   if(/brick/.test(key))return pave(c,'running_bond')
   if(/tiles|squares/.test(key))return pave(c,key.endsWith('tiles')?'diamond_paving':'square_paving')
   if(key.endsWith('crushed'))return pave(c,'flagstone')
   return f.ashlar(c,0,0,128,128)+(key.endsWith('chiseled')?ring(c,64,64,1.34):'')
  }
  const m=f.ramp(f.timber[name])
  const glass=f.alpha(.18,f.fill(f.c.e,4))+f.alpha(.63,path(f.c.q,5,'M13 74L65 15 91 12Z M64 113L109 64 98 84Z'))
  const rim=f.four(board(m,0,0,128,pattern.startsWith('slim')?6:12))
  const grid=n=>repeat(n,i=>plate(m,(i+1)*128/(n+1)-4,0,8,128,2))
  const bars=grid(1)+rot(90,grid(1))
  const styles={
   slim:grid(1),large:'',bars:grid(3),covered:repeat(6,i=>board(m,0,10+19*i,128,13,i)),
   rounded:f.four(path(m,3,'M9 44L9 8H46L23 23Z',2))+bars,panes:bars,diagonal:rot(45,bars),
   tiles:grid(3)+rot(90,grid(3)),swirling:f.four(path(m,3,'M0 57L71 54 96 86 66 64H0Z',2))
  }
  const style=pattern.split('_')[0]
  if(!(style in styles))throw Error(key)
  const detail=styles[style]
  return pattern.endsWith('_end')?board(m,0,56,128,16)+at(0,56,f.group('scale(1 .125)',detail)):glass+detail+rim
 }
}

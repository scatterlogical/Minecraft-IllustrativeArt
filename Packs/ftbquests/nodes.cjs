// White alpha masks are tinted independently by the quest renderer.
const {at,scale,path}=require('../../Workshop/surface.cjs')
const {glyph,trace}=require('../../Workshop/interface.cjs')
const polygon=(count,angle,radius)=>'M'+Array.from({length:count},(_,i)=>{
 const a=angle+i*2*Math.PI/count,r=radius(i)
 return (r*Math.cos(a)).toFixed(3)+' '+(r*Math.sin(a)).toFixed(3)
}).join('L')+'Z'
const shapes={
 circle:polygon(48,0,()=>63),diamond:'M0 -63L63 0 0 63 -63 0Z',square:'M-62 -62H62V62H-62Z',
 gear:polygon(40,Math.PI/40,i=>i%4<2?62:51),
 heart:'M0 57L-49 9C-89 -38 -29 -76 0 -37C29 -76 89 -38 49 9Z',
 hexagon:polygon(6,0,()=>63),octagon:polygon(8,Math.PI/8,()=>66),pentagon:polygon(5,-Math.PI/2,()=>63),
 rsquare:'M-44 -62H44Q62 -62 62 -44V44Q62 62 44 62H-44Q-62 62 -62 44V-44Q-62 -62 -44 -62Z'
}
module.exports=key=>{
 if(key.startsWith('gui/')){
  const icon={chain_link:'link',quest_locked:'locked',eraser:'edit'}[key.split('/')[1]]
  if(!icon)throw Error(key)
  const eraser='M3 13L14 2 22 10 11 21H10Z M8 8L16 16M11 21H22'
  const art=icon==='edit'?trace(eraser,'#281934',4)+trace(eraser,'#ffbfa1',2):glyph(icon,'#ffe4ac')
  return at(4,4,scale(5,5,art))
 }
 const [,name,part]=key.split('/'),d=shapes[name]
 if(!d)throw Error(key)
 const colour='#ffffff'
 const art=part==='outline'?scale(.972,.972,trace(d,colour,3.4)):
  part==='background'?scale(.86,.86,path(colour,d)):path(colour,d)
 return at(64,64,art)
}

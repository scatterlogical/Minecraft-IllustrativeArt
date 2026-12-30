module.exports=kit=>{
 const f=require('../../Workshop/joinery.cjs')(kit)
 const {plate,rot,repeat,board,boards,fill,path}=f
 const {e,s}=f.c
 return key=>{
  if(key.includes('glass')){
   if(key.endsWith('pane_top'))return plate(e,0,56,128,16)
   return f.alpha(key.includes('way')?.6:.16,fill(e,4))+path(e,5,'M8 78L55 14 79 9Z M72 116L115 65 108 82Z')+
    (key.includes('one_')?'':f.four(fill(e,3,0,0,128,key.endsWith('two')?3:6)))
  }
  const m=key.includes('iron')?s:f.color(f.swatches,key)
  if(key.endsWith('side'))return f.curtain(m,'')
  if(key.includes('curtain'))return f.curtain(m,key+(/left|right/.test(key)?'_open_middle':''))
  if(key.endsWith('diorite'))return f.ashlar(m,0,0,128,128)
  const wood=f.match(f.timber,key)
  if(key.includes('louvered'))return f.frame(m)+repeat(7,i=>plate(m,10,i*15+11,108,16,4))
  return (wood?rot(90,boards(m,5)):f.vent(m))+repeat(2,i=>plate(s,0,18+i*76,86,14,3)+f.pin(70,25+i*76,.82))
 }
}

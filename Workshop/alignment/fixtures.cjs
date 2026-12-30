// Dedicated face layouts for non-square tool islands and translucent model overlays.
const {at,scale,rect,path,ramp,sheet,bevel}=require('../surface.cjs')
const {fade}=require('../details/materials.cjs')

function sword(){
 const iron=ramp('#b4b4b4'),dark=ramp('#595959'),steel=ramp('#969696')
 const panels=[
  [0,0,13,9,iron],[15,0,13,4,iron],[15,5,13,4,steel],[30,0,13,9,iron],
  [13,1,2,8,dark],[28,1,2,7,dark],[15,4,1,1,steel],[27,4,1,1,steel],
  [3,9,7,9,dark],[12,9,3,9,steel],[33,9,7,9,dark],[43,10,11,4,iron],[43,14,7,4,steel],
  [55,10,3,7,dark],[1,18,13,7,steel],[14,18,1,1,dark],[15,18,15,8,iron],[31,18,11,8,steel],
  [1,25,11,1,dark],[0,26,12,5,steel],[0,31,7,5,dark],[44,19,13,5,iron],[45,25,3,4,steel],
  [53,1,5,1,dark],[53,3,5,1,iron],[52,5,6,1,steel]
 ]
 const plate=(x,y,w,h,m)=>{
  const facets=scale(w,h,path(m[4],'M.09 .75L.44 .17H.55L.2 .75Z M.23 .75L.58 .17H.64L.29 .75Z'))
  const stripe=rect(1,h*.55,w-2,.7,m[1])+rect(1,h*.55,w-2,.22,m[4])
  const detail=m===dark?stripe:facets
  return at(x,y,bevel(m,w,h)+(w>4&&h>3?detail:''))
 }
 return sheet(panels.map(p=>plate(...p)).join(''))
}

function cannon(){
 const crystal=ramp('#947bbb')
 const rail=(x,y,w,h)=>at(x,y,bevel(crystal,w,h))
 const rim=(x,y,w,h)=>rail(x,y,w,1)+rail(x,y+h-1,w,1)+rail(x,y+1,1,h-2)+rail(x+w-1,y+1,1,h-2)
 const corners=rim(0,0,12,3)+rail(0,3,12,1)+rail(1,4,1,3)+rail(10,4,1,3)+rail(0,7,12,1)
 const trim=corners+rim(13,0,7,9)+rim(0,8,8,8)+rim(17,12,9,10)+rim(0,28,19,4)+rail(15,29,1,2)
 return sheet(fade(.2,rect(0,0,32,32,crystal[3]))+fade(.5,trim),32,32)
}

function window(){
 const m=ramp('#505463')
 const edge=bevel(m,16,1)+at(0,15,bevel(m,16,1))+at(0,1,bevel(m,1,14))+at(15,1,bevel(m,1,14))
 const glass=fade(.21,rect(1,1,14,14,'#32ac77'))+
  fade(.25,path('#ceffe7','M1 8L8 1H10L1 10Z M6 15L15 6V7L7 15Z'))
 return sheet(edge+glass,16,16)
}

const fixtures={
 'industrialforegoing:item/infinity_sword':sword,
 'ars_technica:block/arcane_cannon':cannon,
 'rftoolspower:block/dimcell/dimensionalcellwindows':window
}
module.exports=(ns,key)=>fixtures[ns+':'+key]?.()

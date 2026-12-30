module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {plate,rot,repeat,gem,ring,path,at}=f
 const {b,d,s}=f.c
 return key=>{
  const name=key.split('/')[1],has=t=>name.includes(t)
  const m=has('iron')||has('guardian')||has('vintage')?s:d
  const mesh=has('mesh'),gap=has('expanded')?32:16
  const grid=repeat(13,i=>rot(45,plate(m,i*gap-40,-39,5,206,1)))
  if(mesh)return grid+rot(90,grid)+(has('fence')?plate(m,0,has('top')?4:112,128,12):'')
  const count=has('bastion')||has('fortress')?2:has('panelled')?3:4
  const bar=plate(m,0,has('bottom')?104:24,128,12,3)
  const pickets=repeat(count,i=>at((i+.5)*128/count,0,
   plate(m,-6,has('top')?21:-5,12,136,3)+(has('top')?gem(has('acorn')?b:m,0,19,1.04):'')+
   (has('gothic')||has('cathedral')?path(m,3,'M0 14L-16 65 0 47 16 65Z',3):'')+
   (has('ornate')||has('vintage')||has('majestic')?ring(b,0,67,.46):'')))
  if(has('curved'))return bar+pickets+repeat(has('double')?2:1,i=>ring(s,64,48+i*55,1.02))
  if(has('twilight')||has('guardian'))return bar+pickets+rot(45,plate(m,29,29,70,70,9,true))+gem(b,64,64,1.6)
  return bar+pickets+(has('panelled')?plate(m,0,39,128,46):'')
 }
}

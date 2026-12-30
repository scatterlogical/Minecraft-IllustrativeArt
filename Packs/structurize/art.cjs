module.exports=kit=>{
 const f=require('../../Workshop/joinery.cjs')(kit)
 const {plate,at,fill,board,boards,rot,repeat,frame,pin,ring,gem}=f
 const {s,h,b,q,d,l}=f.c
 const colors={...f.timber,...f.dyes,blackstone:'443e50',moss:'818946',clay:'b46849',slate:'556171',thatched:'cb974e',
  beige:'cda979',cream:'e5d0aa',cactus:'779751'}
 return key=>{
  const [type,kind]=key.split('/'),name=key.split('/').pop(),has=t=>name.includes(t)
  const hue=f.match(f.timber,key)||f.match(f.dyes,key)||f.match(colors,key)
  const m=hue?f.ramp(colors[hue]):h
  if(type==='item'){
   if(name==='buildtoolplusplus'){
    const frame=plate(h,2,2,124,11)+plate(h,2,114,124,11)+plate(h,2,10,12,107)+plate(h,114,10,12,107)
    const bricks=repeat(3,i=>repeat(3-i,j=>plate(i===2?q:b,14+i*16+34*j,98-16*i,32,16,3)))
    return frame+bricks+repeat(2,i=>plate(b,31+39*i,33,27,9,2)+plate(b,40+39*i,24,9,27,2))+
     f.four(pin(10,10,.79))
   }
   if(has('barrel'))return rot(has('onside')?90:0,plate(h,20,8,88,112,16)+repeat(2,i=>plate(d,17,21+i*71,94,12)))
   if(has('door'))return plate(l,35,6,58,116)+ring(h,64,36,.57)+pin(79,72,.86)
   if(has('caliper'))return rot(36,plate(s,54,9,14,114)+repeat(2,i=>plate(s,32,18+i*44,66,12)))
   return rot(38,plate(h,57,28,14,93)+ring(has('gold')?b:s,64,31,.73)+gem(has('tag')?l:has('shape')?s:b,64,31,.89))
  }
  if(kind==='bricks')return f.pave(m,has('stone')?'flagstone':'running_bond')
  if(kind==='cactus')return has('plank')?boards(l,4):has('upper')||has('trap')?
   frame(l)+f.four(plate(l,56,9,16,56)):boards(l,5)+frame(h)+pin(112,19,1)
  if(kind==='barrel_dec')return has('side')?rot(90,boards(h,6))+repeat(2,i=>plate(d,0,15+i*84,128,14)):
   boards(h,5)+frame(d)+(has('top')?ring(b,86,36,.44):'')
  if(kind==='paperwall')return has('edge')||has('top')?board(m,56,0,16,128):
   fill(q,4)+f.four(board(m,0,0,128,7))+plate(m,60,0,8,128,2)
  if(kind.startsWith('shingle')){
   const width=128/(Number(name.slice(-1))+2)
   return fill(m,0)+repeat(4,row=>repeat(7,i=>at((i-1+row%2*.5)*width,row*32,
    plate(m,0,0,width,36,6)+(has('gilded')?gem(b,width/2,20,.52):''))))
  }
  if(kind==='timberframe'){
   const bar=board(m,0,52,128,24),brace=rot(45,board(m,-29,52,186,24))
   if(has('top'))return boards(m,4)+frame(m)
   if(has('crossed'))return frame(m)+(has('double')?brace+rot(90,brace):has('lr')?brace:rot(90,brace))
   if(has('gate'))return frame(m)+rot(90,bar)+(has('down')?board(m,0,93,128,18):'')
   if(has('horizontal'))return bar+(has('nocap')?'':frame(m))
   return frame(m)+(has('plain')?'':has('sideframe')?rot(90,bar):bar)
  }
  if(has('paper'))return fill(q,4)
  throw Error(key)
 }
}

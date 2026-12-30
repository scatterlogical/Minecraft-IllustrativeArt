// Frame timing and face rectangles from Chipped 4.0.2. Each frame owns its clipping region.
module.exports=f=>{
 const {at,repeat,fill,plate,path,match,group,gem,ramp,alpha,boards,rot,ring,clip}=f
 const {d,h,b,r,t,q,s}=f.c
 const paints={...f.dyes,golden:'e7b326',dark_blue:'2544a8'}
 function strip(n,animation,paint){
  const body=repeat(n,i=>at(0,i*128,clip('cell'+i,'M0 0H128V128H0Z',paint(i))))
  return {body,h:n*128,mcmeta:{animation}}
 }
 function stems(name){
  const bark=name.includes('warped')?ramp('266268'):ramp('773147')
  const ember=name.includes('warped')?t:r
  const wood=rot(90,boards(bark,7))
  const end=fill(bark,3)+ring(bark,64,64,1.53)+ring(bark,64,64,.93)+gem(ember,64,64,.7)
  const field=name.includes('firewood')?f.repeatGrid(2,2,()=>group('scale(.5)',end)):
   name.includes('edge')?wood+plate(bark,0,0,27,128,5)+plate(bark,101,0,27,128,5):
   name.includes('center')?wood+plate(bark,33,0,62,128,8):wood
  return strip(5,{interpolate:true,frametime:10},i=>{
   const pulse=[.43,.69,1,.87,.59][i]
   const seam=path(ember,4,'M0 0L6 27 2 56 9 78 4 128H1L3 77 -2 54 2 25Z')
   const cracks=repeat(5,j=>at(9+j*26,0,j%2?rot(180,seam,3,64):seam))
   if(name.includes('glitter'))return field+repeat(17,j=>gem(ember,7+j*37%114,9+j*53%114,.15+(i+j)%5*.1))
   if(name.includes('crying'))return field+repeat(5,j=>at(13+24*j,(31*j+18*i)%120,
    path(ember,4,'M0 -25L6 -2 0 6 -6 -2Z',2)))
   const glow=name.includes('glowing')
   return field+alpha(pulse,cracks+(glow?repeat(5,j=>gem(ember,12+26*j,27+j*49%85,.67)):''))
  })
 }
 return (kind,name)=>{
  if(kind.endsWith('_stem'))return stems(name)
  const has=x=>name.includes(x),soul=has('soul')
  const core=soul?ramp('48e3ee'):ramp('ffa732')
  const tone=match(paints,name)?ramp(paints[match(paints,name)]):core
  const arch=(x,y,w,height)=>at(x,y,group('scale('+w/16+' '+height/16+')',
   path(s,3,'M0 16V7L6 0H11L16 7V16H12V8L9 4H7L4 8V16Z',1)))
  if(kind.startsWith('special')){
   const panel=(x,y,w,height)=>plate(core,x,y,w,height,1)+gem(core,x+w/2,y+height/2,Math.min(w,height)/39)
   const cap=plate(d,32,0,12,12,1)+plate(b,16,41,6,6,1)
   const face=has('big')?panel(9,2,14,12)+panel(32,12,14,14):has('wide')?panel(10,2,12,7):
    has('tall')?panel(16,18,6,13):panel(9,3,14,10)+panel(16,19,6,11)
   return group('scale('+128/48+')',fill(d,2,0,0,48,48)+cap+face+plate(b,10,0,12,2,.4)+
    plate(b,17,16,4,2,.4)+arch(23,10,9,4)+arch(27,26,3,2))
  }
  return strip(3,{frametime:name==='iron_bowl_lantern'?2:8},i=>{
   const flicker=[.84,1,.69][i]
   const lit=(x,y,w,height)=>plate(tone,x,y,w,height,3)+alpha(flicker,at(x+w/2,y+height/2,
    group('scale('+w/48+' '+height/48+')',path(core,4,'M-20 1L-5 -20 12 -16 20 7 3 19 -13 14Z')+
     gem(q,0,0,.67*flicker))))
   if(has('paper')){
    const y=soul?8:0,height=soul?48:72
    return lit(0,y,64,height)+repeat(4,j=>fill(tone,2,0,y+(j+.5)*height/4,64,2))+
     plate(d,8,y+height,48,8,2)+plate(d,8,0,48,7,1)+plate(b,8,72,48,32,3)+
     plate(h,72,0,48,56,4)+plate(h,64,64,64,64,4)+arch(0,104,64,24)
   }
   if(has('iron_bowl')){
    const bowl=plate(d,0,70,64,16,4)+plate(s,10,86,44,8,2)+plate(b,18,94,28,6,2)
    const flame=at(6,17,f.fire(core),.41*flicker)
    return at(0,17,bowl+flame)+at(64,40,bowl+flame,.87)
   }
   if(has('tube'))return alpha(.39,plate(tone,0,0,48,80,3))+fill(q,4,6,6,3,66)+lit(56,24,16,56)+
    plate(d,0,80,48,48,4)
   if(has('cage'))return boards(h,6)+lit(64,0,48,80)+
    repeat(3,j=>plate(h,66+j*19,0,6,80,2))+arch(72,88,32,16)
   return lit(0,16,48,56)+plate(d,8,0,32,16,3)+plate(d,0,72,48,48,3)+
    repeat(2,j=>repeat(3,k=>plate(s,k*16,16+j*46,16,10,2)))+arch(88,8,24,32)+arch(88,48,24,48)
  })
 }
}

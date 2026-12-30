module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const tofu=f.ramp('f0e1bc')
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=has('smoked')?h:has('cooked')?b:has('silken')?q:tofu
  if(has('stage')||has('plant')||has('wild')){
   const size=has('stage')?29+index*14:114
   return place(64-size/2,128-size,size,f.sprig(l,has('wild')?m:index>4?b:null))
  }
  if(has('bag'))return f.cushion(has('bottom')?h:b)+(has('tied')?plate(h,0,32,128,16):has('top')?ring(h):'')
  if(has('bucket'))return f.bucket(s,has('milk')?q:b)
  if(has('bottle'))return f.flask(q)
  if(has('applesauce'))return f.jar(a)
  if(has('minced')||has('salt'))return f.dust(has('salt')?q:c)
  if(has('pasta'))return round(q,64,64,1.21)+spin(7,ring(b,64,38,.42))+spin(3,gem(h,64,33,1.12))
  if(has('sandwich')||has('burger'))return repeat(4,i=>plate([b,l,c,j][i],10,92-i*17,108,18,7))+
   plate(b,10,14,108,31,has('burger')?15:4)
  if(has('chops')||has('slices'))return rot(25,repeat(3,i=>plate(c,23,15+i*31,82,25,6))+
   (has('chops')||has('cooked_smoked')?repeat(4,i=>plate(d,30+i*20,16,5,85)):'' ))
  if(has('roll'))return plate(has('smoked')?h:d,20,23,88,86,23)+round(q,64,55,.76)+gem(l,64,55,1)
  if(has('tofish'))return f.fish(c)+(has('cooked_smoked')?small(f.fire(a),43):'')
  if(has('leather'))return f.part(h,'plate')
  if(has('soybean'))return f.part(l,'raw')
  if(has('tofu'))return has('patty')?round(o,64,64,1.09):f.box(c)+(has('cooked_smoked')?small(f.fire(a),43):'')
  throw Error(key)
 }
}

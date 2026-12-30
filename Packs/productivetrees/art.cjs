// Orchard joinery, radial grain, grafts and harvest supplies.
module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {path,paint,rot,at,round,repeat,plate,gem,ramp,place,spin,fill,boards,board,pin,neutral,group}=f
 const {l,h,q,b,s,a,j,w,y,d}=f.c
 const woods=require('./wood.json')
 const fruit=require('./fruit.cjs')(f)
 const foliage=require('./foliage.json')
 const leaflet=palette=>paint(palette,[
  [3,'M0 0L-17 -20 -13 -43 0 -60 14 -42 16 -19Z',3],
  [2,'M0 -2V-55L13 -41 14 -20 9 -14 3 -29Z'],[4,'M-4 -48L-11 -26 -6 -15 -14 -21 -11 -41Z'],
  [1,'M0 0L-2 -32 -9 -42 -2 -37 0 -52 2 -27 11 -36 1 -21Z']
 ])
 const blade=leaflet(l)
 const canopy=(name,seed)=>{
  // The fruit model draws the same leaf sprite without tint. Keep neutral masks for vanilla species.
  const color=foliage[name]
  const shape=color?leaflet(ramp(color)):neutral(blade)
  const narrow=/pine|cypress|fir|spruce|hemlock|larch/.test(name)
  const leaf=group('scale('+(narrow?.48:.85+seed%8*.065)+' 1)',shape)
  const sprig=spin(narrow?9:5,at(64,65,leaf,1))
  return at(-32,-32,repeat(16,i=>at(i%4*128/3,Math.floor(i/4)*128/3,
   rot(((i%4%3+Math.floor(i/4)%3*3)*71+seed)%360,sprig,64),.5)))
 }
 const sapling=name=>{
  const shift=name.startsWith('bush')?23:0
  if(name.endsWith('_stem'))return paint(h,[[3,'M52 127L61 90 33 48 64 78 81 33 70 90 79 127Z',4],
   [4,'M58 124L65 91 66 118Z']])
  if(name.endsWith('_fruit'))return neutral(round(j,41,61,.27)+round(j,88,56,.24)+round(j,75,75,.19))
  const tuft=repeat(7,i=>at(64,76,blade,i%2?.89:1.15,34*i-102))
  return name==='coconut'?place(28,59,68,fruit('coconut'))+tuft:neutral(at(0,shift,tuft))
 }
 const half=(m,upper,seed)=>{
  const frame=board(m,0,upper?0:108,128,20)+repeat(2,i=>rot(90,board(m,0,i*108,128,20,i)))
  const field=upper?repeat(2,i=>plate(m,20+39*i,18,10,110,3))+plate(m,20,68,88,10,3)+
   (seed%2?gem(b,64,73,.87):'')+board(m,20,111,88,17):board(m,20,0,88,108)+plate(m,29,10,70,88,7,true)+
   plate(m,38,18,52,72,7)+gem(m,64,54,1.2)+plate(b,101,6,20,29,5)+pin(111,18,1)
  return field+frame+plate(d,0,upper?26:82,29,12,3)+pin(10,upper?32:88,.7)
 }
 const rim=m=>f.four(rot(90,board(m,0,0,128,16))+pin(120,8,.67))
 const special={
  bookshelf:()=>fill(h,0)+repeat(2,i=>at(0,i*64,repeat(7,k=>plate([b,j,l,s,w][(i+k)%5],k*17+4,7+k%3*5,
   17,49-k%3*5,3)+fill(q,3,k*17+7,36,11,4))+board(h,0,54,128,10))),
  coconut_sprout:()=>sapling('coconut'),bay_leaf:()=>at(22,109,blade,2.1,45),book:()=>f.book(l)+place(43,39,53,
   sapling('oak_top')),cork:()=>plate(h,24,15,80,97,18)+plate(q,24,15,80,35,15)+repeat(6,i=>gem(h,39+i*11,65+i%3*9,.3)),
  cured_rubber:()=>f.ingot(d),date_palm_juice:()=>f.flask(a),dracaena_sap:()=>f.drop(j),
  haematoxylin:()=>f.dust(f.c.v),maple_sap_bucket:()=>f.bucket(s,a),maple_syrup:()=>f.jar(w),
  pollen:()=>f.dust(b),rubber:()=>f.drop(q),sandalwood_oil:()=>f.flask(b),sawdust:()=>f.dust(h),
  pollen_sieve:()=>rot(24,plate(h,55,73,18,51)+f.ring(h,64,45,1.17)+repeat(6,i=>
   fill(q,2,47+7*i,28,2,35)+fill(q,2,47,28+7*i,35,2))+gem(b,63,49,.74))
 }
 return key=>{
  const [type,kind,name,detail]=key.split('/')
  if(kind==='fruit')return fruit(name,detail?Number(detail.slice(-1)):7)
  if(kind==='sapling')return sapling(name)
  if(kind.startsWith('fustic'))return rot(39,repeat(kind==='fustic'?1:kind.endsWith('two')?2:3,
   i=>plate(b,46+i*15,12+i*4,18,89,4)))
  if(special[kind])return special[kind]()
  if(kind==='crate'&&!detail)return fill(h,0)+repeat(4,i=>place(7+i%2*55,5+Math.floor(i/2)*56,60,fruit(name)))+rim(h)
  const species=name.replace(/(_hanging_sign|_sign|_top|_bottom)$/,'')
  const seed=[...species].reduce((n,c)=>n*31%99991+c.charCodeAt(0),0)
  if(kind==='leaves')return canopy(name,seed)
  if(!woods[species])throw Error(key)
  const m=ramp(woods[species])
  const bark=[m[0],m[0],m[1],m[2],m[3],m[4]]
  switch(kind){
   case 'door':return type==='item'?at(33,2,half(m,true,seed)+at(0,128,half(m,false,seed)),.48):
    half(m,name.endsWith('_top'),seed)
   case 'trapdoor':return rim(m)+repeat(3,i=>board(m,16,29+i*29,96,14,i))+plate(d,52,0,24,11)
   case 'crate':return boards(m,4)+rim(bark)+(detail==='side'?plate(bark,37,28,54,16,7,true):
    detail==='top'?rot(45,board(m,1,54,126,20)):'')
   case 'sign':case 'hanging_sign':return (kind==='sign'?plate(bark,54,61,20,63):
    repeat(2,i=>repeat(3,k=>f.ring(s,28+i*72,13+k*10,.26))))+
    repeat(3,i=>board(m,7,32+i*21,114,21,i))+pin(17,62,.77)+pin(111,62,.77)
   case 'planks':return boards(m,4)
   case 'log':case 'stripped':case 'log_top':{
    const stripped=kind==='stripped'
    if(kind==='log_top'||name.endsWith('_top'))return fill(stripped?m:bark,2)+
     repeat(6,i=>plate(m,10*i+5,10*i+5,118-20*i,118-20*i,Math.max(4,21-i*4),i%2===1))+
     path(m,1,'M18 0L36 29 33 23 51 45 28 25Z M98 128L91 99 108 114Z')
    const c=stripped?m:bark
    const count=stripped?4:6+seed%4
    return fill(c,2)+repeat(count,i=>at(128*i/count,0,group('scale('+(128/count/20)+' 1)',
     paint(c,[[3,'M1 0H19L15 51 19 90V128H1L5 89 1 32Z'],[4,'M3 8L8 62 3 43Z'],
      [1,'M11 92L15 64 14 93 6 110Z']])+(i===seed%count?gem(c,10,73,.54):''))))
   }
   default:throw Error(key)
  }
 }
}

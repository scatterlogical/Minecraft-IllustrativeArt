module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const nori=f.ramp('21433c'),rice=f.ramp('f7ead1')
 const filling=f.palette({tuna:'c93652',salmon:'ff8158',crab:'e75b35',shrimp:'ffa58a',avocado:'a9cf53',
  wakame:'198353',chicken:'bd723e',cucumber:'4f9e4f',soy:'b7b553',rice:'f0daa8',wasabi:'a7d842',sesame:'d3a565'})
 const cut=c=>rot(-24,plate(c,11,36,106,57,14)+repeat(3,i=>line(q,'M'+(23+i*28)+' 48l19 32',5)))
 const grains=(c,x,y)=>repeat(7,i=>gem(c,x+i*31%59,y+i*13%27,.35))
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=filling(n,l),fish=filling(n.split('_')[has('tobiko_')?1:0],c)
  if(has('stage')){
   const height=37+index*30
   return place(64-height/2,128-height,height,f.sprig(index<3?l:c,c))+
    (index>1?repeat(index-1,i=>gem(c,45+36*i,88,.56)):'')
  }
  if(has('sapling'))return small(f.sprig(l),item?108:128)
  if(has('leaves'))return (has('logged')?f.strip(h,true):'')+f.canopy(l)+(has('ripe')?spin(4,gem(nori,34,34,.87)):'')
  if(has('log'))return has('top')||has('bottom')?slab(b)+frame(h):f.strip(h,true)
  if(has('cooler'))return slab(u)+plate(q,0,14,128,22)+gem(s,64,39,1)
  if(n==='cutting_board')return f.boards(b)+frame(h)
  if(has('barrel'))return f.strip(h,true)+plate(d,0,12,128,14)+plate(d,0,100,128,14)
  if(has('cooker'))return f.control(q,rune(o,'mist'))
  if(has('roller'))return f.strip(b,!has('texture'))
  if(has('back'))return f.strip(c)
  if(!item&&has('seaweed'))return has('side')?f.strip(nori):slab(nori)
  if(has('taste'))return rune(a,'star')
  if(has('bites'))return f.dust(q)
  if(has('hands'))return f.paw(h)
  if(has('bucket'))return f.bucket(s,c)
  if(n==='sesame_seeds')return repeat(5,i=>rot(72*i,plate(l,52,14,21,37,8)+gem(l,68,25,.39)))
  if(n==='sesame_seed')return repeat(7,i=>f.at(28+i*31%76,30+i*13%65,plate(c,-9,-16,18,32,8),1,i*39))
  if(has('seed'))return f.dust(c)
  if(has('book'))return f.book(nori)+gem(j,62,53,1.1)
  if(has('knife'))return rot(37,plate(h,48,55,17,73)+plate(s,42,6,56,77,8)+gem(d,84,21,.46))
  if(has('california')||folder('maki')){
   const inside=folder('maki')?rice:nori
   return rot(13,plate(folder('maki')?nori:rice,14,10,100,105,28)+plate(inside,23,19,82,80,24)+
    plate(fish,32,28,39,59,14)+plate(has('cheese')?b:has('cucumber')?l:t,70,33,23,53,9)+
    (has('tobiko')?repeat(10,i=>rot(i*36,gem(a,64,16,.55))):grains(q,30,83)))
  }
  if(has('nigiri'))return plate(rice,21,48,86,52,18)+small(cut(c),115)+plate(nori,53,31,23,68)
  if(has('temaki'))return path(nori,3,'M16 24L108 56 48 121Z',6)+plate(rice,14,23,93,40,19)+
   leaf(l,53,46,-39)+plate(c,44,13,57,38,11)
  if(has('gunkan'))return plate(nori,13,27,102,81,24)+plate(c,19,21,90,51,22)+grains(q,34,31)
  if(has('onigiri'))return path(rice,3,'M7 91L47 15H79L121 91 110 109H19Z',5)+plate(nori,43,66,42,47)
  if(has('nori'))return rot(18,plate(nori,20,18,75,86)+plate(t,34,26,75,86))
  if(has('seaweed'))return (has('stick')?plate(h,56,54,16,70):'')+
   rot(17,plate(nori,22,14,84,has('dried')?93:69)+line(t,'M30 34H89',4))
  if(has('sauce'))return f.flask(h)
  if(has('fillet')||has('crab')||has('shrimp'))return cut(c)
  if(has('cheese'))return f.ingot(b)
  if(has('tobiko'))return f.dust(a)
  if(has('paste'))return f.drop(c)+gem(q,55,70,.45)
  if(has('avocado'))return round(nori,64,65,1.18)+round(c,64,65,.96)+round(has('slices')?q:h,64,80,.47)
  if(has('cucumber'))return has('slices')?spin(3,round(l,64,37,.58)+gem(q,64,37,.61)):rot(37,plate(c,43,7,42,114,17))
  if(has('tuna'))return f.fish(c)
  if(has('rice'))return has('cooked')?f.dust(rice):small(f.sprig(b,q),105)
  if(has('matcha'))return round(l,64,70,1.07)+grains(q,32,47)
  if(has('bean'))return f.part(c,'raw')
  if(has('root'))return rot(27,plate(c,46,27,36,93,14)+leaf(l,64,45,47))
  throw Error(key)
 }
}

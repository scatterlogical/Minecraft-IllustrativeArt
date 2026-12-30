module.exports=kit=>{
 const f=require('../../Workshop/caverns.cjs')(kit)
 const {at,plate,place,gem,ring,round,path,fill,repeat,rot,ramp,ashlar}=f
 const {t,g,q,d,b,e,h,u,j,v,m,l}=f.c
 const shale=ramp('3f3854'),sculk=ramp('1f4751'),echo=ramp('345775'),bloom=ramp('945483')
 return key=>{
  const has=k=>key.includes(k)
  const stone=has('gloom')?shale:has('grime')?echo:sculk
  const c=has('ore')&&has('_ore')?f.metal(key.split('_').slice(-2)[0]):has('echo')?echo:has('bloom')?bloom:
   has('warden')?sculk:has('resonarium')?ramp('6d98ad'):has('amber')?b:g
  const base=f.draw(key,c,stone)
  if(base)return base
  if(has('transmitter')){
   const color=f.match(f.dyes,key)?f.color(f.dyes,key):sculk
   return plate(d,25,39,78,79,13)+plate(color,31,45,66,64,9)+ring(d,64,77,.78)+
    gem(has('linked')?g:q,64,77,1.06)+repeat(3,i=>plate(has('linked')?g:d,53-i*11,31-i*12,22+i*22,9,3))
  }
  if(has('gloomsherd')){
   const index=['brittle','dark_heart','listener','snapper','temple','transmission','ward','wayfinder']
    .findIndex(has)
   return path(shale,3,'M11 16H113L100 86 65 116 28 102Z',5)+path(sculk,5,'M19 21H106L32 29Z')+
    (index<0?'':place(30,28,67,[
     f.bolt(g),f.heart(t),f.eye(e),f.hook(q),f.box(e),f.link(t),f.helm(q),f.spark(g)][index]))
  }
  if(has('staff'))return rot(42,plate(echo,57,23,14,111)+ring(sculk,64,22,.69)+
   gem(has('charged')?q:has('charging')?g:d,64,22,1.08))
  if(has('elytra'))return f.wings(t,has('broken')?'bat':key)
  if(has('compass'))return ring(b,64,64,1.41)+
   rot(Number(key.slice(-2))*11.25,path(j,4,'M64 111L53 64 64 18 75 64Z',3)+path(q,4,'M64 22L56 64H72Z'))+gem(g,64,64)
  if(has('fish'))return f.fish(has('cooked')?h:echo)
  if(has('item/bloom_berries'))return f.leaf(t,59,51,-35)+round(m,42,67,.73)+round(bloom,82,80,.81)
  if(has('shard'))return f.part(e,'shard')
  if(has('bone'))return rot(44,plate(e,54,15,20,99)+repeat(4,i=>round(e,54+20*(i%2),19+90*(i>>1),.34)))
  if(has('carapace'))return f.four(plate(sculk,30,21,68,30,9))+gem(g,64,64,1.65)
  if(has('heart'))return f.heart(t)+gem(g,64,58)
  if(has('grime_brick'))return f.ingot(sculk)
  if(has('grime_ball')||has('item/gleam'))return round(has('grime')?sculk:g,64,64,1.28)
  if(has('item/lite')||has('item/resonarium'))return f.jewel(has('lite')?q:c)
  if(has('mob_effect'))return has('omen')?f.eye(g):f.heart(e)
  if(has('vase'))return f.pottery(shale,key)
  if(has('vines')||has('roots')||has('tendrils'))return rot(180,f.sprig(has('glowing')?t:sculk,has('berries')?g:null))
  if(has('flowers_stem'))return f.sprig(t)
  if(has('ice_lily'))return f.spin(7,f.leaf(e,64,64,0,1.25))+gem(g,64,64)
  if(has('item/glowing_flowers'))return place(5,5,118,f.sprig(t,g))
  if(has('flower')||has('lily')||has('grass'))return f.sprig(has('gloom')?shale:t,has('grass')?null:has('lily')?e:g)
  if(has('cactus'))return has('top')?fill(t,2)+f.spin(8,f.leaf(t,64,64,0,1.4)):rot(90,f.boards(t,6))
  if(has('moss'))return fill(bloom,2)+f.canopy(bloom)
  if(has('cobbled')||has('soil'))return f.pave(has('soil')?echo:stone,'flagstone')
  if(has('cut'))return f.repeatGrid(2,2,i=>ashlar(stone,0,0,64,64,i))
  if(has('smooth'))return fill(stone,3)+f.alpha(.3,f.glass(stone))
  if(has('amber'))return has('outer')?f.glass(b)+f.frame(b):fill(b,2)+f.jewel(b)
  if(has('gel_block'))return fill(t,3)+f.glass(g)+f.four(gem(g,23,16,.67))
  if(has('lite_block')||has('gel'))return fill(g,4)+(has('bordered')?f.frame(d):f.glass(g))
  if(has('geyser'))return f.pave(sculk,'flagstone')+ring(d,64,64,1.22)+ring(t,64,64,.66)
  if(has('block/'))return ashlar(stone,0,0,128,128)+(has('/sculk_stone')||has('/gloomslate')?'':
   repeat(has('top')?24:13,i=>gem(has('gleam')||has('light')?g:has('bloom')?m:t,7+i*47%114,6+i*31%116,.42)))
  throw Error(key)
 }
}

module.exports=kit=>{
 const f=require('./metallurgy.cjs')(kit)
 const {at,path,plate,gem,round,repeat,place,rot,board,fill,ring,ashlar}=f
 const {d,h,b,t,q,l,e,u,j,v}=f.c
 const leaf=(c,x,y,angle,z=1)=>at(x,y,path(c,3,'M0 0Q-23 -16 -4 -45Q15 -33 10 -13Z',3)+
  path(c,5,'M-2 -4L-6 -27 -3 -37Z'),z,angle)
 const sprig=(c,flower)=>path(c,2,'M59 128L55 80 66 37 64 84 69 128Z',2)+
  repeat(5,i=>leaf(c,62,122-15*i,(i%2?-1:1)*(57-i*4),1.23-i*.1))+
  (flower?at(65,34,repeat(6,i=>leaf(flower,0,0,i*60,.68))+gem(b,0,0,.95)):leaf(c,61,51,5))
 const canopy=c=>f.repeatGrid(4,4,i=>leaf(c,16,20,i*137,.83)+leaf(c,23,26,33+i*60,.64))
 const cargo=(c,name)=>{
  if(name.endsWith('boat'))return (name.includes('chest')?place(25,4,76,f.box(h)):'')+
   path(c,3,'M5 57L104 64 122 48 107 103 72 113 27 98Z',5)+path(c,5,'M12 62L100 69 28 75Z')+
   rot(29,plate(c,25,64,77,12))
  if(name.endsWith('sign'))return (name.includes('hanging')?
   repeat(2,i=>repeat(3,k=>ring(d,28+i*72,12+k*13,.29))):board(c,56,71,16,49))+
   repeat(3,i=>board(c,6,34+i*21,116,21,i))+f.pin(16,66,.86)+f.pin(112,66,.86)
  return plate(c,31,6,66,116)+plate(d,42,15,44,47)+plate(c,42,68,44,44,5,true)+gem(b,86,65,.56)
 }
 const draw=(key,c,stone)=>{
  const has=x=>key.includes(x)
  if(key.startsWith('item/')){
   if(/_(boat|sign|door)$/.test(key))return cargo(c,key)
   if(has('helmet'))return f.helm(c)
   if(has('boots'))return place(3,26,77,f.boot(c))+place(49,37,77,f.boot(c))
   if(has('leggings'))return f.legs(c)
   if(has('chestplate'))return f.chest(c)
   if(/_(axe|hoe|sword|pickaxe|shovel)$/.test(key))return f.tool(c,key)
   if(has('template'))return f.seal(d,f.jewel(c))
   if(/_(ingot|nugget|dust|crystal|plate)$/.test(key))return f.part(c,key)
   return
  }
  if(!key.startsWith('block/'))return
  if(has('planks'))return f.boards(c)
  if(has('sapling'))return sprig(c)
  if(has('leaves'))return canopy(c)
  if(has('trapdoor'))return f.frame(c)+f.four(board(c,0,13,128,12))+rot(45,plate(c,7,54,114,20))
  if(has('door'))return f.boards(c,4)+f.frame(c)+(has('bottom')?gem(b,105,27,1.05):
   plate(d,18,17,92,94,9,true)+f.four(gem(c,64,39,1.1)))
  if(has('_log')||has('root_')||has('blooming_stem')){
   const core=has('stripped')?q:c
   if(/_(end|top)$/.test(key))return fill(c,1)+repeat(5,i=>plate(core,i*13,i*13,128-26*i,128-26*i,9-i))
   return rot(90,f.boards(core,has('stripped')?4:7))+f.alpha(.35,fill(c,3))
  }
  if(has('_ore'))return f.ore(stone,c)
  if(has('chiseled'))return ashlar(stone,0,0,128,128)+f.frame(stone)+ring(stone)+gem(c,64,64,1.9)
  if(has('bricks'))return f.pave(stone,'running_bond')+(has('cracked')?
   path(d,1,'M23 0L42 50 31 62 56 121 23 61 36 49Z'):has('enriched')?f.four(gem(t,64,17,.83)):'')
  if(has('tiles'))return f.pave(stone,'square_paving')
  if(has('polished'))return plate(stone,0,0,128,128,3)+fill(stone,2,0,125,128,3)
  if(has('glass'))return f.glass(c)+f.frame(c)
 }
 const fish=c=>path(c,3,'M7 74L26 44 76 44 91 64 119 36 111 72 121 104 89 85 39 100Z',5)+
  path(c,5,'M12 75L58 73 81 87 40 96Z')+leaf(c,62,51,-20,.72)+ring(q,33,64,.33)+gem(d,32,64,.38)
 return {...f,draw,leaf,sprig,canopy,fish}
}

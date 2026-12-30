module.exports=kit=>{
 const f=require('./armory.cjs')(kit)
 const {plate,at,rot,gem,repeat,place,ring,round,slab,ashlar,frame,path}=f
 const {s,d,h,l,e,u,b,q,a,v,j,t}=f.c
 const alloys={...f.metals,stone:'847f85',emerald:'45c78a',unobtainium:'bc78ee',vibranium:'45e5bb',
  allthemodium:'ffc03b',aluminum:'c6d9de',annealed_copper:'ff824c',electrum:'e8c55c',superconductor:'49c4d5',
  silver:'b2cbdd',steel:'526773',salt:'f5eee8',fluorite:'d1b6ef',sulfur:'eeda37',ruby:'dc1b43',sapphire:'3b6ee7',
  cinnabar:'b63529',peridot:'a7ca46',granite:'af7969',quantum:'44c2ec',nano:'8943d1',lv:'a96e4c',mv:'bbc5c1',
  hv:'ffc348',leadstone:'525d87',hardened:'869085',redstone:'ee3746',resonant:'34bc95',signalum:'f06831',
  advanced:'cc5351',ultimate:'ae62f4',elite:'47afb8',basic:'67ba65',lapis:'305dbc'}
 const metal=key=>f.match(alloys,key)?f.color(alloys,key):s
 const ore=(base,c)=>ashlar(base,0,0,128,128)+repeat(7,i=>at([22,46,79,99,40,68,97][i],[38,25,49,31,85,103,82][i],
  gem(base,0,0,1.36)+gem(c,0,-1,1.12)+f.spark(c,-4,-4,.22),i%2?.8:1.28,i*31))
 const part=(c,key)=>{
  if(key.includes('ingot'))return f.ingot(c)
  if(key.includes('rod'))return rot(42,plate(c,53,5,22,118))
  if(key.includes('gear'))return f.gear(c,64,64,1.34)
  if(key.includes('plate'))return rot(-17,plate(c,16,24,96,80,9)+path(c,5,'M24 75L50 32H79Z'))
  if(key.includes('dust'))return f.dust(c)+(key.includes('dirty')?repeat(4,i=>gem(h,38+i*16,75-i%2*18,.4)):'')
  if(key.includes('crystal'))return f.jewel(c)
  if(key.includes('shard'))return rot(28,path(c,3,'M31 78L65 5 99 57 74 121Z',5)+path(c,5,'M39 77L65 19 58 72Z'))
  if(key.includes('nugget'))return gem(c,64,64,1.86)
  if(key.includes('clump')||key.includes('raw'))return round(c,45,70,.78)+gem(c,81,67,2.41)+gem(c,64,32,1.36)
  throw Error(key)
 }
 const legs=c=>path(c,3,'M21 12H107L115 115H74L62 54 53 115H11Z',5)+plate(d,19,12,90,19)+gem(b,64,22,.9)+
  repeat(2,i=>plate(c,15+60*i,76,38,20,7,true))
 const solar=c=>slab(c)+f.repeatGrid(4,4,i=>plate(i%3?u:t,1,1,30,30,3,true))+frame(c)
 const rotor=c=>f.spin(6,path(c,3,'M61 61L20 26 39 9 55 15Z',3))+ring(s,64,64,.61)+gem(b,64,64,.77)
 const furnace=(c,lit)=>plate(d,12,16,104,96,9)+plate(c,19,24,90,80,7,true)+
  place(29,26,70,lit?f.fire(a):f.ingot(d))+plate(lit?l:s,46,95,36,7)
 return {...f,metal,ore,part,legs,solar,rotor,furnace}
}

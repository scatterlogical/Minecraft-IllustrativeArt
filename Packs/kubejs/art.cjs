module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const medium=f.palette({...f.rock,ancient_stone:'80716b',basalt:'4b4654',clay:'a2aec5',end_stone:'e1d89a',
  kivi:'52495b',lava:'ff8018',moss:'74963a',netherrack:'823d44',sky_stone:'4e526c',soul_sand:'67493a',
  fire:'ef5e27',ice:'6bcbe7',lightning:'ffe479',air:'ecfafa',earth:'99805c',water:'3482db'})
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=medium(n),metal=f.metal(n)
  if(n==='bucket')return f.bucket(s)
  if(has('bucket_')){
   const liquid='M18 30L39 24H94L110 30 95 37 88 74 75 68 74 39H36Z'
   return has('mask')?f.neutral(path(q,5,liquid)):f.neutral(path(q,3,liquid,3)+path(q,5,'M25 31L39 26H78L46 33Z'))
  }
  if(has('cell')){
   const glyph=f.match(f.dyes,n)&&!has('sand')?'water':has('lava')?'fire':'earth'
   return item?plate(s,16,8,96,112,12)+plate(d,24,15,80,95,8)+plate(c,31,22,66,59)+
    place(41,27,46,rune(q,glyph))+f.meter(c,3,89):slab(s)+plate(d,7,18,114,92)+plate(c,13,25,102,51)+f.meter(c,5,87)
  }
  if(has('essence'))return slab(c)+small(rune(q,has('air')?'wind':n.split('_')[0]))
  if(has('blaze'))return has('top')?port(o,b):has('powder')?f.pave(a,'flagstone'):f.strip(a,true)
  if(has('detector'))return f.control(d,f.eye(has('_on')?l:j))
  if(has('saltpeter'))return f.pave(q,'flagstone')
  if(has('star_shard'))return rot(72*index,path(b,3,'M44 59L64 8 86 59 61 85Z',5)+gem(a,64,62,1.14))
  if(has('drill'))return has('head')?rot(36,path(metal,3,'M24 93L64 7 104 93Z',5)+plate(d,17,89,94,19)):
   f.drill(metal)
  if(has('package'))return f.box(h)+small(has('solar')?f.solar(metal):f.ingot(metal),60)
  if(has('bolt'))return f.component(metal,n)
  if(has('plate'))return has('curved')?rot(-19,path(metal,3,'M18 38Q61 -5 106 38V99Q57 59 18 99Z',5)):
   f.part(metal,'plate')
  if(has('powder'))return f.dust(q)
  if(has('base'))return f.part(d,'raw')
  if(has('eye'))return f.eye(c)
  if(has('pearl'))return round(c,64,64,1.11)+gem(q,46,41,.66)
  if(has('prediction'))return f.paper(v)+small(f.star(q),60)
  if(has('press'))return f.press(s,false)
  throw Error(key)
 }
}

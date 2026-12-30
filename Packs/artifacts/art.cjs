module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {d,h,q,s,b,l,v,u,t,j,m,w,a,e}=f.c
 const {plate,gem,ring,repeat,rot,path,place,round}=f
 const shoes={aqua:t,bunny:q,kitty:m,rooted:h,running:j,snowshoes:e,strider:w,flippers:u}
 const charms={cross:[b,'heal'],flame:[a,'fire'],panic:[j,'bolt'],shock:[e,'bolt'],thorn:[l,'spike'],
  charm_of_shrinking:[v,'pull'],charm_of_sinking:[u,'down']}
 const hat=(c,brim)=>plate(c,26,25,76,62,16)+plate(d,26,60,76,18)+plate(c,64-brim,75,brim*2,21,10)+gem(b,64,67,.77)
 const fist=c=>rot(31,plate(c,28,29,72,65,18)+repeat(4,i=>plate(c,26+i*19,15,19,42,8))+
  plate(c,18,48,25,48,8)+plate(h,32,85,64,28)+gem(b,64,97,.87))
 return key=>{
  const name=key.split('/').pop(),id=name.split('_')[0],has=x=>name.includes(x)
  if(shoes[id])return f.boot(shoes[id])+(has('bunny')?f.leaf(q,75,54,41):has('kitty')?place(37,44,54,f.paw(h)):
   has('rooted')?f.leaf(l,66,77,53):has('snow')?plate(h,6,104,115,14):has('flippers')?plate(u,4,77,44,36):'')
  const pendant=charms[has('charm')?name:id]
  if(pendant)return f.pendant(b,f.rune(...pendant))
  if(has('hat')){
   if(has('superstitious'))return f.cap(d)
   if(has('drinking'))return hat(has('plastic')?u:j,49)+repeat(2,i=>plate(s,8+i*91,40,21,48))
   return has('villager')?hat(b,57):has('cowboy')?hat(h,59):hat(l,44)+place(65,56,48,f.hook(s))
  }
  if(has('glove')||has('gauntlet'))return fist(has('fire')?a:has('power')?b:j)
  if(has('scarf'))return f.rot(19,plate(has('lucky')?l:v,70,50,24,65)+plate(has('lucky')?l:v,14,29,100,47,13))
  if(has('claws'))return repeat(3,i=>f.rot(i*13-13,f.path(has('feral')?q:s,3,'M51 64L61 7 75 69Z',3)))+
   plate(h,28,64,72,40,13)+gem(b,64,79)
  if(has('vessel')||has('bottle'))return f.flask(has('cloud')?e:l)+(has('cloud')?place(39,50,49,f.rune(q,'mist')):'')
  if(has('totem'))return f.figure(v)+gem(q,64,38)
  if(has('heart'))return f.heart(t)+f.spark(q,39,46,.61)
  if(has('steak')||has('beef'))return round(has('steak')?w:j,64,64,1.17)+gem(q,48,46)+f.spark(b,87,74,.65)
  if(has('hook'))return f.hook(b)
  if(has('flamingo'))return round(m,47,71,.78)+f.line(m,'M60 82Q103 90 87 42T94 21',14)+gem(d,99,20,.68)
  if(has('goggles')||has('snorkel'))return plate(h,14,54,100,13)+repeat(2,i=>ring(has('night')?l:u,37+i*54,61,.74))+
   (has('snorkel')?plate(a,106,13,14,79):'')
  if(has('skull'))return f.skull(d)
  if(has('ring')||has('bracelet'))return ring(has('ring')?q:d,64,64,1.4)+gem(has('ring')?a:v,64,21,.91)
  if(has('heater'))return f.tool(s,'pickaxe')+place(57,33,54,f.fire(a))
  if(has('piston'))return plate(s,33,72,62,45)+plate(h,54,29,20,58)+plate(b,15,13,98,21)
  if(has('spikes'))return f.boot(d)+place(16,74,53,f.rune(s,'spike'))
  if(has('umbrella'))return rot(has('gui')?30:0,f.line(h,'M64 30V98Q51 125 35 102',7)+
   path(j,3,'M8 62Q57 -32 120 62L94 52 67 62 38 51Z',4)+path(j,5,'M28 43L55 20 41 40Z'))
  if(has('attractor')||has('magnet'))return f.line(has('magnet')?u:j,'M31 23V78Q64 137 97 78V23',22)+
   repeat(2,i=>plate(s,18+i*66,13,26,25))
  if(has('warp'))return f.medallion(d,f.rune(v,'portal'))
  if(has('cushion'))return round(m,64,68,1.12)+plate(m,51,6,26,20)
  throw Error(key)
 }
}

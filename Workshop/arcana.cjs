// Small symbols are shared by spell pages, focus stones, embroidery and charms.
module.exports=kit=>{
 const f=require('./caverns.cjs')(kit)
 const {path,at,rot,repeat,ring,round,place,plate,gem,spin,stroke,arrow,spark,leaf}=f
 const {s,b,d,l,t,u,v,q,e,h,j,m,a,g,w,k}=f.c
 const hues={air:'abdeed',earth:'79a955',fire:'ed642e',water:'418ed7',aqua:'3d98ce',anima:'ec82cd',
  cinder:'913c39',elemancer:'aa6cdc',lava:'f48822',mire:'78934c',silt:'be9861',tempest:'6b70d8',
  vapor:'71cdca',source:'bd62de',archwood:'664f81',sourcestone:'9591b5',firenando:'e75632',flashjack:'efc54e',
  siren:'5787cc',necrotic:'62606c',aethermancy:'abdeed',aquamancy:'418ed7',geomancy:'79a955',pyromancy:'ed642e'}
 const hue=(key,fallback=v)=>f.match(hues,key)?f.color(hues,key):fallback
 const small=(icon,size=72)=>place(64-size/2,64-size/2,size,icon)
 const line=(c,data,width=9)=>stroke(data,c[0],width+5)+stroke(data,c[4],width)
 const star=c=>f.mark(c,'star')
 const wind=c=>line(c,'M10 48H64Q95 47 77 24Q67 16 57 28M29 67H99Q121 67 112 46M16 87H68Q97 88 74 109')
 const skull=c=>path(c,3,'M16 35L43 12H85L111 36 105 77 89 86 84 112H44L39 86 21 76Z',5)+
  path(c,5,'M25 36L46 18H80L40 31Z')+path(d,1,'M30 48L58 60 45 76 32 70Z M98 48L70 60 83 76 96 70Z')+
  repeat(3,i=>plate(d,51+i*11,92,5,22,1))
 const paw=c=>round(c,64,84,.77)+repeat(4,i=>round(c,19+i*30,i%3?29:51,.31))
 const bud=c=>spin(6,leaf(c,64,64,0,1.21))+round(b,64,64,.41)
 const arrowAt=(c,deg=0)=>arrow(c,64,64,1.79,deg)
 const aim=c=>ring(c,64,64,1.27)+f.four(plate(c,59,6,10,34))+gem(c,64,64,.91)
 const wave=c=>repeat(3,i=>at(0,i*28,line(c,'M12 42Q36 14 60 35T115 31')))
 const rune=(c,id)=>{
  const signs={
   wind:()=>wind(c),water:()=>f.drop(c),wave:()=>wave(c),earth:()=>f.box(c),fire:()=>f.fire(c),
   bloom:()=>bud(c),paw:()=>paw(c),star:()=>star(c),death:()=>skull(c),blade:()=>f.mark(c,'sword'),
   arrow:()=>arrowAt(c),back:()=>arrowAt(c,180),up:()=>arrowAt(c,-90),down:()=>arrowAt(c,90),
   repel:()=>arrowAt(c)+place(2,30,66,arrowAt(q,180)),pull:()=>arrow(c,29,64,1)+arrow(c,99,64,1,180),
   link:()=>f.link(c),heart:()=>f.heart(c),shield:()=>path(c,3,'M13 22L64 7 115 22 103 80 64 119 25 80Z',6)+
    path(c,5,'M24 30L62 18V98L35 72Z'),eye:()=>f.eye(c),aim:()=>aim(c),spark:()=>spark(c,64,64,1.59),
   bolt:()=>f.bolt(c),chain:()=>f.link(c)+spark(b,90,72,.66),time:()=>ring(c,64,64,1.61)+line(q,'M64 31V64L89 79'),
   frost:()=>spin(6,line(c,'M64 64V11M47 20L64 37 81 20',6)),gear:()=>f.gear(c,64,64,1.19),
   yes:()=>f.mark(c,'yes'),no:()=>f.mark(c,'no'),heal:()=>f.mark(c,'plus'),gem:()=>f.jewel(c),
   life:()=>f.figure(c),wing:()=>f.wings(c,''),boot:()=>f.boot(c),plant:()=>place(8,2,112,f.sprig(c)),
   mist:()=>round(c,33,71,.61)+round(c,89,71,.79)+round(c,60,49,.74),
   bee:()=>f.wings(e,'butterfly')+round(c,64,70,.65)+plate(d,37,64,54,11)+gem(d,64,48,.54),
   portal:()=>ring(c,64,64,1.6)+ring(q,64,64,.93)+spark(c,64,64,.68),
   arc:()=>line(c,'M11 101Q54 -47 109 81')+arrow(c,102,78,.92,60),
   spike:()=>path(c,3,'M17 111L34 38 49 68 66 7 80 65 102 36 113 111Z',5),
   field:()=>repeat(3,i=>plate(c,14,26+i*30,100,19)),spore:()=>f.dust(c)+gem(c,73,28),
   twin:()=>rot(-45,arrowAt(c))+rot(45,arrowAt(c)),rays:()=>spin(5,arrow(c,64,29,.83,-90)),
   beam:()=>rot(-45,plate(c,9,54,104,18)+spark(q,110,64,.61)),
   book:()=>f.book(c),chest:()=>f.chest(c),flask:()=>f.flask(c),item:()=>f.ingot(c),
   cross:()=>f.mark(c,'fork'),
   music:()=>plate(c,68,12,13,79)+round(c,52,89,.57)+path(c,3,'M75 10L110 31 106 49 75 34Z',3)
  }
  if(!signs[id])throw Error('Unknown rune '+id)
  return signs[id]()
 }
 const scroll=(c,icon)=>rot(12,plate(q,26,11,76,103,8)+plate(c,17,10,93,15,6)+plate(c,17,99,93,16,6)+small(icon,65))
 const medallion=(c,icon)=>ring(b,64,64,1.58)+round(c,64,64,.98)+small(icon)+f.four(gem(c,64,13,.58))
 const pendant=(c,icon)=>line(b,'M21 10L64 57 107 10',6)+place(20,34,88,medallion(c,icon))
 const wand=(c,icon)=>small(rot(39,
  plate(h,56,21,16,112)+plate(b,53,39,22,15)+place(33,-18,62,medallion(c,icon))),107)
 const cap=c=>path(c,3,'M16 87L44 41 91 9 111 24 82 29 94 77 122 91 89 109 26 105 5 96Z',5)+
  path(c,5,'M27 79L47 46 77 21 52 54Z')+path(b,3,'M24 76L90 62 96 77 19 89Z',3)+gem(c,65,76,.91)
 const bag=(c,full)=>ring(h,64,29,.67)+plate(c,15,24,98,92,19)+plate(h,22,69,84,39,8)+
  plate(c,12,28,104,46,12)+plate(b,51,56,26,29,6)+gem(full?t:d,64,69,.61)
 const mantle=(c,name)=>{
  if(has('hood'))return path(c,3,'M12 88L27 35 68 8 103 31 116 93 78 113 36 107Z',5)+
   path(d,1,'M30 83L46 48 68 39 94 57 96 92 63 103Z',4)+gem(b,66,33,.75)
  if(has('hat'))return cap(c)
  if(has('helmet')||has('cap'))return f.helm(c)+gem(b,64,33,.66)
  if(has('robes'))return path(c,3,'M38 11L64 21 90 11 118 62 94 72 110 114H18L33 71 8 62Z',5)+
   path(c,5,'M41 18L67 41 49 107H33L56 43Z')+plate(h,33,54,61,15)+gem(b,64,61,.77)
  if(has('chestplate')||has('tunic'))return f.chest(c)+(has('tunic')?plate(h,30,83,68,13):gem(b,64,57,1.15))
  if(has('pants')||has('leggings'))return f.legs(c)+(has('pants')?plate(h,19,77,34,27):'')+heavy()
  if(has('boots')||has('shoes'))return f.boot(c)+(has('shoes')?plate(q,42,60,62,12):plate(b,45,36,60,13))+heavy()
  function has(x){return name.includes(x)}
  function heavy(){return has('heavy')?plate(s,19,90,90,21,7):''}
 }
 const charm=(key,c)=>{
  const name=key.split('/').pop()
  if(name.endsWith('bangle'))return ring(c,64,64,1.48)+round(d,64,64,.83)+gem(b,64,26,1.1)+gem(c,64,26,.72)
  if(name.endsWith('_focus')||name.endsWith('_essence'))return name.endsWith('essence')?
   f.drop(c)+spark(q,57,54,.68):small(medallion(c,f.jewel(c)),name.startsWith('lesser')?88:122)
  if(name.endsWith('tome'))return f.book(c)+gem(c,70,60,1.11)
  return mantle(c,name)
 }
 return {...f,hue,small,line,star,wind,skull,paw,bud,arrowAt,aim,wave,rune,scroll,medallion,pendant,wand,cap,bag,
  mantle,charm}
}

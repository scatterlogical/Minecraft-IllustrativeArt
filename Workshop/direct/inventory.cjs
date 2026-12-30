// A six-shade material and its accent can share a silhouette across metals, crops and dye sets.
const {pigment}=require('../details/materials.cjs')
const variants=require('./variants.cjs')
const inlays=require('./inlays.cjs')
const cache=new WeakMap()
module.exports=(kit,ns,key,recipe,i,count,seed)=>{
 if(!cache.has(kit))cache.set(kit,require('../industry.cjs')(kit))
 const f=cache.get(kit)
 const {plate,path,repeat,rot,gem,round,spark,ring,small,line,place,at,group,spin,alpha,fill,boards}=f
 const {b,h,d,q,s,l,t,v,j}=f.c
 const phase=i/count*Math.PI*2
 const {kind,dye,accent}=recipe
 const color=f.ramp(pigment(accent||dye).slice(1))
 const base=f.ramp(pigment(dye).slice(1))
 const name=key.split('/').at(-1)
 const part=name.split('_').at(-1)
 const alloy=kind==='tool'&&(ns==='railcraft'||ns==='alltheores')
 const m=alloy?variants.metalColor(f,name,color):color
 const has=id=>name.includes(id)
 const stamp=(color,x,y,r)=>at(x,y,rot(seed%6*15,gem(color,0,0,.64),0,0),r)
 if(kind==='masonry'){
  if(has('planks')||has('log')){
   const grain=boards(m,has('planks')?4:7)
   if(count===1)return grain
   const seams=repeat(3,j=>at(17+39*j,12+(j%2)*30,path(m,5,'M0 2L3 11 2 28 7 35 3 31 0 20Z')))
   return grain+alpha(.57-.4*Math.cos(phase),seams)
  }
  if(has('ore'))return f.ore(has('deepslate')?d:has('nether')?j:s,m)
  if(has('wool'))return fill(m,3)+repeat(8,y=>repeat(8,x=>at(x*16,y*16,
   path(m,(x+y)%2?4:2,'M1 2L5 1 15 11 10 14Z')+path(m,2,'M5 10L3 15 0 12Z'))))
  if(has('brick')||has('tiles'))return f.ashlar(m,0,0,128,128)
  return f.pave(m,'flagstone')
 }
 if(kind==='heart'){
  const tint=has('blinking')?q:key.includes('frozen')?t:key.includes('poison')?l:key.includes('wither')?d:base
  const art=f.heart(tint)+(has('hardcore')?path(q,4,'M34 43L60 53 54 62 37 58ZM94 43L68 53 74 62 91 58Z'):'')
  const half=has('half')?'<defs><clipPath id="half"><rect width="64" height="128"/></clipPath></defs>'+
   '<g clip-path="url(#half)">'+art+'</g>':art
  return has('empty')?f.heart(d):half
 }
 function metal(){
  if(ns==='actuallyadditions'&&/^(palis|void)_crystal_shard$/.test(name))return inlays.fragment(f,m)
  if(ns==='waystones'&&name==='crumbling_attuned_shard')return inlays.crumbling(f,m)
  if(ns==='allthemodium'&&name==='unobtainium_allthemodium_alloy_dust')return inlays.alloyDust(f,m)
  if(alloy&&(part==='shard'||name.startsWith('dirty_')))return f.part(m,name)
  if(ns==='sophisticatedbackpacks'&&part==='upgrade')return variants.upgrade(f,name)
  if(part==='sign'&&(ns==='farmersdelight'||has('hanging')))return variants.sign(f,name,m)
  if(/^(pickaxe|axe|hoe|paxel|shovel|sword|blade|wrench|knife|hammer|spear|pick)$/.test(part)){
   const type={paxel:'pickaxe',knife:'dagger',pick:'pickaxe',blade:'sword'}[part]||part
   return f.tool(m,type,base)+(part==='paxel'?plate(b,51,52,23,22):'')
  }
  if(part==='shears')return kit.shearBlade(m)+kit.shearGrip(h)
  if(part==='saw')return kit.sawBlade(m)+kit.sawGrip(h)
  if(part==='shield')return f.rune(m,'shield')+small(f.rune(b,'spike'),47)
  if(part==='arrow')return rot(-45,f.arrow(m,64,64,2.05))
  if(part==='bow'||part==='crossbow')return f.bow(m,0)+(part==='crossbow'?plate(h,50,48,60,19):'')
  if(part==='helmet')return f.helm(m)
  if(part==='chestplate')return f.chest(m)
  if(part==='leggings')return f.legs(m)
  if(part==='boots')return f.boot(m)
  if(part==='ingot'||part==='brick')return f.ingot(m)
  if(part==='ore')return f.ore(s,m)
  if(part==='nugget')return gem(m,65,71,1.7)+gem(m,35,84,.72)
  if(part==='rod'||part==='stick'||part==='bolt')return rot(41,plate(m,51,2,26,124,6)+
   (part==='bolt'?plate(m,41,7,46,24):path(m,5,'M55 12L63 6 61 94 55 109Z')))
  if(part==='plate')return rot(-12,plate(m,15,21,98,86,10)+path(m,4,'M21 75L65 27H95L28 92Z'))
  if(part==='coil'||part==='wire'||part==='spool')return rot(25,f.coil(m))
  if(part==='gear'||part==='cogwheel')return f.gear(m,64,64,1.34)
  if(part==='motor'||part==='battery'||part==='drill')return f.coil(m)+plate(s,22,17,84,21)+gem(t,63,65,1)
  if(part==='upgrade'||part==='circuit'||part==='processor'){
   const glyph=['rays','time','bolt','wind','gear','gem','star','water','field','link','chain','arrow']
   const mark=has('speed')?'time':has('energy')?'bolt':has('fluid')?'water':glyph[seed%glyph.length]
   return plate(d,9,15,110,99,10)+plate(m,16,20,96,86,7)+small(f.rune(q,mark),60)+
    repeat(6,i=>plate(b,20+16*i,99,9,17,2))
  }
  if(part==='sign')return plate(h,53,69,21,51)+plate(m,6,16,116,65)+plate(h,15,31,99,8)+plate(h,15,51,74,8)
  if(part==='boat')return path(m,3,'M3 45L60 60 125 30 103 95 37 108Z',5)+
   path(m,5,'M8 45L52 24 122 31 60 62Z',4)+path(m,1,'M27 43L55 31 99 35 60 53Z')
  if(part==='bucket')return f.bucket(s,m)
  if(part==='potion'||part==='bottle')return f.flask(m)
  if(part==='book')return f.book(m)
  if(part==='key')return rot(40,ring(m,64,34,.89)+plate(m,55,56,17,66)+plate(m,65,88,27,17))
  if(part==='ring')return ring(m,64,75,1.33)+gem(b,64,27,1.03)
  if(part==='wand')return f.wand(m,f.rune(q,'star'))
  if(part==='heart')return f.heart(m)
  if(part==='dye'||part==='dust'||part==='powder'||part==='grit'||part==='flour')return f.dust(m)
  if(part==='essence')return spin(4,gem(m,64,29,1.15))+round(base,64,64,.56)+stamp(q,64,64,.82)
  if(part==='seeds')return repeat(4,i=>rot(25+i*64,gem(m,64,i%2?33:25,.95),64,64))+stamp(l,64,64,.8)
  if(part==='apple')return round(m,44,75,1.02)+round(m,83,76,1.03)+rot(32,plate(h,56,6,13,51))+
   path(l,3,'M58 43L25 36 17 11 47 17Z',4)
  if(part==='cookie')return round(m,64,64,1.51)+spin(6,gem(h,64,31,.44))
  if(part==='bread')return rot(-31,plate(m,9,28,110,74,21)+repeat(3,i=>rot(10,plate(q,32+i*28,31,8,32,3))))
  if(part==='carrot')return rot(39,path(m,3,'M42 27H89L65 123Z',5)+place(34,0,58,f.sprig(l)))
  if(part==='orb'||part==='pearl')return round(m,64,64,1.39)+spark(q,45,42,.7)
  if(part==='chest'||part==='log')return plate(m,12,23,104,89)+plate(h,14,52,100,14)+plate(b,51,48,26,27)
  if(part==='chunk'||part==='clump')return gem(m,46,76,1.83)+gem(base,77,45,1.62)+gem(m,88,89,1.51)
  return f.jewel(m)
 }
 const sheen=count>1?spark(q,61+39*Math.cos(phase),61+38*Math.sin(phase),.59):''
 return small(metal(),115)+sheen
}

// The indicator and the tool face are separate so powered states retain the same silhouette.
module.exports=kit=>{
 const f=require('./arcana.cjs')(kit)
 const {d,s,q,t,b,h,a,l,u,j,v,w,o,e}=f.c
 const {plate,fill,ring,gem,repeat,rot,place,slab,frame,small,gear,round,path}=f
 const materials={...f.metals,...f.dyes,bronze:'c18649',brass:'daa950',steel:'667081',nickel:'b8b695',
  aluminum:'c3d6db',aluminium:'c3d6db',silver:'bfcee4',tin:'a4bfc8',lead:'555a89',zinc:'8fa19f',
  constantan:'e8996a',electrum:'eada76',invar:'919984',uranium:'83b359',coal:'39343f',charcoal:'463843',
  quartz:'efe4e3',lapis:'334da9',redstone:'d32836',obsidian:'493959',ender_pearl:'288983',emerald:'54bc75',
  sulfur:'ead344',creosote:'614529',coke:'3e4353',golden:'ffb739',wooden:'976348',wood:'9d6740'}
 const palette=more=>{
  const colors={...materials,...more}
  return (name,fallback=s)=>f.match(colors,name)?f.color(colors,name):fallback
 }
 const meter=(c,n,y=102)=>repeat(n,i=>plate(c,59+15*(i-(n-1)/2),y,10,10,2))
 const panel=(c,icon,active=false)=>slab(c)+plate(d,9,10,110,84,10,true)+
  plate(c,14,14,100,76,9)+plate(d,20,20,88,64,6,true)+place(31,19,66,icon)+
  repeat(3,i=>plate(d,13,99+6*i,61,5,2))+plate(active?l:d,85,99,31,16,5)
 const port=(c,light=d)=>slab(c)+f.flange(d,64,64,.91)+ring(c)+gem(light,64,64,1.03)
 const strip=(c,vertical=false)=>rot(vertical?90:0,fill(d,2)+repeat(4,i=>plate(c,0,32*i,128,32,3)))
 const pipe=(c,accent=d)=>fill(d,2)+plate(c,0,5,128,118)+fill(c,4,0,23,128,12)+fill(c,2,0,89,128,21)+
  repeat(2,i=>plate(accent,6+i*101,0,15,128,3))
 const tank=(c,fluid)=>f.glass(e)+(fluid?f.alpha(.68,fill(fluid,3,8,38,112,83)):'')+frame(c)+
  repeat(5,i=>fill(c,2,13,23+i*19,i%2?12:22,4))
 const battery=(c,level=3)=>plate(s,46,5,36,17)+plate(c,25,15,78,105,10)+plate(d,33,24,62,87,7,true)+
  repeat(4,i=>plate(i<level?c:d,39,88-19*i,50,15,3))+small(f.bolt(q),66)
 const chip=(c,icon)=>repeat(4,i=>rot(i*90,repeat(5,k=>plate(b,25+k*17,6,9,19,2))))+
  plate(c,17,17,94,94,9)+plate(d,25,25,78,78,5)+small(icon,68)
 const spool=c=>rot(32,plate(h,26,11,76,20)+plate(h,26,97,76,20)+repeat(6,i=>plate(c,32,26+i*13,64,15)))
 const dial=(c,angle=0)=>ring(c,64,64,1.59)+round(q,64,64,.96)+
  repeat(7,i=>rot(i*38-114,plate(d,61,24,6,10,2)))+rot(angle,path(j,3,'M64 23L71 75H57Z',2))+gem(d,64,64,.69)
 const wrench=c=>f.tool(c,'wrench')
 const drill=(c,grip=h)=>rot(38,plate(grip,48,71,32,57,8)+plate(c,33,50,62,48,8)+
  path(s,3,'M39 52L64 -6 89 52Z',4)+repeat(3,i=>rot(-14,plate(d,55-i*6,9+i*14,18+i*12,7),64,12+i*14))+
  plate(d,28,47,72,16)+gem(b,64,79,.87))
 const component=(c,name)=>{
  if(/wire|cable/.test(name))return spool(c)
  if(/sheet|plate|foil/.test(name))return f.part(c,'plate')
  if(/stick|rod|tube/.test(name))return f.part(c,'rod')
  if(/powder|dust|grit/.test(name))return f.dust(c)
  if(/chunk|crushed|raw/.test(name))return f.part(c,'raw')
  if(/nugget|ingot|gear|shard|crystal/.test(name))return f.part(c,name)
  if(/screw|bolt/.test(name))return rot(39,plate(c,54,23,20,96)+plate(c,37,9,54,24)+
   repeat(6,i=>plate(d,51,46+i*12,26,4,1)))
 }
 const press=(c,active)=>plate(d,13,9,102,110)+plate(c,24,17,80,91)+plate(d,32,26,64,73,4,true)+
  plate(s,52,22,24,active?51:25)+plate(c,31,active?67:43,66,14)+plate(active?a:s,31,84,66,11)
 const grille=(c,vertical=false)=>rot(vertical?90:0,repeat(5,i=>plate(c,0,5+i*26,128,12,2)))
 const ladder=c=>plate(c,9,0,14,128)+plate(c,105,0,14,128)+repeat(4,i=>plate(c,12,9+i*32,104,13))
 return {...f,palette,meter,panel,port,strip,pipe,tank,battery,chip,spool,dial,wrench,drill,
  component,press,grille,ladder}
}

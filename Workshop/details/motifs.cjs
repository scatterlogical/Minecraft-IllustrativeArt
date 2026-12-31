const {path,rect,repeat,at,scale,group,mix}=require('../surface.cjs')
const {spark,fade}=require('./materials.cjs')
const turn=(degrees,b)=>group('rotate('+degrees+' 64 64)',b)
const gestures={
 cheer:[19,7,108,7],clap:[54,49,70,51],custom:[12,44,117,72],dab:[45,39,122,15],
 dance:[18,24,115,89],exorcist:[13,114,117,114],facepalm:[53,31,101,103],headbang:[13,38,99,23],
 jet:[9,107,119,107],no:[85,79,43,79],point:[26,108,123,53],salute:[23,108,83,19],
 shrug:[9,39,117,39],think:[85,93,62,53],tpose:[6,66,122,66],wave:[27,106,109,8],
 weep:[52,39,78,41],yes:[27,108,100,12],zombie:[9,48,35,38]
}
function gesture(f,name,m){
 const {plate,round,line,rot,gem}=f
 const {b,h,q,t,d}=f.c
 const [x,y,u,v]=gestures[name]||[21,93,106,93]
 const sleeve=m.map(c=>c.slice(1))
 const arm=(sx,x,y)=>line(sleeve,'M'+sx+' 66L'+x+' '+y,11)+round(b,x,y,.2)
 const angle=name==='dab'?27:name==='headbang'?-33:name==='think'?-9:0
 const face=rot(angle,plate(h,38,10,52,48,8)+plate(b,40,18,48,39)+
  path(hue(h,3),'M39 12H88V26L72 23 58 32 60 25 47 33 40 27Z')+
  repeat(2,i=>plate(d,49+24*i,33,7,11,2)+plate(q,50+24*i,33,5,4,1)),64,35)
 const badge=name.startsWith('patreon')?gem(b,64,87,.9)+spark(64,84,5,'#fff5ad'):''
 return plate(sleeve,32,57,64,62,14)+plate(t,39,98,50,10)+face+arm(35,x,y)+arm(93,u,v)+badge+
  (name==='weep'?repeat(2,i=>path('#64f5ff','M'+(43+i*40)+' 44l3 17 -7 -1Z')):'')
}
const hue=(p,i)=>'#'+p[i]
function liquid(m,phase,seed,flow){
 const band=(i,glint)=>{
  const u=i*31+seed%37
  const a=7*Math.sin(phase+u),b=10*Math.cos(phase+u)
  const v=13+i*25
  const d='M0 '+v+'l31 '+a+' 19 '+b+' 38 '+(-a)+' 40 '+(-b)+'v6l-40 '+b+
   ' -38 '+a+' -19 '+(-b)+' -31 '+(-a)+'Z'
  return fade(glint?.57:.44,path(glint?m[4]:m[2],d))
 }
 const streaks=repeat(4,i=>band(i,i%2===1))
 const sx=64+26*Math.sin(phase),sy=62+19*Math.cos(phase)
 const fleck=at(sx,sy,path(m[1],'M-14 1L-4 -7 16 -4 5 6 -9 5Z')+
  path(m[4],'M-10 0L-4 -5 11 -3 0 -1Z')+spark(-4,-5,4,m[5]))
 return rect(0,0,128,128,m[3])+turn(flow?90:0,streaks+fleck)
}
function mote(key,m,seed){
 const flare=spark(64,64,58,m[2])+spark(64,64,43,m[4])+spark(64,64,23,m[5])
 if(/splash|drip|drop|blood/.test(key))return turn(seed%121-60,
  path(m[1],'M60 7L90 58 98 86 82 110 47 116 26 94 31 68Z')+
  path(m[3],'M60 19L88 64 87 88 68 99 34 86Z')+path(m[5],'M42 73L61 30 55 70Z'))
 if(/orb|bubble|soft|round|portal/.test(key))return repeat(8,i=>fade(.2,
  '<circle cx="64" cy="64" r="'+(60-i*6)+'" fill="'+m[3+Math.floor(i/3)]+'"/>'))
 if(key.includes('music'))return path(m[4],'M36 91V29L108 11V84H74V66H94V34L49 49V109H15V91Z')
 return turn(seed%70,flare+turn(45,fade(.8,spark(64,64,28,m[5]))))
}
module.exports=(kit,ns,key,recipe,m,i,count,seed)=>{
 const {kind,opacity}=recipe
 const phase=2*Math.PI*i/count
 const name=key.split('/').at(-1)
 if(kind==='rope'){
  const loop='M103 104Q54 127 26 92Q4 65 32 34C69 -6 130 30 101 73C72 114 21 72 55 46Q83 31 83 58L78 87L51 111'
  const cord=(ink,w,dash='')=>'<path d="'+loop+'" stroke="'+ink+'" stroke-width="'+w+
   '" stroke-linecap="round" stroke-linejoin="round" fill="none" '+dash+'/>'
  return cord('#2d1a29',20)+cord('#995331',14)+cord('#ecaa55',11,'stroke-dasharray="2 10"')+
   cord('#ffe79a',5,'stroke-dasharray="2 10"')
 }
 if(kind==='vignette'){
  const inner='<stop offset=".38" stop-color="'+m[3]+'" stop-opacity="0"/>'
  const edge='<stop offset="1" stop-color="'+m[2]+'" stop-opacity=".92"/>'
  return '<defs><radialGradient id="aura" r=".7">'+inner+edge+'</radialGradient></defs>'+
   rect(0,0,128,128,'url(#aura)')
 }
 if(kind==='liquid'){
  if(recipe.surface==='molten')return require('./molten.cjs')(i,count)
  const body=liquid(m,phase,seed,key.includes('flow'))
  return opacity===1?body:fade(opacity,body)
 }
 if(kind==='dust'){
  const strength=count===1?1:.78+.22*Math.cos(phase)
  return fade(Math.max(.32,opacity)*strength,mote(key,m,seed))
 }
 if(kind==='silk')return fade(opacity,rect(0,0,128,128,m[2])+repeat(8,j=>{
  const x=j*32-128
  const c=name.includes('rainbow')?['#e14958','#ffb642','#9bde47','#3edbdd','#9986ff'][j%5]:m[4]
  return fade(.7,path(c,'M'+x+' 0l128 128h15L'+(x+19)+' 0Z'))
 }))
 if(kind==='shade')return repeat(16,j=>fade((j+1)/17,rect(0,j*8,128,8,m[2])))
 if(kind==='focus')return path('#fff4b8','M1 1H127V127H1Z M6 6V122H122V6Z')+
  path('#f7ae3a','M0 0H42L5 5 0 40ZM128 128H86L123 123 128 88Z')
 if(kind==='charm'||kind==='relic')return require('./relics.cjs')(kit,ns,key,m,i,count)
 const f=require('../arcana.cjs')(kit)
 const {q,b,t,v}=f.c
 if(kind==='emote')return f.small(gesture(f,name,m),113)
 if(kind==='input')return f.plate(t,55,11,61,106,8,true)+f.plate(q,66,22,38,84)+
  f.arrow(b,48+12*Math.sin(phase),64,1.6)
 if(kind==='glyph'){
  const type={fuse:'link',obliterate:'spike',pack:'earth',polish:'star',press:'down',whirl:'wind'}
  return f.medallion(v,f.rune(q,type[name.slice(6)]))+spark(64+37*Math.cos(phase),64+37*Math.sin(phase),12,'#fff')
 }
 throw Error('Unknown detail '+kind+' '+key)
}

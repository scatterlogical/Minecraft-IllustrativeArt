const {at,scale,path,rect,mix,ramp,repeat,cube,bevel}=require('../surface.cjs')
const {pigment,cut,fade,runs,outline,grain,rune,ink,ivory,brass}=require('./materials.cjs')
const dragonBoxes=require('./dragons.json')

function eyes(w,h,angry,iris,shut=false){
 const brow=path(ink,angry?'M0 1.6L3 2.8V4L.4 4Z':'M0 2L1.5 1.6 2.6 2.2 1.5 2.1Z')
 const eye=shut?path(ink,'M0 3L1 4 2.5 3.4 1 4.6Z'):brow+
  path(ink,'M0 3L.8 2.2 2.1 2.5 2.6 4.5 2 5.4 .6 5Z')+
  path(angry?'#fa4028':iris,'M.5 3.7L1.4 4.2 2.1 3.7 2 4.9 .9 4.7Z')+
  rect(.65,angry?3.1:2.6,.84,.88,'#ffffff')
 const mouth=path(ink,angry?'M2.5 6L3.5 5 4.5 6 3.5 5.7Z':'M2.6 5.35L3.5 5.7 4.4 5.35 3.5 6.2Z')
 return scale(w/7,h/7,eye+at(7,0,scale(-1,1,eye))+mouth)
}
function pollen(x,y){
 return at(x,y,path('#753020','M0 1L1 0 2.6 .8 2.3 2.5 1 3 0 2.5Z')+
  path('#ffb428','M.15 1L1 .2 2.4 .8 2 2 1 2.6 .2 2Z')+rect(.4,.8,.82,.8,ivory))
}
// Productive Bees geo/entity: default body, thicc abdomen, crystal clusters, shell, crown and cap.
function bee(key,[tag,base,trim,code],seed){
 const large=tag==='jumbo',angry=key.includes('angry'),loaded=key.includes('nectar')
 const stripe=['#df9c31','#52b1d2','#a184c9','#ea5b39','#85bc4b','#b74378','#2cbbab','#ccc4bd'][seed%8]
 const p=ramp(mix(pigment(base),stripe,(seed%21+1)*.007))
 const q=ramp(mix(pigment(trim),ink,.4)),gem=ramp(mix(p[4],brass,.5))
 const wing=path('#312a4c','M0 2L2 0 7 .3 9 2 8 5 4 6 0 4Z')+
  path('#b5eef9','M.55 2L2 .5 7 .8 8.5 2 7.6 4.7 4 5.5 .55 4Z')+
  path('#7295bb','M1 2L4 3 7 1 5 3 8.5 2 4.9 3.7 4 5.6 4 3.8Z')+path('#ffffff','M2 1H5L1 2Z')
 const bands=(i,w,h)=>{
  const n=2+(seed%2),l=10/(n+1)
  let stripe=rect(0,0,10,7,p[3])+repeat(n,j=>at(l*(j+1)-1.15,0,
   path(q[1],'M0 0H2.5L2 3 2.6 7H0L.6 3Z')+path(q[3],'M.4 0H2.1L1.6 3 2 6H.6L1 3Z')))
  stripe+=path(p[5],'M0 0H10V.34L1 .64 0 1Z')+path(q[1],'M0 6.5L10 6V7H0Z')
  const bars=i<2?scale(w/7,h/10,'<g transform="matrix(0 -1 1 0 0 10)">'+stripe+'</g>'):
   at(i===2?w:0,0,scale((i===2?-1:1)*w/10,h/7,stripe))
  return bars+(loaded&&[2,4].includes(i)?pollen(w/2-1,h-3):'')
 }
 function torso(i,w,h){
  if(i===3)return bevel(p,w,h)+path(p[5],'M1 0H6L3.5 1.5Z')+eyes(w,h,angry,'#8495d3')
  if(i===5)return bevel(q,w,h)+at(w/2,h/2,rune(p[3],2))
  return bands(i,w,h)
 }
 const facet=(m)=>(i,w,h)=>bevel(m,w,h)+scale(w,h,path(m[5],'M0 .1L.7 0 .2 .7Z'))
 let b=large?cube(3,3,7,7,5,torso)+cube(30,0,9,9,8,bands)+cube(9,0,1,1,1,facet(q)):
  cube(0,0,7,7,10,torso)+rect(24,9,4,1,ink)
 b+=repeat(2,i=>cube(large?0:2,i*3,1,2,3,facet(q)))
 b+=at(6,18,wing+at(18,0,scale(-1,1,wing)))
 b+=repeat(3,i=>{
  const w=i?5:3,legs=rect(0,0,1,2,ink)+rect(w-1,0,1,2,ink)
  return at((i?27:28)-(large?2:0),1+i*2,legs+at(w,0,legs))
 })
 if(tag==='crystal')b+=cube(50,54,3,2,4,facet(gem))+cube(48,47,4,3,4,facet(p))+
  cube(52,60,3,1,2,facet(gem))+cube(42,58,3,4,2,facet(p))
 if(tag==='shell')b+=cube(36,46,8,6,6,facet(gem))+cube(48,58,4,1,4,facet(q))
 if(tag==='fbi')b+=cube(32,51,8,5,8,facet(ramp('#37376a')))+rect(16,59,16,4,'#292651')+
  rect(17,63,12,1,'#10142f')+at(44,61,rune(ivory,2))
 if(tag==='royal')b+=repeat(4,i=>at(44+5*i,59,
  path('#d38a24','M0 2L1.5 4 2.5 0 3.5 4 5 2V5H0Z')+rect(0,5,5,2,'#f8c849')+at(2.5,5,rune(p[2]))))
 b=path(p[2],outline(runs(code)))+b
 return tag==='gas'?fade(.54,b):b
}

const scales={
 red:'#cf3e34',green:'#55aa56',bronze:'#bd7440',gray:'#7e7484',blue:'#498fc7',white:'#dfedfa',
 silver:'#b3b8d4',sapphire:'#2a55bb',black:'#39354b',amethyst:'#9c4ec5',copper:'#cf7348',electric:'#3479d6'
}
// Tabula base male/female share these UV boxes. The wing planes overlap one another on the atlas.
// Paint those as a single membrane under the bone panels, clipped to each stage's fitted UV islands.
function wyrm(key,[code]){
 const [,species,state]=key.split('/'),[variant,age,pose]=state.split('_')
 const mask=outline(runs(code)),cold=species==='icedragon',storm=species==='lightningdragon'
 const glow=mix(cold?'#83fff9':storm?'#e2b2ff':'#ffce43',scales[variant],.09+.03*Number(age))
 if(pose==='eyes')return path(glow,mask)+fade(.9,path('url(#weave)',mask))+grain('shine',4)
 const c=mix(scales[variant],ink,(Number(age)-1)*.095),p=ramp(c)
 const q=ramp(mix(c,cold?'#cafbff':storm?'#b2b6fe':'#ffba58',.66))
 const bone=ramp(cold?'#c5efee':storm?'#7f8cc2':'#cdb586')
 let art=rect(0,0,256,128,p[3])
 for(const [x,y,w,h] of [[54,90,18,35],[106,90,18,28],[153,90,18,19]]){
  art+=at(x,y,scale(w,h,path(p[2],'M0 0H1V1H0Z')+
   path(p[3],'M1 0L.95 .9 .36 .72 .68 .56 .31 .45Z')+
   path(p[4],'M1 0L1 .95 .93 .7Z')+path(q[3],'M1 .1L.65 .56 .89 .5 .36 .85 .97 .44 .75 .51Z')))
 }
 for(const [part,x,y,w,h,d] of dragonBoxes[species]){
  const bony=/horn|spike|toe|claw|teeth/.test(part)
  const belly=/body|tail|neck|jaw/.test(part)
  art+=cube(x,y,w,h,d,(i,a,b)=>{
   const m=bony?bone:belly&&(i===1||part==='jaw')?q:p
   return bevel(m,a,b)+(a>=3&&b>=3&&!bony?rect(0,0,a,b,'url(#weave)'):'')
  })
 }
 const eye=pose==='sleeping'?path(ink,'M-1 0L0 .3 1 -.4 .2 .6Z'):
  path(ink,'M-1.3 -.8L1 .1 .5 .95 -.9 .77Z')+
  path(glow,'M-1 -.5L.8 .15 .1 .65 -.5 .5Z')+rect(-.18,-.2,.28,.8,ink)
 art+=at(9,59.25,eye)+at(cold?16:15,59.25,scale(-1,1,eye))
 return grain('scale',3)+cut('wing',mask,scale(2,2,art))
}
module.exports={bee,wyrm,eyes,pollen}

// The coordinate tables contain shared UV runs [u,v,width,height], grouped by material.
// Layouts use the mod's own grid so eyes, cloth cutouts and transparent passes stay registered.
const {at,scale,path,rect,mix,ramp,repeat,group}=require('../surface.cjs')
const tables=require('./tables.cjs')
const ink='#1b1529',ivory='#fff2ce',brass='#e6a444'
const swatches=[
 '#e23844','#ec572f','#e78734','#f4b534','#edd942','#b2d343','#77c045','#50b53c',
 '#30b759','#24b67d','#20b698','#24bcbb','#32b5d2','#359bcf','#4e7fdd','#5065dc',
 '#6653d9','#8353ce','#a24acd','#b94eb5','#dc459e','#de4489','#e34071','#df3958'
]
function pigment(id){
 if(id==='black')return '#000000'
 if(id[0]==='g')return mix('#191425','#fffbec',Number(id[1])*.101+.03)
 const h='abcdefhijklmnopqrstuvwxy'.indexOf(id[0])
 const c=swatches[h],n=Number(id[1]),s=Number(id[2])
 const dye=mix(c,'#847c89',.6-s*.19)
 return n<5?mix('#160e26',dye,.17+n*.164):mix(dye,'#fff9de',.08+(n-5)*.205)
}
function runs(code){
 const blocks=[]
 for(const row of Array.isArray(code)?code:tables[code]){
  for(let i=0;i<row.length;i+=4)blocks.push(row.slice(i,i+4))
 }
 return blocks
}
function outline(boxes){
 return boxes.map(([x,y,w,h])=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z').join('')
}
function cut(id,d,body){
 return '<defs><clipPath id="'+id+'"><path d="'+d+'"/></clipPath></defs>'+
  '<g clip-path="url(#'+id+')">'+body+'</g>'
}
const fade=(alpha,b)=>'<g opacity="'+alpha+'">'+b+'</g>'
const stroke=(d,c,w)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+
 '" stroke-linecap="round" stroke-linejoin="round"/>'
const turn=(degrees,b)=>group('rotate('+degrees+')',b)
const rune=(c,size=1)=>scale(size,size,path(c,'M0 -1L.24 -.25 1 0 .24 .25 0 1 -.24 .25 -1 0 -.24 -.25Z'))
function grain(kind,pitch){
 const light='#fff1c8',dark='#140925',snow='#f5ffff'
 const art={
  fur:fade(.2,path(dark,'M1 3L3 4 6 2 3.3 6ZM10 10L12 11 15 10 12 13Z'))+
   fade(.28,path(light,'M2 2L5 1 4 3ZM7 10L10 7 9 10ZM14 4L15 1 16 3Z')),
  plume:repeat(2,j=>repeat(2,i=>at(i*8,j*8,
   fade(.34,path(dark,'M0 2L3 6 4 4 5 6 8 2 6 7 4 8 1 6Z'))+
   fade(.37,path(light,'M1 0L3 3 4 .5V5Z'))))),
  plate:fade(.22,path(light,'M0 0H5L0 5ZM5 16L16 5V12L12 16ZM7 0H9L0 9V7Z'))+
   fade(.19,path(dark,'M3 12L8 7 6 11Z')),
  scale:repeat(2,j=>repeat(3,i=>at(i*8-4*j,j*8,
   fade(.44,path(dark,'M0 3L4 6 8 3 6.5 6 4 8 1.5 6Z'))+
   fade(.38,path(light,'M.75 1.5L4 1 7.25 1.5 3.5 2.25 1.5 4Z'))))),
  timber:fade(.38,path(dark,'M0 3L8 2 16 3 9 4ZM0 12L9 9 16 12 10 10ZM2 15L6 13 9 14Z'))+
   fade(.33,path(light,'M1 4L8 4 2 5ZM4 9L11 7 15 9 10 8Z')),
  stone:fade(.23,path(dark,'M1 10L5 5 9 6 7 9ZM13 13L16 12 14 15ZM10 2L12 0 15 4Z'))+
   fade(.3,path(light,'M1 6L5 3 8 4 5 4ZM6 14L11 10 9 13Z')),
  alloy:fade(.43,path(snow,'M0 3H7L10 1 8 4H0ZM7 12L10 10H16V11H11Z'))+
   fade(.34,path(dark,'M0 7H5L9 5 6 8H0ZM7 15L10 13H16V14H11Z')),
  cloth:fade(.25,path(dark,'M0 0L3 2 0 5ZM8 8L11 10 8 13Z'))+
   fade(.25,path(light,'M3 2L8 0 4 4ZM11 10L16 8 12 12Z')),
  shine:fade(.66,at(4,6,rune(snow,3))+at(12,12,rune(light,2)))+
   fade(.28,path(snow,'M2 14L4 10 6 14ZM9 5L14 1 12 4Z'))
 }[kind]
 if(!art)throw Error('Unknown UV material '+kind)
 const f=pitch/16
 return '<defs><pattern id="weave" width="'+pitch+'" height="'+pitch+'" patternUnits="userSpaceOnUse">'+
  scale(f,f,art)+'</pattern></defs>'
}
function inlay(kind,p,q,a,variant){
 const trim=kind==='plate'||kind==='alloy'
 const line=path(p[1],'M0 .91L.51 .96 1 .84V1H0Z')+path(p[4],'M0 0H1L.78 .065 .1 .11 0 .45Z')
 const fold=path(p[2],'M0 .66L.24 .88 .76 .76 1 .44V.85L.51 .96 0 .91Z')
 if(trim){
  const crest=path(q[1],'M.1 .75H.34L.5 .62 .66 .75H.9L.5 .9Z')+
   path(q[4],'M.28 .75L.5 .67 .72 .75 .5 .81Z')+at(.5,.74,rune(a,.084))
  return fold+line+path(q[2],'M0 .09L.5 .18 1 .09 1 .19 .5 .26 0 .19Z')+
   path(q[4],'M0 .08L.5 .15 1 .08 1 .125 .5 .2 0 .125Z')+(variant%3?crest:'')
 }
 if(kind==='cloth')return fold+line+path(q[3],'M0 .82L.5 .89 1 .82V.86L.5 .94 0 .86Z')+
  repeat(5,i=>at((i+.5)/5,.78,rune(q[4],.026)))
 if(kind==='timber')return fold+line+path(q[1],'M.12 .58L.3 .4 .75 .48 .39 .53 .62 .57 .24 .64Z')
 if(kind==='shine')return fade(.45,path(p[5],'M0 0H1L.14 .13 0 .72Z'))
 return fade(.72,fold+line+[
  path(p[4],'M.14 .18L.38 .22 .17 .4ZM.48 .32L.8 .12 .62 .36Z'),
  path(p[4],'M.35 .05L.51 .3 .78 .17 .54 .46Z'),
  path(p[2],'M.07 .08L.33 .33 .24 .04ZM.65 .1L.72 .41 .84 .06Z'),
  path(p[4],'M0 .29L.45 .09 .28 .33 .11 .33Z')
 ][variant%4])
}
function decorate(kind,w,h,data,seed,details=''){
 const pitch=Math.max(4,Math.min(16,Math.max(w,h)/8))
 const accents=['#f6bf54','#ef9841','#ebb264','#84cee8','#70ddd3','#952e4e','#e3d18c','#a998ea']
 const accent=accents[seed%accents.length],q=ramp(accent)
 let body=grain(kind,pitch),mask=''
 // Paint a single silhouette first. Adjacent islands share boundaries, without seams between UV runs.
 const groups=data.map(([id,opacity,code])=>{
  const islands=runs(code),d=outline(islands)
  mask+=d
  return {opacity,d,islands,p:ramp(pigment(id)),black:id==='black'}
 })
 const regions=new Set(groups.map(x=>x.opacity))
 for(const opacity of regions){
  const matching=groups.filter(x=>x.opacity===opacity)
  let b=matching.map(({p,d})=>path(p[3],d)).join('')
  b+=path('url(#weave)',matching.filter(x=>!x.black).map(x=>x.d).join(''))
  for(const {p,islands,black} of matching){
   if(black)continue
   for(const [x,y,a,t] of islands){
    if(a<4||t<3||a*t<20)continue
    b+=at(x,y,scale(a,t,inlay(kind,p,q,accent,seed+x+y)))
   }
  }
  body+=opacity===100?b:fade(opacity/100,b)
 }
 return body+(details?cut('face',mask,details):'')
}
module.exports={pigment,runs,outline,cut,fade,stroke,turn,rune,decorate,ink,ivory,brass,grain}

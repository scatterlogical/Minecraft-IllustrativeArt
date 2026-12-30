// Material recipes are expressed on the mod's logical grid. Each run addresses one UV island.
// All colours come from the workshop dyes. No source image or resource pack is used at build time.
const {at,scale,rect,path,mix,ramp,repeat}=require('../surface.cjs')
const dyes=[
 'e04049','ed6839','e58438','f5b437','eed252','beda4f','83c047','44ac43',
 '31b456','28bd83','26b795','22c2bd','3ab6cf','339fd9','4583e6','5760d7',
 '684fce','864bd8','a553e1','c048c9','da4f95','ec498b','d63e6c','da3854'
]
function pigment(id){
 if(id[0]==='g')return mix('#111111','#ffffff',Number(id[1])*.105+.042)
 const hue=dyes['abcdefhijklmnopqrstuvwxy'.indexOf(id[0])]
 const level=Number(id[1]),tint=Number(id[2])
 const paint=mix('#'+hue,'#868390',.64-tint*.21)
 return level<5?mix('#120e22',paint,.145+.17*level):mix(paint,'#fffceb',.076+.218*(level-5))
}
const fade=(v,b)=>'<g opacity="'+v+'">'+b+'</g>'
const use=(id,x=0,y=0)=>'<use xlink:href="#'+id+'" x="'+x+'" y="'+y+'"/>'
const inks={
 join:['M0 11L4 8 15 9 6 10 2 13ZM2 4L7 3 11 5 6 4Z','M0 6L7 5 9 6 4 6.5ZM7 13L11 10 16 11 12 12Z'],
 stone:['M0 6L7 1 3 5 6 6 1 9ZM10 13L14 9 16 11Z','M5 10L7 8 11 7 7 11ZM12 3L14 1 16 2Z'],
 cloth:['M2 1L4 4 2 7 3 4ZM8 6L12 10 9 13 10 10Z','M2 0L6 4 4 8 5 4ZM12 7L15 10 11 14 13 10Z'],
 pane:['M0 9L10 0H12L0 12Z','M0 13L14 0H16L0 16ZM6 15L15 6 13 11Z'],
 alloy:['M0 5L7 1 5 4 9 3 3 6ZM8 14L14 12 16 13Z','M1 7L10 3 7 6ZM8 10L14 6 12 10Z'],
 shine:['M2 4L7 0 3 6ZM7 14L12 10 9 14Z','M5 1L6 4 9 5 6 6 5 9 4 6 1 5 4 4ZM11 12L13 10 14 12 12 14Z'],
 garden:['M0 12L6 6 5 11 7 8 3 15ZM8 5L10 0 11 6Z','M1 8L5 1 7 3ZM8 10L15 4 13 10 11 9 7 14Z'],
 figurine:['M1 9L9 5 6 8ZM8 14L14 8 15 11Z','M0 6L9 0 5 6ZM5 10L12 5 11 8Z'],
 landscape:['M0 7L8 3 6 6 13 5 2 9Z','M5 11L16 8 11 11 14 12 3 14Z']
}
function nib(kind,pitch){
 const [shadow,light]=inks[kind]||inks.alloy
 const body=fade(kind==='pane'?.14:.19,path('#17132a',shadow))+
  fade(kind==='pane'?.45:.31,path('#fff9df',light))
 return '<pattern id="hatch" patternUnits="userSpaceOnUse" width="'+pitch+'" height="'+pitch+'">'+
  scale(pitch/16,pitch/16,body)+'</pattern>'
}
const spark=(u,v,s,c)=>at(u,v,scale(s,s,path(c,'M-1 0L-.2 -.23 0 -1 .22 -.2 1 0 .2 .24 0 1 -.25 .25Z')))
function engraving(kind,m,step){
 const strip=path(m[1],'M0 .8L.38 .9 .8 .81 1 .45V1H0Z')+
  path(m[4],'M0 0H1L.8 .07 .13 .105 0 .55Z')
 if(kind==='pane')return fade(.53,path('#ffffff','M0 .63L.62 0H.77L0 .91ZM.35 .98L.97 .42V.63Z'))
 if(kind==='join')return strip+path(m[2],'M0 .61L.28 .46 .71 .41 .49 .49 .7 .52 .3 .54Z')+
  path(m[4],'M.05 .32L.44 .21 .93 .31 .54 .28Z M.19 .71L.67 .64 .61 .7Z')
 if(kind==='cloth')return strip+path(m[2],'M0 0L.27 .67 .59 .74 1 .1 .75 .83 .1 .87Z')+
  path(m[4],'M.06 .1L.18 .71 .1 .64Z M.49 .76L.82 .28 .68 .7Z')
 if(kind==='garden')return path(m[4],'M0 .77L.53 .11 .31 .6 .75 .29 .2 .96Z')
 if(kind==='landscape')return fade(.56,path(m[4],'M0 .57L.47 .41 .77 .54 1 .37 .63 .72Z'))
 if(kind==='shine')return strip+spark(.34,.39,.25,m[5])+spark(.67,.63,.12,m[4])
 if(kind==='stone')return strip+path(m[2],'M0 .48L.25 .15 .17 .43 .51 .37 .31 .5 .12 .84Z')+
  path(m[4],'M.52 .61L.82 .3 .71 .56Z')
 return strip+path(m[2],'M0 .69L1 .32V.63L.48 .86H.22Z')+
  path(m[4],'M.06 .26L.38 .14 .16 .34Z M.4 .72L.79 .32 .64 .6Z')+
  (step%2?spark(.77,.21,.077,m[5]):'')
}
function layer(kind,groups,seed,id,w,h){
 let art='',silhouette=''
 for(const [code,alpha,boxes] of groups){
  const dye=pigment(code),m=ramp(dye)
  let d='',lines=''
  for(let i=0;i<boxes.length;i+=4){
   const x=boxes[i],y=boxes[i+1],a=boxes[i+2],b=boxes[i+3]
   d+='M'+x+' '+y+'h'+a+'v'+b+'h-'+a+'Z'
   if(a>=3&&b>=3&&a*b>=Math.max(15,w*h/250)){
    lines+=at(x,y,scale(a,b,engraving(kind,m,seed+x+y)))
   }
  }
  silhouette+=d
  const plate='<g shape-rendering="crispEdges">'+path(dye,d)+'</g>'+lines
  art+=alpha===100?plate:fade(alpha/100,plate)
 }
 const mark=kind==='pane'?.35:.86
 const hatch=fade(mark,path('url(#hatch)',silhouette))
 const mask='<clipPath id="mask'+id+'">'+path('#fff',silhouette)+'</clipPath>'
 return mask+'<g id="pose'+id+'">'+art+hatch+'</g>'
}
module.exports={pigment,nib,layer,fade,use,spark}

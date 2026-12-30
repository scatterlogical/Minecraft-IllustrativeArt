// Aquaculture AQ2-1.21.1 registry types. Halibut uses vanilla tropical fish B.
const {rect,cube,bevel,ramp,sheet,at,path,scale,repeat}=require('../../Workshop/surface.cjs')
const regions=require('./regions.json')
const pairs={
 arapaima:'6a7650 d84932',atlantic_cod:'b89768 f0deb8',atlantic_halibut:'836b51 fbe7ca',
 atlantic_herring:'699cac e3fbff',bayad:'826751 b6afa1',blackfish:'414359 8b9eab',bluegill:'489aac f9aa42',
 boulti:'728882 74d4d0',brown_shrooma:'906546 f4e1c1',brown_trout:'ae7641 e8472b',capitaine:'a5babe e4b355',
 carp:'db9840 8d552e',catfish:'56516a 94cee3',gar:'64894c b1c5af',jellyfish:'ce7ccd 76f3ee',
 minnow:'98d1cf 547e41',muskellunge:'7c974e e8bc65',pacific_halibut:'768797 3a5276',perch:'deac54 698440',
 pink_salmon:'e67c76 8e969f',piranha:'849ca3 f43922',pollock:'99a8a3 598c5c',rainbow_trout:'84b1b3 ed7e9b',
 red_grouper:'d24a34 ffbc5a',red_shrooma:'cf483c fff6d9',smallmouth_bass:'83a05a 464036',synodontis:'886849 393042',
 tambaqui:'534e58 e99635',tuna:'2765a3 d9e4df',arrau_turtle:'687141 b9bd64',box_turtle:'81442b ffbd4d',
 starshell_turtle:'50447d 80dff0'
}
const eye=path('#1b1528','M0 .25L.23 0H.8L1 .35 .88 .9 .29 1 0 .7Z')+rect(.22,.12,.33,.3,'white')
const marks=path('#1f163958','M0 0H1V.16L.75 .23 .35 .14 0 .22Z')+
 path('#fffde580','M0 .76L.3 .82 1 .68V1H0Z')
const mirror=body=>at(1,0,scale(-1,1,body))
module.exports=(key,type)=>{
 const name=key.split('/').pop()
 const [m,a]=pairs[name].split(' ').map(c=>ramp('#'+c))
 const width=['turtle','jellyfish'].includes(type)?64:32
 const spots=/trout|halibut|shrooma|gar|synodontis/.test(name)
 const face=(part,i,w,h)=>{
  let tone=m,art=''
  if(type==='turtle'){
   if(part==='belly')tone=a
   if(part==='shell_top'||part==='body'){
    art=path(a[2],'M0 .1L.3 .3 .7 .3 1 .1V.18L.78 .37 .78 .61 1 .82V.9L.68 .7H.32L0 .9V.82L.22 .61 .22 .37 0 .18Z')+
     path(a[4],'M.25 .47L.5 .31 .73 .47 .5 .65Z')
    if(name==='starshell_turtle')art+=path(a[5],'M.5 .07L.58 .4 .98 .5 .58 .6 .5 .93 .42 .6 .02 .5 .42 .4Z')
   }
   if(part==='head'&&i===3)art=scale(.35,.5,eye)+at(.65,0,scale(.35,.5,eye))+rect(.18,.7,.64,.12,m[0])
  }else if(type==='jellyfish'){
   if(part==='heart')tone=a
   art=path('#ffebe6aa','M0 .2L.65 .03 .2 .44Z')+rect(0,.83,1,.1,a[4])
  }else if([2,4].includes(i)){
   art=marks+path(a[3],'M0 .45L.6 .36 1 .47V.62L.56 .54 0 .7Z')
   if(part.startsWith('body')){
    art+=repeat(5,j=>at(.04+j*.18,j%2?.32:.2,scale(.13,.24,
     spots?path(a[1],'M0 .3L.6 0 1 .5 .6 1 0 .8Z'):path(m[1],'M0 0L1 .1 .28 1Z'))))
   }
   if(part==='head'||part==='body_front'||(part==='body'&&['small','halibut'].includes(type))){
    art+=at(.07,.18,scale(.96/w*1.4,1.35/h,eye))
   }
   if(i===2)art=mirror(art)
  }else if(i===3&&/^(head_front|nose|body|head)$/.test(part)){
   art=rect(.12,.68,.76,.12,m[0])
  }
  const painted=bevel(tone,w,h)+scale(w,h,art)
  return type==='jellyfish'&&part!=='heart'?'<g opacity=".69">'+painted+'</g>':painted
 }
 const body=regions[type].map(entry=>{
  const [part,...values]=entry.split(' ')
  const [x,y,w,h,d]=values.map(Number)
  if(w*h*d)return cube(x,y,w,h,d,(i,u,v)=>face(part,i,u,v))
  const u=x+(h?0:d),v=y+(h?d:0),b=w||d,c=h||d
  const fin=part.startsWith('tentacles')?repeat(3,j=>at(0,j*.32,
   path(a[j+2],'M0 .05L.42 0 1 .21 .36 .13 0 .24Z'))):
   part.includes('whisker')?path(m[1],'M0 0L.75 .33 1 1 .55 .54 0 .2Z'):
   path(a[1],'M0 .4L.55 .1 1 0 .78 .5 1 1 .51 .84 0 .59Z')+
   path(a[3],'M0 .45L.87 .16 .64 .51 .85 .86 0 .55Z')+path(a[5],'M.12 .46L.74 .28 .34 .49Z')
  const strip=scale(b,c,mirror(fin)+at(1,0,fin))
  return at(u,v,strip)+(u+2*b>width?at(u-width,v,strip):'')+(u<0?at(u+width,v,strip):'')
 }).join('')
 return sheet(body,32,width)
}

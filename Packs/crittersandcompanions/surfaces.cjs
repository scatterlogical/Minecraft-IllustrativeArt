// regions.json records UV rectangles only, from the 1.21.1/main GeckoLib box definitions.
// A row is a material zone followed by u, v, width, height and depth on the native atlas.
const {at,scale,rect,path,ramp,sheet,cube,bevel,repeat}=require('../../Workshop/surface.cjs')
const regions=require('./regions.json')
const kit=require('../../Workshop/fittings.cjs')(require('../../Workshop/base.cjs'))
const {dyes}=require('../../Workshop/finishes.cjs')(kit)
const ink='#21182a',cream='#fff2cb'
const fur={
 ferret:'835742 e8c590',jumping_spider:'57495b 9b533c f0af50 5b8b92 6352a4 b1d692 ebe6cf 333648',
 ladybug:'ed473a',leaf_insect:'80b941 c98939 479e67',otter:'926141',red_panda:'dc592b',
 roly_poly:'67657c 6d8897 734948 809055 82618a c28946 539e99',sea_bunny:'eee8dc f7c0c4 f4cd64',
 shima_enaga:'fff1db',snail:'b48545 84472a 698043',stag_beetle:'44343d 944634 378379 8050a3 324b92 df9d45',
 stick_bug:'846340 90b648 b26e47',weevil:'5e807c',dragonfly:'41b9bf',dumbo_octopus:'e58967 ce74a2 a989d2 f2c490',
 koi_fish:'fff0ce f4d195 453744 d15129 f2a42e e5e8ea 424359',roly_poly_chest:'99532e'
}
const jewel={diamond:'45f6ed',gold:'ffc440',iron:'ccd7db',netherite:'665469'}
const leaf=path('#a4e9f8ca','M0 .5L.23 .05 .86 0 1 .32 .88 .81 .54 1 .14 .87Z')+
 path('#344367bb','M0 .45L.62 .35 .97 .18 .7 .42 .84 .82 .57 .45Z')+
 path('#ffffffcc','M.2 .31L.3 .1 .77 .08Z M.26 .69L.54 .5 .41 .78Z')
const glint=rect(.05,.05,.27,.26,'#fffdf4')
const eye=path('#120f20','M0 .2L.22 0 .8 .04 1 .42 .84 1 .12 .9Z')+glint
const pair=(x,y,w,h,art)=>at(x,y,scale(w,h,art))+at(1-x,y,scale(-w,h,art))
const coil=path('#39192fb8','M.1 .56L.17 .25 .46 .12 .83 .29 .85 .67 .54 .86 .3 .7 .31 .4 .6 .29 .73 .55 '+
 ' .55 .67 .46 .52 .58 .46 .45 .43 .4 .63 .57 .72 .75 .6 .72 .36 .45 .23 .26 .35 .23 .63 .38 .91Z')
const stripe=(color,count)=>repeat(count,i=>at(0,i/count,scale(1,1/count,
 path(color,'M0 .1L.56 .3 1 .08V.55L.6 .75 0 .56Z'))))
function plane(zone,a,kind,step){
 if(zone==='legs_walk'&&kind==='roly_poly'){
  return repeat(5,i=>{
   const shift=[-.19,-.06,.19,.06][step]*(i%2?-1:1)
   const foot=.5+shift
   return at(i/5,0,scale(.19,1,path(ink,'M.1 0H.88L'+(foot+.12)+' .94H'+(foot-.12)+'Z')))
  })
 }
 if(zone==='wing'&&kind==='dragonfly')return leaf
 if(zone==='leaf')return path(a[3],'M.5 0L.95 .31 .78 .75 .5 1 .14 .75 0 .3Z')+
  path(a[1],'M.5 0L.54 .46 .87 .3 .54 .57 .5 1 .41 .51 .12 .36 .43 .43Z')
 if(kind==='koi_fish')return path(a[3],'M0 .25L.7 0 1 .16 .75 .54 1 .97 .58 1 0 .7Z')+
  path(a[5],'M0 .42L.9 .15 .3 .41 .71 .93Z')
 if(zone.startsWith('legs'))return repeat(kind==='roly_poly'?5:2,i=>
  at(i/(kind==='roly_poly'?5:2),0,scale(kind==='roly_poly'?.18:.4,1,path(ink,'M0 0H1L.51 .85 0 1Z'))))
 if(zone.startsWith('leg')||zone.startsWith('arm')||zone==='antennae'){
  return path(a[1],'M0 0L.65 .1 1 1 .45 .88Z')+path(a[4],'M0 0L.39 .14 .88 .94Z')
 }
 return path(a[3],'M0 .1L.42 0 1 .25 .78 .9 .28 1 .13 .55Z')+path(a[5],'M.1 .2L.5 .1 .64 .32Z')
}
function spots(c){
 return path(c,'M.1 .32L.23 .22 .3 .28 .29 .43 .15 .48Z M.56 .54L.68 .46 .81 .59 .7 .73 .55 .71Z '+
  'M.44 .12L.53 .09 .63 .18 .51 .27Z')
}
module.exports=(key,layout,step=0)=>{
 const [size,...parts]=regions[layout]
 const kind=layout.replace('baby_','')
 const variant=Number(key.match(/_(\d+)$/)?.[1]||1)-1
 const palette=fur[kind].split(' ')
 const armor=key.includes('_armor_'),collar=key.includes('_tamed_overlay_')
 const tone=armor?jewel[key.split('_').pop()]:collar?dyes[key.split('_overlay_')[1]]:
  key.endsWith('_gary')?'de7295':palette[variant%palette.length]
 if(!tone)throw Error(key)
 const m=ramp('#'+tone)
 const base=kind==='snail'?ramp(key.endsWith('_gary')?'#63c6bc':'#beb96a'):m
 const patch=['#e74a25','#333140','#ecb930'][Math.floor(variant/7)]
 function draw(zone,index,w,h){
  const dark=/leg|arm|mandible/.test(zone)&&kind!=='dragonfly'
  const a=zone==='shell'?m:dark?ramp(base[1]):base
  let motif=''
  if(armor||zone==='case'||zone==='latch'||zone==='strap'){
   const metal=zone==='latch'?ramp('#ffca62'):m
   return bevel(metal,w,h)+scale(w,h,rect(0,.7,1,.14,metal[0])+rect(.15,.16,.15,.19,metal[5]))
  }
  if(zone==='shell')motif=coil
  if(zone==='eye')motif=at(.08,.04,scale(.84,.67,eye))
  if(zone==='muzzle'&&index===3)motif=rect(0,0,1,1,cream)+path(ink,'M.2 .1H.8L.5 .74Z')
  if(zone==='tail'&&kind==='red_panda')motif=stripe('#733438',4)
  if(zone==='carapace')motif=stripe(a[1],4)
  if(kind==='ladybug'&&zone==='wing')motif=spots(ink)
  if(kind==='jumping_spider'&&zone==='body_2')motif=stripe(a[4],2)+spots(a[1])
  if(kind==='sea_bunny'&&zone==='antennae')motif=rect(0,0,1,.6,ink)
  if(kind==='stag_beetle'&&zone==='body')motif=rect(.46,0,.08,1,a[0])+spots(a[2])
  if(kind==='koi_fish'){
   motif=variant%3===0?spots(patch):variant%3===1?stripe(patch,2):spots(ink)+stripe(patch,3)
   if(zone==='koi'&&index===3)motif=
    rect(.24,0,.52,.26,patch)+pair(.01,.22,.27,.39,eye)+rect(.3,.68,.4,.2,ink)
   if(zone==='koi'&&(index===2||index===4))motif+=at(index===2?.74:.05,.2,scale(.2,.32,eye))
  }
  const head=(layout==='baby_weevil'&&w===3&&zone==='body')||zone==='face'||
   zone==='carapace'||(kind==='stag_beetle'&&zone==='body')||
   (kind==='ladybug'&&layout.startsWith('baby')&&zone==='body')
  if(head&&index===3){
   if(/ferret|red_panda|otter/.test(kind)){
    motif=path(cream,'M0 .1L.46 .47 .51 .39 1 .1V.36L.72 .51 .85 .78 .5 1 .14 .78 .24 .51 0 .36Z')+
     pair(.01,.32,.36,.43,path(a[1],'M0 0L1 .25 .92 .67 0 1Z'))
   }
   const sleepy=path(ink,'M0 .48L.48 .77 1 .38 .92 .78 .48 .99 .05 .84Z')
   const wide=w<4
   const closed=key.endsWith('sleeping')||layout==='baby_roly_poly'&&step===1
   motif+=pair(wide?.02:.054,.27,wide?.37:.25,.48,closed?sleepy:eye)
   if(kind==='jumping_spider')motif+=pair(.29,.23,.21,.5,eye)
   if(kind==='shima_enaga')motif+=path('#603831','M.35 .55H.65L.5 .8Z')
   if(kind==='dumbo_octopus')motif+=pair(.04,.72,.26,.12,rect(0,0,1,1,'#ed6675'))
  }
  return bevel(a,w,h)+scale(w,h,motif)
 }
 const art=parts.map(row=>{
  const [zone,...values]=row.split(' ')
  const [u,v,w,h,d]=values.map(Number)
  if(collar!== (zone==='collar')||armor!==['armour','visor'].includes(zone))return ''
  if(collar){
   const side=(x,y,width,height)=>rect(x,y,width,height,m[3])+rect(x,y,width*.28,height,m[5])
   return at(u,v,side(1,d,1,h)+side(d+w+d-2,d,1,h)+side(d,1,w,1)+side(d+w,d-2,w,1))
  }
  if(!w||!h||!d){
   const x=u+(h?0:d),y=v+(h?d:0),a=w||d,b=h||d
   const stamp=scale(a,b,plane(zone,m,kind,step))
   return at(x,y,stamp+at(a,0,stamp))
  }
  return cube(u,v,w,h,d,(index,x,y)=>draw(zone,index,x,y))
 }).join('')
 return sheet(art,size,size)
}

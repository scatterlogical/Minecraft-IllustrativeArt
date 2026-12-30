// Alternate colourways on the model grid. The glow pass draws only the eyes.
const {ramp,rect,path,at,scale,repeat,cube,bevel,sheet}=require('../../Workshop/surface.cjs')
const inks={
 squid:'ae487b',glow_squid:'69f696',snow_golem:'b2d4fa',endermite:'589ec1',wither:'527496',
 wither_invulnerable:'ecd3a8',
 black:'413c54',blue:'485ce1',brown:'994e43',cyan:'0ba3a4',gray:'65647a',green:'679735',light_blue:'50bbfa',
 light_gray:'a4a3b8',lime:'8adb49',magenta:'df57b8',orange:'fa833e',pink:'f293b0',purple:'9c52c9',red:'e74150',
 white:'e5eaff',yellow:'ffca41',shulker:'b289dc',ghast:'7b8da4',ghast_shooting:'76839d',spider:'654670',
 cave_spider:'30726a',spider_eyes:'654670',enderman:'393258',enderman_eyes:'393258',slime:'72dbe0',
 skeleton:'bfccd2',wither_skeleton:'65517d',zombie:'52a7aa',husk:'de9d60',blaze:'46ccde'
}
const eyes=(c,y=3)=>repeat(2,i=>at(.6+4*i,y,rect(0,0,2.8,1.5,'#221833')+
 rect(.4,.2,2,1,c)+rect(.6,.2,.6,.5,'#ffffff')))
module.exports=()=>key=>{
 const name=key.split('/').pop(),id=name.replace(/^shulker_/,'')
 if(!inks[id])throw Error(key)
 const m=ramp('#'+inks[id]),gold=ramp('#ffb932'),ink=m[0]
 const box=(x,y,w,h,d,p=m,front='')=>cube(x,y,w,h,d,(i,a,b)=>bevel(p,a,b)+(i===3?front:''))
 const skull=box(0,0,8,8,8,m,eyes('#ffdd68')+path(ink,'M2 6L6 5.4 5 6.6H3Z'))
 if(name.startsWith('shulker')){
  const top=cube(0,0,16,12,16,(i,w,h)=>bevel(m,w,h)+scale(w,h,
   path(m[1],'M0 .81L.22 .89 .46 .72 .75 .88 1 .79V1H0Z')+
   path(m[4],'M.08 .65L.31 .17 .72 .13 .39 .26Z')+
   path(m[5],'M.25 .38L.3 .29 .33 .37 .42 .4 .33 .43 .3 .52 .27 .43 .18 .4Z')))
  return sheet(top+box(0,28,16,8,16)+box(0,52,6,6,6,gold,scale(.75,.75,eyes('#361948'))))
 }
 if(name.startsWith('ghast')){
  const angry=name.endsWith('shooting')
  const face=scale(2,2,eyes(angry?'#ff5441':'#bcffff',2)+
   path(ink,angry?'M2 5L4 4 6 5V8H2Z':'M2 6Q4 4 6 6L4 5.7Z')+
   path('#90f8ff','M1 3H2L1.5 6Z M6 3H7L6.4 5Z'))
  return sheet(box(0,0,16,16,16,m,face)+box(0,0,2,14,2),32)
 }
 if(name.startsWith('enderman')){
  if(name==='enderman_eyes')return sheet(at(8,8,eyes('#65ffe8',4)),32)
  return sheet(box(0,0,8,8,8)+box(32,16,8,12,4)+box(56,0,2,30,2),32)
 }
 if(name.includes('spider')){
  const glare=eyes('#fbcd41',3)+repeat(4,i=>rect(.5+i*2,1.4,1,1,'#ff8745'))
  if(name==='spider_eyes')return sheet(at(40,12,glare),32)
  return sheet(box(32,4,8,8,8,m,glare)+box(0,0,6,6,6)+box(0,12,10,8,12)+box(18,0,16,2,2),32)
 }
 if(name==='endermite')return sheet(box(0,0,4,3,2,m,scale(.5,.45,eyes('#ff8fea')))+
  box(0,5,6,4,5)+box(0,14,3,3,1)+box(0,18,1,2,1,gold),32)
 if(name.endsWith('squid')){
  const face=at(0,5,scale(1.5,1.5,eyes('#fcfdce')))+
   repeat(3,i=>at(1+i*3,2+i%2, path(m[5],'M0 1L1 0 2 1 1 2Z')))
  return sheet(box(0,0,12,16,12,m,face)+box(48,0,2,18,2),32)
 }
 if(name==='snow_golem'){
  const button=path(ink,'M4 1L5 0 6 1 5 2Z')
  return sheet(box(0,0,8,8,8,m,eyes('#3f2641')+path('#ff813a','M3 4L7 5 3 6Z'))+box(32,0,12,2,2,gold)+
   box(0,16,10,10,10,m,repeat(3,i=>at(0,1+i*3,button)))+box(0,36,12,12,12))
 }
 if(name==='wither'||name==='wither_invulnerable'){
  return sheet(skull+box(32,0,6,6,6,m,scale(.75,.75,eyes('#ffdd68')))+box(0,16,20,3,3)+
   box(0,22,3,10,3)+box(12,22,3,6,3)+box(24,22,11,2,2,gold))
 }
 if(name==='blaze')return sheet(skull+box(0,16,2,8,2),32)
 if(name==='slime'){
  const shell='<g opacity=".38">'+box(0,0,8,8,8)+'</g>'
  return sheet(shell+box(0,16,6,6,6)+box(32,0,2,2,2,gold)+box(32,4,2,2,2,gold)+box(32,8,1,1,1,gold),32)
 }
 if(name.includes('skeleton'))return sheet(skull+box(16,16,8,12,4)+box(0,16,2,12,2)+box(40,16,2,12,2),32)
 const coat=ramp(name==='husk'?'#55497a':'#ad4159'),trouser=ramp('#343751')
 return sheet(skull+box(16,16,8,12,4,coat)+box(0,16,4,12,4,trouser)+box(16,48,4,12,4,trouser)+
  box(40,16,4,12,4)+box(32,48,4,12,4))
}

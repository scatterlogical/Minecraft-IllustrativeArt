// Playback sequences can revisit physical frames. Theurgy uses the same fork and dial as its idle rods.
module.exports=f=>{
 const {s,d,b,t,h,q,a,v,l,e,j,u,m}=f.c
 const {plate,gem,place,rot,round,ring,repeat,rune,small,path,at,spark}=f
 const eyes={abyss:u,cursed:m,monstrous:j,flame:a,storm:e,mech:b,void:v}
 return (key,[count,animation])=>{
  const has=id=>key.includes(id),type=key.split('/').pop().split('_')[0]
  const steel=f.ramp('d8d29b')
  function frame(i){
   const angle=360*i/count,radians=angle*Math.PI/180,x=Math.sin(radians),y=Math.cos(radians)
   const flash=spark(q,80+x*16,33+y*10,.24+.11*y)
   if(has('divination_rod')){
    const metal=has('rare')?v:has('precious')?b:has('abundant')?h:s
    const tier=has('amethyst')?v:has('_t1')?h:has('_t2')?s:has('_t3')?b:has('_t4')?t:metal
    return rot(28,plate(h,55,38,18,89)+f.line(tier,'M25 27L64 62 98 27',11))+
     place(48,5,74,f.medallion(has('sulfur')?a:tier,rot(-70+i*20,f.arrowAt(q))))
   }
   if(has('_eye')){
    const c=eyes[type]
    return ring(d,64,64,1.89)+rot(angle,repeat(6,k=>rot(60*k,gem(c,64,17,.65))))+
     path(c,4,'M10 64Q64 -4 118 64Q64 132 10 64Z',5)+round(c,64,64,.67)+
     at(64+8*x,64,path(d,1,'M0 -28L10 -4 0 28 -10 -4Z')+gem(q,-4,-9,.4))+flash
   }
   if(has('maledictus'))return round(d,64,64,1.12)+rot(angle,f.spin(3,plate(v,59,15,10,29)))+
    ring(s,64,64,.6)+gem(m,64,64,.8)+flash
   if(has('strange_key'))return rot(43,plate(b,57,30,14,94)+plate(b,39,104,23,15)+
    plate(b,40,84,24,11)+ring(v,64,33,1.04)+gem(q,64,33,.57+.22*y))+flash
   if(has('essence'))return rot(angle,f.spin(3,gem(e,64,28,1.3)))+small(rune(q,'bolt'),65)+flash
   if(has('ashes'))return f.dust(d)+repeat(5,k=>gem(a,26+k*18,76-(k*19+i*7)%56,.26))+flash
   if(has('ember'))return f.fire(a)+gem(b,64,71+7*x,1.1)+flash
   if(has('grinding_ball'))return round(has('copper')?f.ramp('ca8651'):steel,64,64,1.1)+flash
   if(has('end_steel'))return f.tool(steel,key.split('_').pop())+
    spark(q,58+9*i,59-7*i,.18+.17*(1-y))
   if(has('goop'))return f.drop(v)+round(t,75+x*9,86+4*y,.28)+flash
   if(has('capacitor'))return plate(d,25,24,78,92,9)+plate(b,34,32,60,74,7)+
    repeat(2,k=>plate(s,38+38*k,9,14,18))+small(rune([v,e,l,j][i],'bolt'),60)+flash
   if(has('diode'))return rot(45,plate(s,59,-3,10,134)+plate(d,43,28,42,72)+
    plate(i?l:j,46,38,36,14)+gem(i?q:a,64,75,.8))
   if(has('filter'))return plate(s,12,12,104,104,9)+plate(d,19,19,90,90)+
    repeat(9,k=>plate(k===4&&i?l:b,24+28*(k%3),24+28*Math.floor(k/3),24,24,4))+
    (has('_item_')?place(52,48,72,f.box(t)):'')+flash
   throw Error(key)
  }
  const body=repeat(count,i=>at(0,128*i,f.clip('pulse'+i,'M0 0H128V128H0Z',frame(i))))
  return {body,h:count*128,mcmeta:{animation}}
 }
}

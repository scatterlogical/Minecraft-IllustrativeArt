// Native GUI coordinates. The menu supplies labels, frequency items, player items and button events.
module.exports=(kit,art)=>{
  const {plate,pin,brass,steel,soot,volt,teal,copper,linen,grey,box,fit,disc,turn,at,stroke,times,fixed,amber}=
    require('./create-kit.cjs')(kit)
  const {cross,scope,arrow,compass,coral,sky,page,signal}=art
  const tile=(m,x,y,w,h)=>fit(x,y,w,h,plate(m))
  const frame=(x,y,w,h,m=brass)=>plate(steel,x,y,w,h,3)+plate(soot,x+3,y+3,w-6,h-6,2)+
    tile(m,x+4,y+3,w-8,12)+pin(x+9,y+9,.41)+pin(x+w-9,y+9,.41)
  const slot=(x,y,m=steel)=>tile(m,x-1,y-1,18,18)+box(soot,1,x,y,16,16)+box(soot,2,x+1,y+1,15,15)
  const grid=(x,y)=>times(36,i=>slot(x+i%9*18,y+(i<27?(i/9|0)*18:58),i<27?steel:brass))
  const ok=(x,y,w)=>tile(volt,x,y,w,w)+fit(x,y,w,w,stroke('M26 60L56 91 101 32',linen[5],16))
  const horizontal=(x,y,w)=>box(soot,0,x,y,w,2)+box(brass,3,x,y,w,1)
  const sheet=body=>fixed(body,256,256)
  function machinery(id){
    if(id==='thruster_gui'){
      const overlay=tile(amber,128,23,38,9)+times(3,i=>tile([copper,coral,sky][i],13,51+7*i,15,5))+
        times(14,i=>tile(coral,16,78+4*i,9,4))
      const meters=tile(steel,53,71,52,70)+tile(soot,57,74,44,64)+
        times(2,i=>box(coral,1,62+23*i,77,11,58)+times(14,j=>box(coral,2,63+23*i,78+4*j,9,3)))+
        times(7,j=>box(steel,4,76,80+8*j,6,2))
      const readings=tile(soot,114,68,66,75)+tile(copper,119,77,56,12)+tile(steel,124,71,46,25)+
        box(soot,1,125,72,44,23)+times(2,i=>tile(brass,124,104+15*i,46,11)+box(soot,2,126,106+15*i,42,7))
      const tank=tile(copper,215,53,19,57)+box(soot,0,217,55,15,53)+
        times(3,i=>stroke('M221 '+(70+16*i)+'l3 -7',linen[4],1.4))
      return sheet(overlay+frame(43,51,169,96)+meters+readings+
        times(3,j=>slot(188,81+18*j,brass))+tank+slot(216,119,copper)+
        plate(steel,41,147,174,98,3)+grid(48,164))
    }
    if(id==='claw_gui')return sheet(frame(40,91,176,155)+slot(100,118,coral)+slot(118,118,sky)+
      grid(47,164)+horizontal(48,147,160))
    return sheet(frame(40,26,176,220,id.includes('gearshift')?steel:copper)+horizontal(48,146,160)+
      grid(48,164)+times(2,i=>at(i*85,0,tile(soot,51,45,69,82)+box(i?teal:copper,3,57,78,55,2)+
        slot(65,84,coral)+slot(65,103,sky)+slot(89,84,coral)+slot(89,103,sky))))
  }
  function schedule(second){
    if(second)return sheet(frame(4,0,249,89)+tile(steel,55,47,32,18)+slot(1,92,soot)+
      frame(0,111,200,127,copper)+times(2,i=>fit(89*i,239,13,13,turn(-45,arrow)))+
      fit(14,239,24,16,cross)+fit(39,239,24,16,turn(180,arrow))+fit(64,239,24,16,arrow))
    const action=[turn(-90,arrow),turn(90,arrow),turn(45,cross),page(steel)]
    return sheet(frame(4,0,243,226,copper)+tile(soot,12,22,227,175)+horizontal(15,201,220)+
      times(3,i=>box(steel,i+1,5+i,233,1,1))+box(soot,2,5,235,3,1)+box(brass,4,5,237,3,1)+
      times(4,i=>fit(51+i%2*14,230+(i>>1)*13,12,12,action[i]))+fit(79,239,16,16,cross)+
      tile(copper,96,239,19,16)+fit(97,239,16,16,cross)+box(copper,3,116,239,33,16)+
      tile(steel,125,239,18,16)+fit(150,245,10,10,cross)+fit(161,247,4,8,turn(180,arrow))+
      fit(166,247,4,8,arrow)+fit(171,239,13,16,arrow)+fit(185,239,21,16,arrow)+
      times(5,i=>fit([1,12,23,34,209][i],239,11,16,[scope(),arrow,signal,turn(90,arrow),cross][i])))
  }
  function advanced(){
    const palettes=[teal,copper,sky,brass,coral,volt,steel,amber,soot]
    const frames=[[3,3],[70,3],[3,38],[70,38],[3,73],[3,108],[3,143],[3,178],[3,213]]
    return sheet(times(9,i=>{
      const [x,y]=frames[i]
      return tile(soot,x,y,64,32)+tile(palettes[i],x,y,64,9)+box(soot,2,x+2,y+9,60,21)
    })+tile(soot,179,3,58,6)+tile(brass,231,12,6,58)+tile(steel,245,12,2,44)+
      times(9,i=>box(palettes[i],4,250,12+3*i,2,2))+fit(248,2,6,6,turn(45,plate(brass,19,19,90,90)))+
      times(3,i=>tile([volt,coral,brass][i],146,16+i*19,64,17))+tile(copper,79,82,169,14)+
      tile(soot,79,105,142,15)+frame(74,123,176,100)+grid(82,141)+tile(steel,74,226,28,28)+
      slot(80,232)+tile(soot,188,246,52,5)+times(3,i=>tile(palettes[i],241+i*3,246,2,5))+
      box(brass,4,250,247,1,3))
  }
  function sprites(){
    const lock=closed=>tile(brass,18,52,91,70)+stroke(closed?'M33 57V30L65 14 94 30V56':'M33 56V22L67 10 99 26',
      steel[4],14)+disc(soot,64,82,11)
    return sheet(times(4,i=>tile(i>1?brass:steel,8+i%2*18,2+(i>>1)*7,17,6))+
      tile(coral,8,30,17,6)+tile(copper,56,18,39,10)+tile(soot,112,91,65,11)+
      tile(brass,114,17,9,9)+tile(volt,28,58,9,56)+tile(soot,13,127,52,5)+
      box(coral,4,66,127,2,5)+box(teal,4,69,127,2,5)+box(brass,4,72,128,1,3)+
      fit(156,50,11,11,lock(false))+fit(171,51,9,10,lock(true))+
      fit(185,56,9,5,arrow)+fit(200,54,11,5,arrow+turn(180,arrow)))
  }
  function spriteMap(){
    return fixed(tile(copper,69,5,224,21)+tile(soot,77,33,208,20)+tile(steel,77,61,208,16)+
      tile(brass,37,141,256,3)+tile(brass,9,125,20,16)+box(steel,2,9,90,62,14)+
      horizontal(9,90,62)+tile(steel,11,172,10,23)+tile(steel,56,172,10,23)+
      tile(soot,28,172,20,23)+fit(80,177,14,14,cross)+fit(101,177,14,14,page(steel))+
      fit(122,177,14,14,scope())+frame(236,219,57,105)+frame(8,217,176,108)+grid(16,235),298,328)
  }
  function vector(){
    const letters={
      A:'M0 4V1L1 0H2L3 1V4M0 2H3',U:'M0 0V3L1 4H2L3 3V0',T:'M0 0H3M1.5 0V4',
      O:'M0 1L1 0H2L3 1V3L2 4H1L0 3Z',C:'M3 0H1L0 1V3L1 4H3',M:'M0 4V0L1.5 2 3 0V4',
      P:'M0 4V0H3V2H0',E:'M3 0H0V4H3M0 2H2',R:'M0 4V0H3V2H0L3 4',D:'M0 4V0H2L3 1V3L2 4Z',
      S:'M3 0H0V2H3V4H0',N:'M0 4V0L3 4V0',X:'M0 0L3 4M0 4L3 0',Y:'M0 0L1.5 2 3 0M1.5 2V4',Z:'M0 0H3L0 4H3'
    }
    const label=(word,x,y,w)=>at(x+w/2-word.length*2.3+.65,y+.5,
      times(word.length,j=>at(j*4.6,0,stroke(letters[word[j]],linen[5],.81))))
    const frequencies=(x,y)=>slot(x,y,coral)+slot(x+30,y,sky)
    return sheet(frame(43,8,170,150)+plate(steel,41,159,173,93,3)+grid(48,170)+
      times(2,i=>at(90*i,0,tile(soot,47,29,70,14)+fit(47,29,12,14,turn(180,arrow))+
        fit(105,29,12,14,arrow)))+fit(77,68,66,66,compass)+frequencies(90,54)+frequencies(90,134)+
      times(2,i=>slot(61+84*i,79,coral)+slot(61+84*i,109,sky))+
      tile(soot,194,50,15,10)+tile(volt,16,65,15,10)+tile(brass,220,46,17,10)+tile(soot,144,135,56,13)+
      label('AUTO',18,21,25)+label('COMPUTER',5,30,38)+label('REDSTONE',5,39,38)+
      times(6,i=>label(['X','Y','Z','XZ','XY','ZY'][i],224,128+i*8,i<3?22:28))+
      tile(coral,0,128,32,4)+tile(coral,0,140,32,4)+tile(sky,0,144,4,32)+tile(sky,28,144,4,32)+
      box(volt,4,0,176,3,3))
  }
  return id=>{
    if(id==='vector_bearing')return vector()
    if(/^(aileron_|bi_directional_|claw_gui|thruster_gui)/.test(id))return machinery(id)
    if(id==='shipping_schedule'||id==='shipping_schedule_2'||id==='ship_dock')return schedule(id!=='shipping_schedule')
    if(id==='ship_port_gui')return sheet(frame(33,37,190,186)+tile(soot,41,55,174,14)+
      times(3,i=>tile(soot,55,79+i*38,146,30))+ok(0,240,16)+tile(steel,16,240,16,16))
    if(id==='advanced_contraption_controller')return advanced()
    if(id==='sprites')return sprites()
    if(id==='sprite_map')return spriteMap()
    if(id==='linker_gui')return sheet(frame(32,36,192,184)+tile(soot,60,68,128,13)+
      tile(soot,44,87,135,91)+fit(16,240,13,13,turn(-45,arrow))+fit(0,240,13,13,turn(-45,arrow))+
      ok(238,238,18)+horizontal(85,242,91)+times(3,i=>tile([steel,brass,teal][i],231,102+i*18,21,18)))
    if(id==='assign_machine_recipes')return fixed(frame(0,0,190,177)+tile(soot,27,31,132,12)+
      tile(soot,12,50,156,102)+fit(176,180,14,12,ok(0,0,128)),190,192)
  }
}

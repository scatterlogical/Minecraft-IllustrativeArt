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
  // Retain one physical pixel per source pixel even at 64x. Handles include single-pixel repeat regions.
  const atlas=(body,w=256,h=256)=>({body,w,h,scale:2})
  const checkbox=(x,y,enabled)=>tile(enabled?brass:steel,x,y,13,13)+
    fit(x,y,13,13,stroke('M22 67L54 96 106 29',enabled?soot[0]:soot[3],13))
  const reset=(m,reverse)=>fit(0,0,16,16,stroke(reverse?
    'M93 31L97 57 73 54M96 53A35 35 0 1 0 94 86':'M35 31L31 57 55 54M32 53A35 35 0 1 1 34 86',m[5],13))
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
    const gear=id.includes('gearshift'),controls=gear||id.endsWith('backup')
    return atlas(frame(40,26,176,220,steel)+horizontal(48,146,160)+grid(48,164)+times(2,i=>{
      const metal=i?teal:copper
      const header=gear?tile(steel,63,48,13,13)+tile(steel,94,48,13,13):
        tile(soot,59,52,52,5)+horizontal(59,53,52)
      const pair=times(2,j=>at(64+24*j,0,slot(1,84,coral)+slot(1,103,sky)+
        (controls?at(1,66,reset(steel,j))+tile(steel,0,123,18,18)+at(1,124,reset(metal,!j)):'')))
      return at(i*85,0,tile(metal,43,42,85,104)+tile(soot,58,controls?65:79,54,controls?78:47)+header+pair)
    }))
  }
  function schedule(second){
    if(second)return atlas(frame(3,0,250,89)+tile(soot,54,24,148,48)+tile(steel,55,25,145,17)+
      slot(56,48)+tile(soot,79,47,121,18)+horizontal(79,64,121)+slot(1,92,soot)+
      frame(0,111,192,127,copper)+tile(soot,22,154,148,46)+horizontal(34,168,124)+
      tile(steel,1,209,190,28)+tile(soot,16,214,12,16)+tile(soot,33,214,56,18)+ok(167,214,18)+
      fit(191,214,9,18,arrow)+checkbox(0,239,true)+checkbox(89,239,false)+
      times(3,i=>fit(14+i*25,239,24,14,[signal,turn(180,arrow),arrow][i])))
    const action=[turn(-90,arrow),turn(90,arrow),turn(45,cross),page(steel)]
    return atlas(frame(13,0,226,220,steel)+tile(soot,15,15,222,175)+tile(steel,14,191,224,28)+
      slot(22,197)+ok(214,196,18)+fit(237,196,10,18,arrow)+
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
    const handle=(i,m)=>tile(m,8+i%2*18,2+(i>>1)*7,17,6)+
      times(3,k=>box(m,i%2?0:5,12+i%2*18+4*k,3+(i>>1)*7,1,4))
    const power=(x,y,w,h)=>times(14,i=>tile(coral,x,y+i*4,w,h/14))
    const adjust=times(4,i=>at(138+i%2*10,17+(i>>1)*10,tile(brass,0,0,9,9)+
      fit(0,0,9,9,[stroke('M20 64H108',soot[0],14),cross,turn(180,arrow),arrow][i])))
    return atlas(times(10,i=>handle(i,[steel,brass,soot,coral,sky][i>>1]))+adjust+
      tile(soot,18,40,13,8)+tile(soot,175,8,45,25)+tile(copper,167,19,8,12)+
      fit(235,17,13,13,scope())+tile(steel,52,30,46,11)+tile(copper,111,30,15,11)+
      tile(copper,110,44,14,11)+tile(copper,113,58,14,11)+tile(steel,139,48,15,15)+
      power(13,58,9,56)+times(3,i=>tile(steel,56,56+20*i,23,19)+
        fit(59,58+20*i,17,15,[signal,scope(),page(steel)][i]))+
      tile(soot,112,76,65,11)+tile(brass,116,105,28,10)+tile(steel,87,123,66,24)+
      slot(92,127,coral)+slot(111,127,sky)+tile(soot,131,126,18,18)+at(132,127,reset(steel,false))+
      tile(copper,56,18,39,10)+tile(soot,112,91,65,11)+
      tile(brass,114,17,9,9)+tile(volt,28,58,9,56)+tile(soot,13,127,52,5)+
      box(coral,4,66,127,2,5)+box(teal,4,69,127,2,5)+box(brass,4,72,127,2,5)+box(volt,4,75,128,1,3)+
      fit(156,50,11,11,lock(false))+fit(171,51,9,10,lock(true))+
      fit(185,56,9,5,arrow)+fit(200,54,11,5,arrow+turn(180,arrow)))
  }
  function spriteMap(){
    return atlas(tile(copper,69,5,224,21)+tile(soot,77,33,208,20)+tile(steel,77,61,208,16)+
      tile(soot,8,81,256,8)+tile(brass,8,105,256,6)+tile(copper,8,112,161,11)+
      times(8,i=>tile(brass,73+i%3*5,90+Math.floor(i/3)*5,4,4))+tile(soot,84,95,10,8)+
      tile(brass,37,141,256,3)+tile(brass,8,125,22,20)+box(steel,2,9,90,62,14)+
      horizontal(9,90,62)+tile(steel,11,171,10,32)+tile(steel,56,171,10,32)+
      tile(soot,28,172,20,31)+fit(80,177,14,14,cross)+fit(101,177,14,14,page(steel))+
      fit(122,177,14,14,scope())+frame(236,219,57,105)+frame(8,217,176,108)+grid(16,235),298,328)
  }
  function vector(){
    const letters={
      A:'M0 4V1L1 0H2L3 1V4M0 2H3',U:'M0 0V3L1 4H2L3 3V0',T:'M0 0H3M1.5 0V4',
      O:'M0 1L1 0H2L3 1V3L2 4H1L0 3Z',C:'M3 0H1L0 1V3L1 4H3',M:'M0 4V0L1.5 2 3 0V4',
      P:'M0 4V0H3V2H0',E:'M3 0H0V4H3M0 2H2',R:'M0 4V0H3V2H0L3 4',D:'M0 4V0H2L3 1V3L2 4Z',
      B:'M0 0H2L3 1 2 2 3 3 2 4H0ZM0 2H2',I:'M0 0H3M1.5 0V4M0 4H3',L:'M0 0V4H3',
      W:'M0 0V4L1.5 2.5 3 4V0',
      S:'M3 0H0V2H3V4H0',N:'M0 4V0L3 4V0',X:'M0 0L3 4M0 4L3 0',Y:'M0 0L1.5 2 3 0M1.5 2V4',Z:'M0 0H3L0 4H3'
    }
    const label=(word,x,y,w)=>at(x+w/2-word.length*2.3+.65,y+.5,
      times(word.length,j=>at(j*4.6,0,stroke(letters[word[j]],linen[5],.81))))
    const frequencies=(x,y)=>slot(x,y,coral)+slot(x+30,y,sky)
    return atlas(frame(43,8,170,150)+plate(steel,41,159,173,93,3)+grid(48,170)+
      times(2,i=>at(90*i,0,tile(soot,47,29,70,14)+fit(47,29,12,14,turn(180,arrow))+
        fit(105,29,12,14,arrow)))+fit(77,68,66,66,compass)+frequencies(90,54)+frequencies(90,134)+
      times(2,i=>slot(61+84*i,79,coral)+slot(61+84*i,109,sky))+
      tile(soot,194,50,15,10)+tile(volt,16,65,15,10)+tile(brass,220,46,17,10)+
      times(14,i=>tile(coral,144+4*i,135,4,13))+
      label('MODE',49,54,26)+label('STABILIZE',149,53,43)+
      label('N',108,61,9)+label('S',108,139,9)+label('W',63,99,12)+label('E',147,99,12)+
      label('STABILIZE',3,12,40)+label('AUTO',18,21,25)+label('COMPUTER',5,30,38)+label('REDSTONE',5,39,38)+
      times(6,i=>label(['X','Y','Z','XZ','XY','ZY'][i]+'AXIS',224,128+i*8,i<3?22:28))+
      fit(0,49,15,15,turn(180,arrow))+fit(16,49,15,15,arrow)+tile(soot,16,64,15,1)+
      tile(soot,0,80,17,10)+tile(soot,0,96,17,19)+tile(soot,1,118,15,6)+
      times(14,i=>tile(coral,222,58+4*i,13,4))+
      tile(coral,0,128,32,4)+tile(coral,0,140,32,4)+tile(sky,0,144,4,32)+tile(sky,28,144,4,32)+
      box(volt,4,0,176,3,3))
  }
  return id=>{
    if(id==='vector_bearing')return vector()
    if(/^(aileron_|bi_directional_|claw_gui|thruster_gui)/.test(id))return machinery(id)
    if(id==='shipping_schedule'||id==='shipping_schedule_2'||id==='ship_dock')return schedule(id!=='shipping_schedule')
    if(id==='ship_port_gui')return atlas(frame(33,37,190,186)+tile(soot,41,55,174,14)+
      times(3,i=>tile(soot,55,79+i*38,146,30))+tile(steel,33,195,190,28)+ok(199,200,18)+
      slot(1,209,soot)+checkbox(0,240,true)+checkbox(16,240,false)+tile(soot,32,240,9,9))
    if(id==='advanced_contraption_controller')return advanced()
    if(id==='sprites')return sprites()
    if(id==='sprite_map')return spriteMap()
    if(id==='linker_gui'){
      const rename=(x,m)=>tile(m,x,240,13,13)+fit(x,240,13,13,stroke('M28 96L94 30M28 76V96H48',soot[0],15))
      const tab=(i,x,m)=>tile(m,x,[102,120,139][i],21,i===1?19:18)+
        fit(x+2,103+18*i,17,16,[signal,scope(),page(steel)][i])
      return atlas(frame(32,36,192,184)+tile(soot,60,68,128,13)+
        tile(soot,44,87,141,91)+rename(16,steel)+rename(0,brass)+ok(238,238,18)+
        horizontal(85,242,91)+tile(steel,78,229,2,22)+tile(steel,177,241,2,15)+
        times(3,i=>tab(i,199,steel)+tab(i,231,brass)))
    }
    if(id==='assign_machine_recipes')return fixed(frame(0,0,190,177)+tile(soot,27,31,132,12)+
      tile(soot,12,50,156,102)+fit(176,180,14,12,ok(0,0,128)),190,192)
  }
}

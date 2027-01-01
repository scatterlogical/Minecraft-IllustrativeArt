'use strict';
module.exports=function devices(use,kind,part,name,t) {
  const {polygon,rectangle,turn,move,shade,bevel,spiral}=use('core');
  const {disk,bolt,tube,strap,corners}=use('hardware');
  const {repeat,radial,scale,pane,sheen,plate,eye,star,frame,inset,cross,power,rainbow}=use('decor/instruments');
  const {path}=use('surface');
  const black='272734',steel='777983',dark='444552',iron='95969c',copper='995a36',gold='db9d3f';
  const darkTeal='293643',teal='286b6d',lime='89dc66',green='429870',cyan='53d6d2',red='cd352f';
  const purple='822891',rose='d853ba',cream='ebd5a1',yellow='ffe483';
  const wood=(color,boards=4)=>use('timber')({color,boards,depth:21});
  const fire=(x,y,c)=>move(x,y,polygon([[0,0],[-8,-21],[7,-15],[16,-42],[20,-29],[33,-37],[38,-12],[32,0]],c)+
    polygon([[7,-2],[17,-24],[23,-12],[27,-17],[25,-2]],'ffdd60'));
  const masonry=()=>use('rock')({color:'7a7373',openPlanes:false,rounded:.24,count:15,gap:.04});
  const voidStone=()=>use('rock')({color:'302636',openPlanes:false,count:13,gap:.08})+
    radial(4,polygon([[1,75],[38,48],[48,13],[69,0],[53,27],[49,54],[29,59]],'205659'));
  if(kind==='machine_block'||kind==='machine_base'||kind==='enchanter') {
    const tint=kind==='machine_base'?'858594':'93919a';
    if(name==='bottom')return plate(dark)+repeat(4,i=>strap(9,8+i*28,110,27,'615e64',24));
    const book=polygon([[16,0],[112,0],[98,38],[64,53],[30,37]],'7a2531')+
      polygon([[26,0],[102,0],[91,30],[63,45],[37,30]],'b83740')+bolt(64,34,5,gold);
    if(name.startsWith('face'))return book+pane(24,50,80,54,black,6)+
      (name==='face_on'?eye(shade('80ad42',12*t),64,77,24)+turn(18*t,move(0,13,star('ddf6a4',15))):'');
    if(name==='top')return kind==='enchanter'?cross('a22f42',64,37)+disk(64,64,41,'722335',9,-34):plate(tint);
    return pane(0,0,128,128,dark)+pane(5,5,118,70,tint)+pane(5,75,118,48,'67646b')+
      strap(8,77,112,19,steel,23)+(kind==='enchanter'?book:'');
  }
  if(kind==='furnace')return pane(32,16,64,22,black,4,-27)+pane(32,58,64,62,dark)+
    pane(40,67,48,46,'261d24',4,-30)+(name==='on'?fire(48,112,'f06421'):'');
  if(kind==='crusher')return pane(24,24,80,88,steel)+pane(31,31,66,74,black,4,-32)+
    repeat(2,i=>move(32+32*i,34,tube(0,0,32,67,name==='on'?'829ed2':'536486',37)+
      repeat(4,j=>bevel(2,3+j*15+(i?3-t:t)*3,28,6,1,1,'445876'))));
  if(kind==='creative_mill'||kind==='creative_energy_source'||kind==='creative_harvest') {
    if(kind==='creative_harvest')return use('magic')({spell:'sculk',color:'2d0f42',glow:'bb3fd1'});
    const c='852897';
    if(kind==='creative_energy_source')return plate(c)+power('ebb6f7');
    if(name==='side')return plate(c)+inset('612770')+radial(4,turn(45,strap(56,16,16,52,c,25)))+bolt(64,64,11,c);
    return plate(c)+inset('d4cbd2',84)+path('M84 39L75 31H46L35 42V85L46 96H76L86 86V74H75L70 83H54L48 77V49'+
      'L54 43H72L77 51H86Z',red);
  }
  if(kind==='rainbow_generator')return rainbow(t)+frame(black,9)+scale(1.16,power(black))+power('f1ede0');
  if(kind==='mill') {
    if(name.startsWith('fan'))return scale(name.endsWith('small')?.72:1,turn(t*11.25,
      radial(4,polygon([[60,61],[42,37],[38,14],[49,4],[59,9],[58,33],[69,53]],black)+
        polygon([[49,9],[54,12],[53,32],[60,49],[45,33],[43,17]],steel))+
      disk(64,64,15,dark,8)+bolt(64,64,9,iron)));
    if(part==='manual')return name==='side'?pane(0,80,128,48,steel)+strap(7,85,114,25,iron,26):
      plate(steel)+disk(64,64,43,dark,8,-35)+disk(64,64,34,iron,8)+eye(dark);
    if(part==='panel') {
      if(name==='side')return pane(0,96,128,32,black)+strap(0,97,128,7,'c0c1cd',26);
      const color=name==='solar'?'325ab6':'9f357e';
      return plate('dcdfeb')+repeat(16,i=>pane(8+i%4*28,8+Math.floor(i/4)*28,28,28,color,3))+sheen();
    }
    const base=plate(dark)+inset('343441',101)+corners(steel,5,13);
    if(name==='base')return base;
    if(part==='dragon_egg')return base+(name==='top'?disk(64,64,36,'844d94',9)+disk(64,64,29,black,8,-25):
      tube(54,12,20,104,'a1a4c8',27));
    if(name==='wind')return base+spiral(65,66,43,44,1.7,5,'8d6e34')+spiral(62,62,43,44,1.7,5,yellow);
    if(name==='fire')return base+scale(1.55,fire(48,83,'df5d27'));
    if(name==='lava')return base+path('M23 35L50 48L61 74L71 65L78 41L103 38L86 55L81 78L64 89'+
      'L63 103L55 89L51 65Z M33 73L46 84L30 91Z M90 81L98 76L97 95Z','f17253')+
      path('M35 43L45 49L50 66L40 54Z M69 73L81 50L75 71L62 80Z','ffba71');
    if(name==='water')return base+repeat(2,i=>move(0,35*i,polygon([[23,44],[39,30],[61,39],[84,29],[106,34],
      [94,49],[75,45],[57,54],[41,45]],'7fc8df')));
    throw Error(part);
  }
  if(kind==='ender_quarry_upgrade') {
    if(name==='arm')return radial(4,strap(16,0,96,8,teal,32));
    const level=name.endsWith('one')?1:name.endsWith('two')?2:name.endsWith('three')?3:0;
    const c=['bc9143','cdced3',cyan,yellow][level];
    const panel=pane(8,8,112,112,darkTeal)+pane(20,20,88,88,'242833',6,-33);
    const grade=repeat(level,i=>bolt(53+i*11,99,4,c));
    if(name.startsWith('fortune'))return panel+grade+path('M43 33H88V45H56V57H80V68H56V87H43Z',c);
    if(name.startsWith('speed'))return panel+grade+disk(64,61,24,c,8)+move(0,-2,scale(.46,power('fff9df')));
    if(name==='silk_touch')return panel+path('M83 31H49L38 44V60L75 70V79H42V89H79L89 79V63L51 51V43H83Z',c);
    if(name==='world_hole')return panel+pane(37,37,54,54,iron)+pane(44,44,40,40,black,4,-32);
    if(name==='base')return panel;
    throw Error(name);
  }
  if(kind==='ender_quarry'||kind==='ender_thermic_pump'||kind==='qed'||kind==='ender_core') {
    const glow=name.endsWith('_on')?lime:name.endsWith('finished')?steel:green;
    const base=voidStone();
    if(kind==='ender_core')return base+corners(gold,13,16)+eye(glow);
    if(name==='bottom')return base;
    if(kind==='qed')return base+(name.startsWith('side')?pane(8,0,112,24,glow):
      frame(glow,10))+repeat(3,i=>tube(20+39*i,23,12,91,glow,21))+
      repeat(2,i=>strap(21,36+i*49,85,10,glow,21));
    if(name.startsWith('top')&&kind==='ender_thermic_pump')return base+
      repeat(2,i=>move(16+i*74,0,tube(0,0,23,128,i?'c07436':'418575',30)+
        repeat(5,j=>move(0,j*32-32+(i?31-t:t),strap(0,0,23,9,i?'fcb553':'63cce5',21)))));
    if(name.startsWith('top'))return base+pane(26,26,76,76,glow)+pane(37,37,54,54,darkTeal,4,-23);
    return base+strap(22,27,84,19,glow,28)+tube(47,38,34,90,glow,29)+tube(53,41,21,87,steel,30);
  }
  if(kind==='ender_porcupine')return radial(4,pane(32,0,9,25,teal,2)+pane(82,0,9,25,teal,2))+
    pane(16,16,96,96,green)+pane(23,23,82,82,'438980')+eye(cyan);
  if(kind==='quantum_quarry')return plate(teal)+inset(darkTeal,103)+sheen('3a8289',.12);
  if(kind==='quantum_quarry_actuator') {
    const arm=name==='top'?pane(28,21,72,16,cyan,3)+pane(56,35,16,23,teal,3):
      name==='bottom'?pane(37,9,54,52,teal)+pane(45,18,37,37,cyan):tube(51,9,26,52,cyan,38);
    return plate(teal)+inset(darkTeal,110)+radial(4,arm)+eye(green,64,64,16);
  }
  if(kind==='resonator') {
    if(name==='bottom')return plate(black)+repeat(4,i=>strap(8,9+28*i,112,24,dark,25));
    const circuit=radial(4,pane(25,11,78,11,red,2)+pane(35,19,11,22,red,2)+
      pane(82,19,11,22,red,2)+bolt(64,16,5,'ff7b49'));
    return (name==='side'?pane(0,8,128,120,black):plate(black))+circuit+
      (name==='side'?tube(54,41,20,87,red,42):'');
  }
  if(kind==='resturbed_mob_spawner')return frame(darkTeal,9)+
    radial(4,strap(0,31,128,7,'536c79',27)+pane(25,23,19,21,black,3)+
      polygon([[32,34],[37,31],[67,61],[63,66]],'39566a'))+
      disk(64,64,17,darkTeal,8)+eye('5d4675',64,64,11);
  if(kind==='transfer_node') {
    const c={energy:'d4be59',fluid:'528ce4',item:'de5c51'}[name];
    const alt={energy:'d06cda',fluid:cyan,item:lime}[name];
    if(name==='back')return plate(dark)+inset(steel)+inset(black,46);
    return plate(dark)+inset(black)+radial(4,eye(part==='retrieval'?alt:c,35,35,9))+
      turn(part==='retrieval'?180:0,path('M53 74H42L64 42L86 74H74V85H53Z',part==='retrieval'?alt:c));
  }
  if(kind==='mechanical') {
    if(name==='back')return masonry();
    if(name==='side')return masonry()+strap(0,10,128,32,steel,21)+strap(0,84,128,44,dark,27);
    if(name==='miner')return plate(iron)+cross('36313c',43,14)+disk(64,64,29,black,8);
    if(name==='scanner')return plate(iron)+eye('c03935',64,64,42);
    if(name==='user')return plate(iron)+disk(64,64,37,black,8,-32)+eye('a6a0a0',64,64,29);
    throw Error(name);
  }
  if(kind==='wireless_fe_battery')return plate(steel)+(name==='side'?
    repeat(5,i=>tube(10+22*i,26,20,76,'9d2a2c',36)):repeat(9,i=>pane(20+(i%3)*30,20+Math.floor(i/3)*30,
      28,28,'822224',4)));
  if(kind==='terraformer') {
    const base=plate('647981');
    const bars=(n,c)=>repeat(n,i=>pane(24+i*60/(n-1),23,19,82,c,3));
    const slots=(c,n=2)=>repeat(n,i=>pane(21,24+i*47,86,33,c,5));
    const face={
      top:()=>sheen(),base:()=>strap(7,73,114,47,'4f5c68',23),
      controller:()=>pane(16,16,96,62,'5f9dbd')+pane(16,84,96,28,'344453')+sheen(),
      cooler:()=>bars(2,'7c9ddd')+repeat(4,i=>pane(49,24+21*i,26,15,'a7baca',3)),
      heater:()=>pane(20,18,27,92,'f08a24')+repeat(4,i=>pane(53,22+21*i,54,18,black,3)),
      humidifier:()=>slots('317acc'),
      dehumidifier:()=>repeat(4,i=>pane(21+56*(i%2),18+49*Math.floor(i/2),30,38,'fee6a0')),
      dehostilifier:()=>cross('acd4ca',43,12)+corners(cream,6,23),
      magic_infuser:()=>bars(3,'ac31a6')+pane(52,10,23,108,rose),
      magic_absorption:()=>slots(rose,1)+pane(23,77,82,25,'452a54')+repeat(2,i=>eye(rose,38+i*51,89,8))
    };
    if(!face[name])throw Error(name);
    return base+face[name]();
  }
  if(kind==='power_overload')return pane(8,8,112,112,dark)+power(yellow);
  if(kind==='filing_cabinet') {
    const c=name.startsWith('advanced')?'b68b44':'858389';
    const drawers=repeat(2,i=>move(0,i*54,pane(15,14,98,48,c)+pane(42,23,44,17,black,3,-27)+
      strap(47,24,34,9,cream,20)));
    return plate(c)+(name.endsWith('front')?drawers:name.endsWith('back')?inset(shade(c,-13),84):sheen());
  }
  if(kind==='indexer')return plate(dark)+inset(name==='front'?'d1d2d8':steel)+
    (name==='front'?sheen():inset(black,50)+eye(steel,64,64,15));
  if(kind==='redstone_clock')return plate(iron)+disk(64,64,52,'5a2629',12)+disk(64,64,42,'c1b9b0',12,-29)+
    radial(12,pane(62,26,4,8,dark,1))+
    (name==='on'?turn(t*18,pane(61,25,6,42,red,1)+bolt(64,17,6,'f45231')):'')+eye('7f2121',64,64,15);
  if(kind==='sound_muffler'||kind==='rain_muffler')return plate('d3d3c9')+disk(64,64,50,black,12)+
    disk(64,64,44,'e3e4df',12,-20)+(kind==='sound_muffler'?
      disk(49,79,12,black,7)+path('M56 82V33L84 47V58L65 49V82Z',black):
      path('M30 60L35 43L61 32L84 38L98 60L71 57L67 91H54L57 57Z',black))+turn(-42,pane(60,10,8,108,dark,2));
  if(kind==='trading_post')return name==='top'?plate(green)+cross('245e3b',48,8):
    wood('b28b4d')+polygon([[0,0],[128,0],[64,61]],'256936')+bolt(64,47,8,gold);
  if(kind==='conveyor_belt')return name==='side'?plate(steel)+disk(64,64,45,black,9)+disk(64,64,32,iron,9):
    rectangle(0,0,128,128,black)+
    repeat(4,i=>strap(0,i*32,128,32,copper,28))+tube(8,0,16,128,steel,36)+tube(104,0,16,128,steel,36);
  return null;
};

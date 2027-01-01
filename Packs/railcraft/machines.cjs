'use strict';
module.exports=function machines(use,key,t) {
  const {rectangle,polygon,shade,move,turn,group}=use('core');
  const {fill,path,compose,ripples}=use('surface');
  const {disk,bolt,corners,tube,strap}=use('hardware');
  const {repeat,pane,plate,sheen,band,eye,radial}=use('decor/instruments');
  const iron='878991',steel='5f5e68',black='292637',red='c32f32',gold='dba446',white='d2cbbb';
  const machine=(color=iron)=>plate(color,7)+corners(shade(color,-16),6,14);
  const port=(color=iron)=>pane(15,15,98,98,color)+pane(24,24,80,80,shade(color,-12),8,-31)+
    pane(32,32,64,64,black,4,-18);
  const brick=(color,rows=4)=>use('masonry')({color,rows,columns:2,mortar:shade(color,-36),edge:4});
  const timber=(color,options={})=>use('timber')({color,boards:4,depth:22,...options});
  const fire=path('M31 93L25 65L37 72L48 37L71 65L76 33L98 62L94 90Z','e65317')+
    path('M44 93L42 71L50 79L56 62L69 79L84 63L83 92Z','ffb532')+
    polygon([[56,92],[65,80],[72,92]],'fff3b2');
  if(key.includes('_detector_')) {
    const type=key.split('_')[0],side=key.endsWith('side');
    const log=(c,depth=22)=>side?turn(90,timber(c,{bark:true,depth})):timber(c,{endgrain:true,depth});
    const base={
      advanced:()=>machine(),any:()=>use('rock')({color:'908988'}),age:()=>log('634023'),animal:()=>log('93603a'),
      item:()=>log('c97349',10),empty:()=>brick(iron,2),locomotive:()=>brick('494249'),
      mob:()=>brick('746f6b',2)+path('M3 62L20 46L33 53L46 25L41 57L24 66L16 91L14 67Z','648142'),
      player:()=>brick('c6c4c3',2),routing:()=>use('relief')({color:'d7d0c3'}),
      sheep:()=>use('textile')({color:'e5e1d7'}),tank:()=>brick('a15a49'),train:()=>brick('532732'),
      villager:()=>log('895337',10)
    };
    if(!base[type])throw Error(type);
    return base[type]()+(side?'':disk(64,64,27,'c8c6c5',8)+eye(key.endsWith('powered')?'ef2f22':black,64,64,21));
  }
  if(key.includes('battery')) {
    const burned=key.endsWith('_burned'),c=key.includes('zinc_silver')?'dbd4c5':key.includes('zinc_carbon')?
      '9c5d36':key.includes('nickel_iron')?'626365':'a0a4b6';
    const body=machine(c),wire=burned?'493031':'bb2526';
    if(key.endsWith('bottom'))return body;
    const lugs=move(0,-14,bolt(64,64,12,gold));
    const scorch=burned?path('M14 0L27 29L18 61L39 46L59 88L78 58L90 70L95 15L119 0Z','362831',.73):'';
    if(!key.includes('side'))return body+scorch+
      turn(90,tube(32,0,16,128,wire,32)+tube(80,0,16,128,black,21))+
      tube(32,0,16,128,black,21)+tube(80,0,16,128,wire,32)+bolt(40,88,11,gold)+bolt(88,40,11,gold);
    // Side A follows the north/south X axis. Side B follows Z. The model mirrors the opposite faces.
    const reverse=key.includes('side_b'),left=reverse?wire:black,right=reverse?black:wire;
    const leads=tube(32,0,16,18,left,21)+tube(80,0,16,18,right,32)+
      polygon([[32,18],[48,18],[49,34],[69,56],[56,69],[34,42]],left)+
      polygon([[80,18],[96,18],[92,41],[69,58],[56,48],[78,29]],right);
    return body+scorch+leads+lugs+
      pane(30,89,68,23,key.includes('nickel_iron')?'8e2a23':'3856bc',4,-30);
  }
  if(key.includes('rolling_machine')) {
    const manual=key.startsWith('manual');
    const base=manual?timber('84572f'):machine();
    if(key.endsWith('top'))return base+pane(14,14,100,100,black)+
      repeat(9,i=>pane(21+i%3*30,21+Math.floor(i/3)*30,25,25,manual?'bd7547':iron,4));
    return base+(key.endsWith('side')?pane(42,38,44,50,black)+disk(64,64,15,manual?'533722':steel,8):'');
  }
  if(key.includes('_loader_')||key.includes('_unloader_')||key.includes('dispenser')||
    key==='fluid_manipulator_side_inventory') {
    const fluid=key.startsWith('fluid'),advanced=key.startsWith('advanced'),dispenser=key.includes('dispenser');
    const arrow=polygon([[17,85],[64,38],[112,84],[88,84],[64,65],[39,86]],'eae5df');
    const face=advanced?machine():use('rock')({color:'84828a',count:13,openPlanes:false,gap:.04,depth:18});
    const unload=key.includes('unloader');
    if(advanced&&key.endsWith('top'))return face;
    if(key.endsWith('front')||(unload?key.endsWith('top'):key.endsWith('bottom'))) {
      if(fluid)return face+disk(64,64,44,steel,10)+disk(64,64,37,iron,10)+disk(64,64,25,black,10,-18)+
        radial(4,bolt(64,33,4,steel));
      return face+port();
    }
    if(key.includes('side')) {
      if(fluid) {
        const window=face+pane(44,21,40,86,'bcbec5')+pane(52,28,24,72,'393942',4,-21);
        return key.endsWith('inventory')?window:compose({body:window,mask:'M56 32H72V96H56Z',reverse:true});
      }
      return face+(dispenser?repeat(key.startsWith('train')?2:1,i=>move(i*43,0,
        pane(key.startsWith('train')?21:40,41,44,62,'9ca2a6'))):unload?turn(180,arrow):arrow);
    }
    return key==='item_unloader_bottom'?use('rock')({color:'6e6d75',count:18,openPlanes:false}):face;
  }
  if(key.startsWith('crusher')) {
    if(key==='crusher_side')return machine('74747c')+pane(18,18,92,92,iron,5,-22);
    if(key==='crusher_side_exporter')return machine('74747c')+pane(19,43,90,63,steel)+pane(28,59,72,37,black);
    const lip=side=>turn(side,band(iron,16)+move(0,16,band(steel,14))+move(0,30,band('44424d',10))+
      repeat(2,i=>bolt(47+34*i,8,5,steel)));
    if(key==='crusher_top')return fill(black)+radial(4,lip(0));
    const edge=key.endsWith('east')?lip(90):key.endsWith('west')?lip(-90):'';
    const art=fill('1e1d25')+lip(key.includes('north')?0:180)+edge;
    return {body:group('scale(1.5)',art),w:192,h:192};
  }
  if(key.startsWith('steam_oven')||key.startsWith('steam_turbine')) {
    const oven=key.startsWith('steam_oven'),color=oven?'9ba6a7':'6c7075';
    const base=oven?plate(color):fill(steel)+repeat(6,i=>tube(i*128/6,0,128/6+1,128,color,20));
    if(key.endsWith('side'))return base+(oven?repeat(3,i=>pane(18,16+i*14,16,8,steel,2)+
      pane(94,16+i*14,16,8,steel,2)):'');
    if(key.endsWith('_top'))return base;
    if(key.endsWith('front'))return base+port(color)+pane(23,24,82,80,color)+strap(27,45,18,38,steel,18);
    if(key.endsWith('inventory')||key.endsWith('window')) {
      // The placed gauge receives its live needle from SteamTurbineRenderer, pivot (8,8).
      const dial=disk(64,55,51,black,10)+disk(64,55,46,white,10,-17)+repeat(9,i=>
        group('rotate('+(i*13-52)+' 64 64)',strap(62,15,4,9,steel,17)));
      return base+dial+eye(red,29,109,14)+eye(red,99,109,14)+
        (key.endsWith('inventory')?turn(-36,pane(60,31,8,36,'761718',2)):'')+bolt(64,64,6,steel);
    }
    const left=key.endsWith('left'),top=key.includes('top');
    const x=left?128:0,y=top?128:0;
    if(oven)return fill(color)+move(0,top?7:108,band(steel,13))+
      tube(left?7:108,0,13,128,steel,21)+(top?'':pane(left?90:17,8,21,34,steel,3));
    return base+disk(x,y,111,steel,16,30,8)+disk(x,y,87,black,16,-32,9)+disk(x,y,75,iron,16)+
      disk(x,y,58,steel,16,-28,9)+bolt(left?37:91,top?37:91,11,black);
  }
  if(key.startsWith('steam_still'))return compose({opacity:191/255,
    body:ripples(shade('c0bfc3',t*.65),22,4,1,t*.21)});
  if(key.includes('steam_boiler')) {
    const metal=key.startsWith('high')?'797a84':'b1b2b6';
    return machine(metal)+(key.endsWith('end')?pane(18,18,92,92,metal,6,-18):
      repeat(4,i=>move(0,25+i*25,band(metal,7))));
  }
  if(key.includes('bricks')||key.includes('firebox')) {
    const coke=key.startsWith('coke'),fluid=key.startsWith('fluid');
    const solid=key.startsWith('solid');
    const base=fluid?machine('64646a'):brick(coke?'af8050':solid?'545457':'49424a');
    if(key.endsWith('end')||key.endsWith('bricks'))return base;
    const flame=key.endsWith('_lit')?fire:'';
    if(solid)return base+path('M12 107V61L23 41L42 30H86L105 41L116 61V107Z','35323a')+
      path('M20 99V64L31 46L47 38H81L97 46L108 64V99Z','1d1a24')+
      group('translate(9 17) scale(.86)',flame);
    return base+pane(12,24,104,82,steel)+pane(20,31,88,68,black,6,-33)+flame+
      (fluid?repeat(3,i=>tube(35+i*25,25,9,80,steel,36)):'');
  }
  if(key.startsWith('water_tank'))return key.endsWith('side')?
    turn(90,timber('936236'))+strap(0,42,128,43,'864d40',32)+bolt(18,62,7,steel)+bolt(110,62,7,steel):
    timber('936236');
  if(key.startsWith('feed_station'))return timber('97673a')+(key.endsWith('side')?pane(12,28,104,72,black)+
    repeat(8,i=>move(17+i*12,94,polygon([[0,0],[-3,-25],[6,-19],[10,-35],[12,0]],shade('ccac38',i%3*19)))):'');
  if(key.startsWith('logbook')) {
    if(key.endsWith('paper'))return fill('f1e4ca')+repeat(2,i=>move(48*i,0,repeat(6,j=>
      rectangle(24,21+j*13,j%3?29:21,4,'9b8b80'))));
    if(key.endsWith('cover'))return plate('8e4b29')+pane(19,19,90,90,'79412f')+corners(gold,6,26);
    if(key.endsWith('bottom'))return timber('875124');
    if(key.endsWith('side'))return timber('875124')+strap(0,0,128,22,'872521',25)+bolt(64,19,7,gold);
    return plate('92282b')+disk(64,64,53,'6e2121',10,-22)+corners(gold,14,16);
  }
  if(key.includes('signal')) {
    if(key.endsWith('side_inventory'))return pane(16,8,96,120,iron)+pane(28,18,72,95,steel)+
      pane(35,25,58,81,iron,5,-17)+pane(72,73,12,27,steel,3)+eye(red,56,45,10);
    if(key==='signal')return fill(black)+sheen('8a8b95',.08);
    if(key.endsWith('cap'))return fill(steel)+pane(40,40,48,48,iron)+strap(40,0,48,8,iron,26);
    if(key.endsWith('connector'))return fill(iron)+tube(56,0,16,128,iron,29)+
      repeat(2,i=>strap(0,32+40*i,128,16,iron,26));
  }
  if(key.startsWith('buffer_stop'))return plate(({black,red,white})[key.split('_').at(-1)]);
  if(key.startsWith('switch_track_actuator')) {
    if(key.endsWith('cap'))return pane(40,0,48,128,black)+pane(24,24,80,80,black,6)+bolt(64,64,8,steel);
    if(key.endsWith('lever'))return tube(48,40,32,88,steel,28);
    if(key.includes('flag'))return fill(key.endsWith('red')?red:white)+sheen();
    const base=pane(32,88,64,40,black)+pane(56,64,16,24,steel,3)+pane(56,32,16,8,iron,1);
    return base+(key.endsWith('long')?pane(0,104,128,24,black):'')+
      (key.includes('router')?eye(t?red:'9ed05a',52,115,6)+eye(t?'9ed05a':red,76,115,6):'');
  }
  if(key.startsWith('force_track_emitter')) {
    const front=key.includes('facing'),off=key.includes('unpowered');
    const radius=front?26:18;
    if(key.endsWith('colored'))return radial(4,tube(56,0,16,64,off?'727272':'a1a1a1',34)+
      (off?'':pane(56,t*15,16,10,'f4f4f4',2)))+eye(off?'767676':'dedede',64,64,radius);
    return fill(black)+radial(4,pane(0,0,55,55,off?'a2a4a7':'d8d6d2')+
      pane(9,9,38,38,'d8d6d2',5,-24))+disk(64,64,radius+8,black,8);
  }
  throw Error('Missing design '+key);
};

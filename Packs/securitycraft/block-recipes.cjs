'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
function paint(name,k,i,n){
  const {panel,r,pen,fill,repeat,bauble,port,shade,iron,ink,spin,disk,compose,stone}=k;
  const red='ea3438',green='5be265',steel='d0ccca',black='32323c',olive='506333',glass='345567';
  const on=/_on($|_)|_active($|_)|_activated$|_powered$|_viewing$/.test(name),lamp=on?green:red;
  const plate=(c=steel)=>fill(shade(c,-37))+panel(0,0,16,16,c,.69)+k.screws(shade(c,-54),1.3,.48);
  const led=(x,y,c=lamp,s=1)=>bauble(x,y,s,c,true);
  const glassPane=(x,y,w,h)=>panel(x,y,w,h,black)+r(x+.5,y+.5,w-1,h-1,glass)+k.gleam(x+.6,y+.6,w-1,h-1);
  const pad=(x,y,s)=>k.move(x,y,k.scale(s,s,panel(0,0,10,14,steel,.6)+glassPane(1,1,8,3)+repeat(12,j=>
    panel(1+j%3*2.8,5+Math.floor(j/3)*2.26,2.24,1.72,j===11?lamp:black,.24))));
  if(name.includes('glass')){
    const c=name.includes('stained')?k.use('workshop-dyes')[name.slice(11).split('_stained')[0]]:
      name.includes('tinted')?'32253a':'b2e4ee';
    if(name.endsWith('pane_top'))return compose({body:fill(c)+panel(7,0,2,16,c,.3),opacity:.72});
    const a=name.includes('tinted')?.60:name.includes('stained')?.42:1;
    return r(0,0,16,16,c,a)+k.rim(shade(c,22),1)+k.gleam(2,2,7,7,.23)+
      repeat(4,j=>spin(90*j,8,8,panel(0,0,2.2,2.2,shade(c,-27))+disk(1,1,.55,c,6)));
  }
  if(name.includes('particle')){
    const c=name.startsWith('protecto')?(on?'598bed':'c34198'):name.startsWith('trophy')?olive:
      name.startsWith('alarm')?red:iron;
    return fill(c)+k.gleam(0,0,14,16);
  }
  if(name.startsWith('alarm')){
    const c=on?'ff4546':'9b2537';
    return fill(c)+(name.includes('top')?port(8,8,4,black,c):panel(4,8,8,8,c)+k.gleam(5,8,4,7)+
      panel(4,14,8,2,black));
  }
  if(name==='laser'||name==='ani_laser')return compose({opacity:name==='laser'?.76:.39,
    body:fill(shade('e2ebfa',Math.sin(i/n*k.tau)*20))+r(0,7,16,2,'ffffff')});
  if(name==='laser_block')return stone('726e71')+port(8,8,5,'564e5b',ink)+k.screws('932125');

  if(name.startsWith('block_change'))return stone('797479')+panel(3,3,10,10,iron)+
    port(8,8,3.5,black,name.endsWith('top')?(i?green:red):lamp);
  if(name.startsWith('block_pocket_wall'))return compose({opacity:.376,body:plate(iron)+
    (name.endsWith('side')?k.rim(steel):disk(8,8,6,name.endsWith('top')?steel:iron,8))});
  if(name==='block_pocket_manager_front')return plate()+glassPane(1,6,14,9)+pen('M3 10H5L7 12H13','cfeafd',1);
  if(name.startsWith('bouncing'))return fill(black)+panel(3,3,10,10,steel)+port(8,8,3,iron,on?red:green);
  if(name.endsWith('projector'))return fill(steel)+repeat(2,j=>panel(3.5+j*3.5,0,3.5,3.5,steel))+
    panel(0,3.5,14,1.25,iron)+port(1.75,4.1,.58,black,'78ddfb')+
    panel(0,5,6,2,name.startsWith('ceiling')?iron:steel)+led(.45,4.2,red,.29);
  if(name==='claymore')return fill(olive)+panel(0,0,8,4,olive)+panel(0,4,8,4,'687b38')+
    panel(0,8,6,4,olive)+led(4,1.8,green,.37)+pen('M1 7L4 5L7 7','afad6a',.38);
  if(name.includes('fence')||name.endsWith('bars'))return fill(iron)+repeat(4,j=>
    panel(j*4,0,2,16,steel)+panel(0,j*4,16,1.7,steel))+(name.startsWith('electrified')?
    pen('M0 4H16M0 12H16','f6cd5c',.5):'');
  if(name==='floor_trap')return compose({opacity:.785,body:stone('827c7d')+k.rim(iron)});
  if(name==='ims')return fill(olive)+panel(0,0,16,3,'798440')+repeat(3,j=>panel(j*5,4,4,5,olive))+
    panel(0,11,14,3,'788137')+k.grate(1,11,11,2,2,olive);
  if(name.startsWith('inventory_scanner')){
    const horizontal=name.includes('horizontal'),bottom=name.endsWith('bottom');
    const side=/left|right|top|bottom/.test(name);
    if(name.endsWith('top'))return stone('888286')+spin(horizontal?90:0,8,8,panel(0,9,16,6,iron)+led(8,13,red));
    return stone('888286')+spin((horizontal?90:0)+(name.endsWith('left')?180:0),8,8,
      side?panel(0,0,16,5,iron)+panel(0,11,16,5,iron)+(bottom?'':led(8,2.5,red,.9)):
        panel(0,3,4,10,black)+panel(12,3,4,10,black)+r(3,7.65,10,.7,red)+led(3,8,red)+led(13,8,red));
  }
  if(name.startsWith('keycard_lock'))return fill(steel)+panel(1.5,1.5,4,5,steel)+panel(1.75,2,3.5,.8,ink)+
    panel(2.2,4,2.6,1.45,lamp)+led(4.45,3.44,lamp,.34);
  if(name.startsWith('key_panel')||name.startsWith('keycard_reader'))return plate()+glassPane(2,2,8,3)+
    led(13,4)+panel(2,7,12,2,ink)+(name.startsWith('key_panel')?repeat(3,j=>panel(2+4*j,10,3,3,black)):'');
  if(name.startsWith('keypad_barrel')){
    const open=name.endsWith('open');
    if(name.includes('side'))return k.barrel('afa39b',iron)+panel(6,6,4,4,black)+led(8,8,open?green:red);
    if(name.endsWith('bottom'))return k.wood('b2aca5')+k.rim(iron);
    return plate()+ (open?ringHole():name.includes('frog')?repeat(2,j=>port(4+j*8,5,2,iron,ink))+
      panel(2,9,12,4,black):pad(3,1,1))+k.screws(open?green:red);
  }
  function ringHole(){return k.ring(8,8,7.3,iron);}
  if(name.endsWith('window'))return plate(name.includes('smoker')?'907666':name.includes('blast')?iron:steel)+
    repeat(name==='keypad_furnace_window'?2:1,j=>glassPane(2,2+j*7,12,name==='keypad_furnace_window'?6:12));
  if(name.startsWith('keypad_furnace'))return plate()+ (name.includes('top')?pad(3,0,1):
    k.grate(2,3,12,10,name.endsWith('side')?4:2,iron));
  if(name.includes('door')){
    const top=name.endsWith('upper'),scan=name.startsWith('scanner');
    return plate()+repeat(3,j=>panel(1,1+j*5,14,4.2,steel))+
      (top?glassPane(2,2,12,5)+(scan?port(8,11,3,black,red):glassPane(2,9,12,4)):
        name.startsWith('keypad')?pad(8,1,.68):scan?glassPane(2,3,12,9):panel(2,3,12,2,iron));
  }
  if(name.startsWith('keypad'))return plate()+pad(2,1,1)+led(13,5);
  if(name.startsWith('mine'))return fill(iron)+panel(5,5,6,6,'946043')+panel(5,13,6,3,'775434')+
    pen(name.endsWith('cut')?'M5 9H7M9 7L11 5':'M5 9H8L11 5',steel,1);
  if(name.startsWith('motion_activated'))return fill(black)+repeat(2,j=>panel(3*j,0,3,3.5,on?'ecfaff':'889196'))+
    bauble(1.55,1.65,1.31,on?'fff9cb':'8c9b9e',on)+panel(0,3.5,4,2,'564e5b');
  if(name.startsWith('panic'))return fill(ink)+panel(0,0,10,6,black)+panel(1,1,8,4,on?red:'8b2029')+
    k.gleam(2,1,5,3,on?.7:.2)+panel(0,10,6,4,black);
  if(name.startsWith('portable'))return plate(black)+(name.endsWith('sides')?k.grate(1,4,14,8,4,iron):
    port(8,8,4,ink,green));
  if(name.startsWith('protecto'))return fill('2b183c')+repeat(2,j=>panel(1.5+j*5.5,7.75,4,4,'473754')+
    pen('M'+(2+j*5.5)+' 11l1 -2l1 1l1 -2',on?'589cef':'ec4085',.5));
  if(name.startsWith('rail')){
    const turn=name.endsWith('turned');
    return fill('936f43')+repeat(4,j=>panel(0,j*4,16,2,'88623a'))+
      pen(turn?'M3 16L5 9L9 5L16 3M13 16L16 13':'M3 0V16M13 0V16',iron,2);
  }
  if(name.startsWith('retinal'))return stone('777074')+glassPane(2,1,12,5)+
    (name.endsWith('frame')?k.rim(iron):port(8,10,4,black,'ba715c'));
  if(name.startsWith('rift'))return plate()+ (name.includes('front')?panel(1,4,9,8,iron)+led(13,8):
    name.includes('pillar')?spin(name.endsWith('top')?90:0,8,8,panel(5,0,6,16,'295069')):k.rim(iron));
  if(name.endsWith('interface_dish'))return fill('202544')+repeat(4,j=>panel(j*4,0,3,8,'46516d'));
  if(name.startsWith('secure_redstone'))return stone('969094')+spin(name.includes('top')?90:0,8,8,
    panel(6,0,4,16,on?red:'7c131d')+panel(0,12,16,4,on?red:'7c131d'));
  if(name.startsWith('secure_trading')){
    const open=name.endsWith('open'),c=on?red:'731624';
    return fill(steel)+panel(5.33,0,5.34,5.33,steel)+panel(10.67,0,5.33,5.33,iron)+
      repeat(3,j=>panel(j*5.33,5.33,5.33,2,steel)+panel(.7+j*5.33,5.66,4,1.34,open?ink:c))+
      repeat(2,j=>led(6.33+j*3.32,3.45,c,.39))+panel(7.75,3,.5,2,black);
  }
  if(name.startsWith('security_camera'))return fill(black)+panel(4,0,6,4,'564e5b')+port(14,2,1,ink,on?red:glass)+
    panel(1,7,4,1,iron)+led(.5,.5,on?red:green,.45);
  if(name==='sonic_security_system')return fill(iron)+panel(0,0,7,6,steel)+panel(7.5,0,8,4,black)+
    repeat(3,j=>panel(0,7+j*2,16,1.6,black))+k.ring(9,5,3,steel);
  if(name==='trophy_system')return fill(olive)+repeat(4,j=>panel(j*1.5,1.5,1.5,1.5,'75afa1')+
    disk(.75+j*1.5,2.25,.49,'b7faca',6))+
    panel(0,6.25,4,1,black)+panel(6.5,3,4,1,'2e4832')+panel(7.25,5.25,3,1,'2e4832');
  if(name.startsWith('username_logger'))return stone('736e70')+(name.endsWith('side')?port(8,8,5,iron,ink):
    glassPane(1,2,14,12)+repeat(3,j=>r(3,4+j*3,4+(j+i)%3*2,1,'d8f3fd')));
  throw Error(name);
}

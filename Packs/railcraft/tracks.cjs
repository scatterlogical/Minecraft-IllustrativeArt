'use strict';
module.exports=function tracks(use,key) {
  const base=key.match(/^(high_speed_electric|high_speed|electric|iron|strap_iron|abandoned|reinforced)_(.*)$/);
  if(key==='rail_outfitted')return use('decor/permanent-way')(use,'iron','outfitted');
  if(base&&base[2].includes('track')) {
    const route=base[2].replace('_track_','_').replace(/^track_?/,'').replace('junction_track','junction');
    return use('decor/permanent-way')(use,base[1],route||'straight');
  }
  if(!key.includes('track')||key.includes('actuator')||key.includes('emitter'))return null;
  const {move,polygon,turn,shade}=use('core');
  const {bolt,strap,disk,tube}=use('hardware');
  const {repeat,pane,eye}=use('decor/instruments');
  const on=key.endsWith('_on'),name=key.replace(/_on$/,'');
  const red=on?'ed342b':'6e1d20',cold=on?'ff9952':'bb5534',gold='d49d3e';
  const iron='a49fa0',black='2b2631';
  const split=fn=>fn(41)+fn(87);
  const wire=(x,y=0,h=128,c=gold)=>tube(x-5,y,10,h,c,42);
  const leads=split(x=>wire(x)+repeat(2,i=>strap(x-6,22+75*i,12,10,red,21)));
  const jewel=(x=64,y=64,r=17)=>eye(red,x,y,r);
  const plate=disk(64,64,28,black,8)+disk(64,64,25,iron,8);
  const arrow=(x,y,c,w=1)=>polygon([[x-17*w,y+5*w],[x,y-10*w],[x+17*w,y+5*w],[x+14*w,y+12*w],
    [x,y],[x-14*w,y+12*w]],c);
  if(name==='force_track')return tube(16,0,20,128,'ededed',29)+tube(92,0,20,128,'ededed',29);
  if(name==='elevator_track')return repeat(2,i=>move(16+64*i,0,
    tube(0,0,32,128,'797982',25)+tube(8,0,16,128,red,36)))+
    repeat(4,i=>pane(24,8+i*32,80,16,iron,3));
  if(name==='activator_track')return split(x=>repeat(4,i=>jewel(x,15+i*32,8)))+
    repeat(2,i=>jewel(64,45+i*38,10));
  if(name==='booster_track')return leads+plate+jewel();
  if(name==='control_track')return leads+repeat(3,i=>arrow(64,42+i*18,'bb3c2e'));
  if(name.startsWith('coupler_track_')) {
    const jaw=pane(56,0,16,52,red,3)+pane(50,46,28,19,red,4);
    if(name.endsWith('_decoupler'))return move(7,-11,jaw)+turn(180,move(7,-11,jaw));
    return jaw+turn(180,jaw)+(name.includes('auto')?strap(46,55,36,18,iron,26):'');
  }
  if(name.startsWith('detector'))return pane(40,40,48,48,red)+pane(45,45,38,38,'cac8c1')+
    (name.endsWith('travel')?arrow(64,34,red):'')+bolt(64,65,8,iron);
  if(name.startsWith('disembarking'))return leads+plate+turn(name.includes('left')?-90:90,
    arrow(64,49,red,1.2)+pane(58,48,12,30,red,3));
  if(name==='dumping_track')return pane(35,22,58,84,'6a696e')+pane(44,31,40,66,black)+
    pane(55,29,18,70,red,4)+arrow(64,54,iron);
  if(name==='embarking_track')return leads+plate+eye(on?'33d5be':'155548');
  if(name==='launcher_track')return split(x=>wire(x+Math.sign(64-x)*8,0,128,iron))+
    pane(40,37,48,54,red)+strap(41,51,46,26,iron,21);
  if(name.startsWith('locking')) {
    const train=name.includes('train'),reverse=name.endsWith('reversed');
    let bar=name.includes('holding')?pane(47,17,34,13,red,3):arrow(64,24,red);
    if(name.includes('lockdown'))bar=turn(180,arrow(64,104,red));
    const latch=name.includes('boarding')?bar+pane(47,96,34,13,red,3)+wire(64,2,19,cold):bar+turn(180,bar);
    return leads+plate+disk(64,64,21,red,8)+disk(64,64,13,train?black:iron,8)+
      (reverse?turn(180,latch):latch);
  }
  const spine=pane(46,0,36,128,gold,4)+jewel(64,12,8)+jewel(64,116,8);
  if(name.startsWith('locomotive')) {
    const c=name.endsWith('idle')?'f6ba36':name.endsWith('running')?'53c358':'d6391e';
    return spine+pane(39,29,50,70,gold)+pane(45,37,38,54,black)+
      repeat(2,i=>eye(shade(c,on?15:-72),64,50+i*27,12));
  }
  if(name==='one_way_track')return pane(53,67,22,29,iron,4)+plate+arrow(64,54,red,1.45)+wire(64,51,28,red);
  if(name==='routing_track')return split(x=>jewel(x,16,7)+jewel(x,112,7))+
    pane(41,28,46,72,'a48a62')+pane(46,34,36,60,'fff5de')+pane(55,47,8,32,'967d61',2);
  if(name.startsWith('throttle')) {
    const count=Number(name.split('_')[2]);
    const ladder=repeat(count,i=>arrow(64,63+(i-(count-1)/2)*20,black,.78));
    return spine+(name.endsWith('reverse')?turn(180,ladder):ladder);
  }
  if(name==='transition_track')return repeat(3,i=>move(0,i*33,arrow(64,28,red)+split(x=>wire(x,8,19,red))));
  if(name==='whistle_track')return spine+repeat(3,i=>move(0,i*26,
    polygon([[48,43],[79,21],[79,33],[48,55]],black)));
  throw Error(name);
};

'use strict';
const kit=require('./kit.cjs');

function mineral(ctx,name) {
  const {panel,brass,steel,iron,shade,copper,grid,strap,slab,tube,bolt,surround,rectangle,rolled}=kit(ctx);
  const metals={andesite_block:'959994',brass_block:brass,copper_underside:copper,dark_metal_block:'434249',
    refined_radiance_block:'f1f0d8',zinc_block:'9cae9e',symmetry_mirror:'cbcdd5'};
  if(Object.hasOwn(metals,name)) {
    const color=metals[name];
    return panel(color,shade(color,-16),0,false);
  }
  if(name.endsWith('zinc_ore')) {
    const deep=name.startsWith('deep');
    const rock=ctx.use('rock')({color:deep?'454149':'807b7b',depth:deep?17:14,stretch:deep?1.6:1});
    return ctx.use('ore')({host:rock,color:'a8b7a2',count:9,glint:'edffd8',aspect:0.89,tilt:-0.5});
  }
  if(name==='raw_zinc_block')return ctx.use('rock')({color:'9aab99',aggregate:true,count:13,depth:49,coreLight:28});
  if(name==='terrain_zapper_mesh')return grid(10);
  const weathered=name.startsWith('weathered'),color=weathered?'635048':'504d53';
  let body=rolled(color);
  for(let u=11;u<122;u+=23)body+=name.endsWith('top')?tube(u,9,22,110,color,17):strap(9,u,110,22,color,17);
  if(weathered)for(const x of [3,46,110])body+=rectangle(x,0,10,27,'506448',0.43);
  return body+surround(0,shade(color,-5),12,true);
}

function parcel(ctx,face,bound) {
  const {rectangle,polygon,shade,strap}=kit(ctx);
  const paper='c39b6d';
  let body=rectangle(0,0,128,128,paper);
  for(let y=0;y<128;y+=16) {
    body+=rectangle(0,y,128,6,shade(paper,face==='top'?5:16));
    if(face==='front')for(let x=0;x<128;x+=16)body+=polygon([[x,y+6],[x+7,y+12],[x+16,y+6],
      [x+16,y+10],[x+7,y+16],[x,y+10]],'88532c');
  }
  if(bound) {
    body+=rectangle(59,0,10,128,'e6d1b6',0.85);
    if(face==='top')body+=strap(0,58,128,12,'e6d1b6',14);
  }
  return body;
}

function electronics(ctx,name) {
  const {panel,brass,iron,black,steel,signal,slab,quartz,rolled,shade,bolt,rectangle,surround,strap,
    tube,board,plank,oak,dark,bearing,casing,bevel}=kit(ctx);
  const lit=name.endsWith('powered');
  if(name.startsWith('rose_quartz_lamp')||name.startsWith('elevator_contact_side')) {
    const elevator=name.startsWith('elevator'),state=lit?2:name.endsWith('dim')?1:0;
    let body=rolled(iron);
    for(const x of [28,100])for(const y of [28,100])body+=quartz(x,y,30,state);
    if(elevator)body+=slab(0,0,128,46,black)+strap(0,4,128,18,steel,22);
    return body+surround(0,iron,7,false)+quartz(64,64,38,state);
  }
  if(name==='chute_hole')return panel('1e1a20',iron,0,false);
  if(name.startsWith('chute_smart'))return panel('37343b',iron,10,false)+signal(22,62,84,29,lit)+
    slab(0,0,128,66,brass)+slab(44,18,40,40,brass,-31);
  if(name.startsWith('contact_side'))return panel('3d393d',steel,10,false)+signal(25,28,78,26,lit);
  if(name==='contact_back'||name==='contact_front')return panel('69666a',iron,0,false)+
    (name==='contact_front'?signal(39,39,50,50,false)+slab(46,46,36,36,steel):bolt(64,64,17,iron));
  if(name.startsWith('threshold_switch'))return plank(dark,0)+strap(0,0,128,63,brass,27)+
    strap(0,112,128,16,brass,27)+(name.endsWith('front')?slab(21,23,86,86,steel)+signal(46,46,36,36,false):
      slab(42,40,44,44,brass));
  if(name.startsWith('smart_observer')) {
    const trim='88877b';
    if(name.endsWith('top'))return panel(brass,brass,0,false)+slab(39,39,50,50,brass,-29);
    if(name.endsWith('bottom'))return panel(trim,iron,0,false)+slab(29,29,70,70,trim,-29);
    let body=panel(iron,trim,10,false)+strap(0,0,128,42,brass,24);
    if(name.includes('side'))return body+signal(23,47,82,22,lit)+strap(28,78,72,24,steel,18);
    if(name.endsWith('front'))return body+slab(9,47,110,63,trim)+bearing(37,74,16,steel)+bearing(91,74,16,steel);
    return body+signal(14,50,100,23,lit)+slab(32,43,64,50,iron)+bevel(42,49,44,34,5,6,steel,-19);
  }
  if(name.endsWith('signal_box_top')||name==='train_observer_top') {
    const color=name.startsWith('chain')?brass:'b29369';
    return plank(oak,0)+surround(0,dark,7,false)+[16,112].map(x=>[16,112].map(y=>bolt(x,y,6,color)).join('')).join('')+
      (name==='train_observer_top'?slab(42,42,44,44,oak,-23):'');
  }
  if(name.endsWith('signal_box')||name.startsWith('observer_box')) {
    const chain=name.startsWith('chain'),trim=chain?brass:steel;
    let body=panel(iron,black,0,false)+strap(0,0,128,14,chain?brass:oak,20)+strap(0,114,128,14,chain?brass:oak,20);
    if(name.startsWith('observer'))return body+signal(27,32,74,25,lit);
    return body+tube(45,32,38,62,trim,35)+bolt(64,50,8,iron);
  }
  if(name==='train_controller_base')return casing(oak,brass);
  if(name==='train_trapdoor')return panel('37393e',brass)+strap(43,104,42,10,steel,17);
  throw Error('No circuit '+name);
}

function workshop(ctx,key) {
  const {casing,panel,fill,brass,iron,black,copper,oak,steel,slab,rolled,signal,surround,plank,bezel,
    tube,strap,bolt,rectangle,bearing,polygon,turn,board,fit}=kit(ctx);
  if(key==='flap_display_inside')return panel('303035',black,0,false);
  if(key==='flap_display_front')return fill('211e26')+[0,32,64,96].map(y=>strap(0,y,128,18,'37363b',19)).join('');
  if(key==='encased_pipe')return panel('592425',copper,0,false)+bezel(6,6,116,116,copper);
  if(key==='fan_side')return casing()+tube(19,0,12,128,steel,19)+tube(97,0,12,128,steel,19)+
    slab(40,34,48,60,oak,-17);
  if(key==='conveyor_port')return fill('1a171c')+strap(0,0,128,19,steel,21)+tube(45,0,15,128,steel,21)+
    board(60,42,68,86,oak)+strap(60,36,68,14,steel,19);
  if(key==='pinion_bottom')return fill('19171b')+[0,56,112].map(x=>tube(x,0,16,128,iron,22)+
    [9,64,119].map(y=>bolt(x+8,y,6,steel)).join('')).join('');
  if(key==='piston_inner')return casing(oak,black,5)+slab(38,37,52,54,steel)+slab(45,44,38,40,iron,-21);
  if(key==='piston_bottom')return panel('797675',steel,0,false)+slab(38,38,52,52,steel)+slab(45,45,38,38,iron,-24);
  if(key==='mechanical_drill_top')return panel('25242c',iron,0,false)+bezel(16,16,96,96,black);
  if(key.startsWith('mechanical_press_')) {
    const top=key.endsWith('top');
    return (top?panel(steel,iron):casing(oak,iron,5))+slab(31,31,66,66,'a4a6a4')+slab(38,38,52,52,'343139',-25)+
      strap(38,53,9,22,steel,21)+strap(81,53,9,22,steel,21);
  }
  if(key.startsWith('mechanical_saw_top')) {
    const vertical=key.endsWith('vertical');
    let body=casing(oak,steel,vertical?10:5);
    if(!vertical)body+=slab(13,17,102,94,iron)+slab(38,16,52,96,iron,-17);
    return body+rectangle(13,55,102,17,key.endsWith('no_slot')?'37353a':'1d1b20');
  }
  if(key==='crushing_wheel_plates')return fill('211e24')+strap(0,0,128,10,iron,19)+strap(0,118,128,10,iron,19)+
    slab(0,0,57,128,'a0998b')+bolt(29,27,9,steel)+bolt(29,101,9,steel);
  if(key==='pulley_rope') {
    let body=fill('774319');
    for(let x=-128;x<135;x+=32)body+=polygon([[x,128],[x+128,0],[x+143,0],[x+15,128]],'9e662b');
    return body;
  }
  throw Error('No drive face '+key);
}

module.exports=function devices(add) {
  for(const key of ['andesite_block','brass_block','copper_underside','dark_metal_block','refined_radiance_block',
    'zinc_block','zinc_ore','deepslate_zinc_ore','raw_zinc_block','symmetry_mirror','industrial_iron_block',
    'industrial_iron_block_top','weathered_iron_block','weathered_iron_block_top','terrain_zapper_mesh']) {
    add(key,ctx=>mineral(ctx,key));
  }
  for(const bound of [true,false])for(const face of ['front','side','top']) {
    add((bound?'bound_':'')+'cardboard_block_'+face,ctx=>parcel(ctx,face,bound));
  }
  for(const key of ['contact_back','contact_front','contact_side','contact_side_powered','threshold_switch_back',
    'threshold_switch_front','signal_box','signal_box_top','chain_signal_box',
    'chain_signal_box_top','train_observer_top',
    'rose_quartz_lamp','rose_quartz_lamp_dim','rose_quartz_lamp_powered','elevator_contact_side',
    'elevator_contact_side_dim','elevator_contact_side_powered','observer_box','observer_box_powered','smart_observer',
    'smart_observer_bottom','smart_observer_front','smart_observer_powered','smart_observer_side','smart_observer_top',
    'smart_observer_side_powered','chute_hole','chute_smart','chute_smart_powered','train_controller_base',
    'train_trapdoor'])add(key,ctx=>electronics(ctx,key));
  for(const key of ['flap_display_front','flap_display_inside','conveyor_port','crushing_wheel_plates','pinion_bottom',
    'encased_pipe','fan_side','mechanical_drill_top','mechanical_press_bottom','mechanical_press_top',
    'mechanical_saw_top','mechanical_saw_top_no_slot','mechanical_saw_top_vertical','piston_bottom','piston_inner',
    'pulley_rope'])add(key,ctx=>workshop(ctx,key));
};

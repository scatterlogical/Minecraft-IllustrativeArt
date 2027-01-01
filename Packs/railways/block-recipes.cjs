'use strict';
const entries=[];
function add(name,draw,alpha='cutout',checks={}) {
  entries.push({key:'block/'+name,composition:true,draw,alpha,...checks});
}

const locometal=require('./locometal.cjs');
const paints=['white','orange','magenta','light_blue','yellow','lime','pink','gray','light_gray','cyan','purple',
  'blue','brown','green','red','black','netherite'];
const wraps=['','wrapped_','iron_wrapped_','copper_wrapped_'];
const coachwork=['annexed_riveted','annexed_slashed','boiler_gullet','riveted_pillar_side','riveted_pillar_top',
  'sheeting','smokebox_door','smokebox_tank_top','tank_side','riveted','riveted_connected'];
for(const wrap of wraps)for(const style of ['boiler_side','slashed'])coachwork.push(wrap+style,wrap+style+'_connected');
for(const paint of paints)for(const style of coachwork) {
  const omni=style.endsWith('_connected')&&!style.includes('boiler_side');
  const cutout=style.includes('boiler')||style==='smokebox_door';
  add('palettes/'+paint+'/'+style,ctx=>locometal(ctx,paint,style),omni?'sheet':cutout?'cutout':'opaque',
    omni?{layout:'Create',borders:true}:{});
}


const ties={
  acacia:'ae603d',bamboo:'bdad5a',birch:'c4ac76',blackstone:'474451',cherry:'c18b88',crimson:'784250',
  dark_oak:'53372b',ender:'425958',jungle:'9c6943',mangrove:'803f36',oak:'826139',phantom:'3e4c93',
  spruce:'68442c',stripped_bamboo:'d4b558',tieless:'36353b',warped:'3e7871'
};
for(const [material,color] of Object.entries(ties)) {
  for(const style of ['standard_track','standard_track_mip','portal_track','portal_track_mip',
    'standard_track_crossing']) {
    if(material==='tieless'&&style.includes('crossing'))continue;
    const alpha=material==='phantom'?'sheet':material==='tieless'&&style.includes('mip')?'translucent':
      style.endsWith('crossing')?'opaque':'cutout';
    add('track/'+material+'/'+style+'_'+material,({use})=>use('legacy/tracks')(color,style,material),alpha);
  }
}

function tank({use,sheet},name) {
  const {rectangle,polygon,shade}=use('core');
  const {brass,copper,tank,connected}=use('legacy/rolling-stock');
  if(name==='fuel_tank_window'||name==='fuel_tank_window_single') {
    const single=name.endsWith('single'),height=single?64:128;
    const bar=(x,y,w,h)=>rectangle(x,y,w,h,'586675')+rectangle(x+1,y+1,w-3,h-3,'b2d1d5')+
      rectangle(x+2,y+2,3,h-4,'e8ffff');
    const w=single?8:16;
    let body=bar(0,0,64,w)+bar(0,height-w,64,w)+bar(0,0,w,height)+bar(64-w,0,w,height);
    if(!single)body+=bar(64,0,16,height)+bar(112,0,16,height);
    return body;
  }
  const draw=mask=>tank(mask,name.includes('top')?brass:copper,name.includes('inner'),name.includes('top'));
  if(name.endsWith('_connected'))return connected(sheet,'rectangle',mask=>{
    const x=mask&10,y=mask&5;
    return name!=='fuel_tank_connected'&&Boolean(x)!==Boolean(y)?'':draw(mask);
  });
  return draw(240)+(name==='fuel_tank_inner_window'?
    polygon([[28,64],[56,33],[68,34],[35,71]],shade(brass,83),0.53):'');
}
for(const variant of ['','_inner','_inner_window','_top','_window','_window_single','_connected','_inner_connected',
  '_top_connected']) {
  const name='fuel_tank'+variant;
  add(name,ctx=>tank(ctx,name),variant.startsWith('_window')||
    /_(inner|top)_connected/.test(variant)?'cutout':'opaque');
}

// Running gear maps include the faces of NeoForge's OBJ partials, using their flipped V coordinate.
for(const [name,diagram] of Object.entries(require('./running-gear.json'))) {
  add(name,({use})=>use('legacy/bogey')(diagram,require('./gear-cutouts.json')[name]),'mapped');
}

function buffer({use},name,paint) {
  const {bevel,rectangle,shade}=use('core');
  const {tube,strapFace:strap,bolt,disk}=use('hardware');
  const {dyes,bearing,girder,steel,black,iron}=use('legacy/rolling-stock');
  const enamel=paint?dyes[paint]:name.includes('monorail')?'464d53':'655f5e';
  const pad=(x,y,w)=>rectangle(x,y,w,w,black)+disk(x+w/2,y+w/2,w*0.49,'343039',8,26,w*0.11,Math.PI/8)+
    disk(x+w/2,y+w/2,w*0.32,'29252c',8,-16,w*0.08);
  const flange=(x,y,w,h)=>girder(x,y,w,h,enamel,shade(enamel,13));
  if(name==='big_buffer')return {w:512,body:flange(0,0,288,128)+strap(0,128,256,32,enamel,26)+
    rectangle(384,0,128,128,iron)+bearing(448,64,61,enamel)+tube(0,192,96,96,steel,31)+
    flange(384,152,128,96)+flange(384,248,128,96)+pad(0,320,192)+tube(192,320,32,192,black,15)+
    (paint?strap(272,480,160,16,enamel,27)+strap(448,480,48,16,enamel,27):'')};
  const mono=name==='small_buffer_monorail';
  if(name.startsWith('small_buffer'))return {w:256,body:
    flange(0,0,48,32)+rectangle(0,32,48,48,black)+bearing(24,56,24,enamel)+flange(56,0,80,mono?48:56)+
    (mono?tube(152,8,32,32,steel,29):tube(152,0,32,48,steel,29)+tube(192,0,32,48,steel,26))+
    pad(0,88,64)+tube(64,88,8,64,black,15)+
    (paint?strap(16,216,88,8,enamel,21):'')};
  if(name==='monorail_side_buffer_stop')return {w:256,body:flange(0,0,128,80)+tube(128,0,48,48,steel,29)+
    tube(176,0,80,48,iron,22)+pad(176,48,48)+rectangle(128,48,48,48,black)+bearing(152,72,22,iron)+
    strap(0,80,128,24,iron,25)+strap(0,104,64,32,iron,19)};
  if(name==='monorail_buffer_stop')return {w:256,body:flange(0,0,192,32)+strap(0,32,160,24,iron,26)+
    flange(0,56,128,56)+tube(128,56,48,56,iron,22)+flange(0,112,128,48)};
  if(name==='knuckle_coupler')return rectangle(0,0,128,56,black)+bevel(0,0,48,48,4,5,'363036')+
    bevel(48,0,48,48,3,5,'403a3b',-24)+bevel(96,0,32,48,3,5,'37323a')+tube(0,48,32,64,'39333a',17)+
    tube(32,48,16,32,'322f36',21)+tube(48,48,16,40,'322f36',21)+bolt(16,67,7,iron);
  if(name==='wide_support')return {w:256,body:flange(0,0,192,64)+strap(0,64,240,24,iron,17)+flange(0,88,216,64)};
  if(name==='buffer_stop_supports')return {w:256,body:flange(0,0,192,32)+strap(0,32,168,24,iron,17)+
    flange(0,64,168,48)+strap(0,112,248,24,iron,21)+strap(0,136,160,24,iron,22)+
    bolt(12,58,5,steel)+bolt(116,58,5,steel)+
    flange(0,192,144,32)+strap(0,224,120,32,steel,26)};
  throw Error('Unspecified buffer '+name);
}
for(const name of ['big_buffer','small_buffer','small_buffer_monorail','monorail_buffer_stop',
  'monorail_side_buffer_stop','knuckle_coupler','wide_support','buffer_stop_supports']) {
  add('buffer/'+name,ctx=>buffer(ctx,name));
  if(name==='big_buffer'||name==='small_buffer')for(const paint of paints.slice(0,16)) {
    add('buffer/'+name+'/'+name+'_'+paint,ctx=>buffer(ctx,name,paint));
  }
}

const stack=require('./smokestacks.cjs');
for(const kind of ['coalburner','long','oilburner','streamlined','woodburner']) {
  for(const finish of ['brass','brass_cap_copper','brass_cap_steel','copper','copper_cap_brass','copper_cap_steel',
    'steel'])add('smokestack/'+kind+'/'+finish,ctx=>stack(ctx,kind,finish));
}
add('smokestack/caboosestyle',ctx=>stack(ctx,'caboosestyle','brass'));
add('smokestack/diesel',({use})=>{
  const {girder,steel,iron}=use('legacy/rolling-stock');
  const {strapFace:strap}=use('hardware');
  return strap(0,0,112,16,steel,20)+girder(0,16,128,32,iron,steel)+girder(0,48,112,32,iron,steel)+
    strap(0,80,112,16,iron,22);
});

for(const portal of [false,true])add('monorail/monorail'+(portal?'_portal':''),({use})=>{
  const {rectangle,polygon,shade}=use('core');
  const {girder,iron}=use('legacy/rolling-stock');
  const {strap,bolt}=use('hardware');
  function guide(x,y,w,h,tone,braces) {
    let body=rectangle(x,y,w,h,tone)+rectangle(x,y,w,5,shade(tone,21))+
      rectangle(x,y+h-6,w,6,shade(tone,-25));
    if(braces)for(let u=x;u<x+w;u+=128) {
      body+=polygon([[u,y+13],[u+9,y],[u+128,y+h-13],[u+119,y+h]],'25252e',0.54)+
        polygon([[u+119,y],[u+128,y+13],[u+9,y+h],[u,y+h-13]],'262631',0.54);
      for(const a of [u+13,u+115])for(const b of [y+13,y+h-13])body+=bolt(a,b,6,'89898c');
    }
    return body;
  }
  let body=guide(0,0,256,128,iron)+guide(0,128,256,128,'383c43',true)+guide(0,248,224,80,iron)+
    guide(256,0,128,72,iron)+guide(256,64,96,80,iron)+guide(0,328,128,24,'31313b');
  for(let i=0;i<4;i++) {
    body+=guide(256,144+24*i,portal&&!(i%2)?192:128,24,'343640');
    if(i<3)body+=guide(224,256+24*i,portal&&!(i%2)?192:128,24,'343640');
  }
  body+=girder(256,384,128,128,iron,iron)+girder(384,384,128,64,iron,iron)+girder(384,448,128,64,iron,iron);
  if(portal) {
    for(let i=0;i<12;i++)body+=rectangle(16*i,0,16,328,'9149ca',i/14);
    body+=rectangle(400,64,96,80,'7736a4')+rectangle(330,144,118,24,'834db6')+
      rectangle(330,192,118,24,'834db6')+rectangle(302,256,114,24,'834db6')+
      rectangle(302,304,114,24,'834db6');
  }
  return {body,w:512};
});
add('monorail/track_assembly_overlay',({use})=>{
  const {strap}=use('hardware');
  let body='';
  for(const x of [10,70])for(let i=0;i<5;i++) {
    const y=25*i;
    body+=strap(x+i%2*5,y,44,24,'d4d6de',29);
    if(i%2===0)body+=strap(x-2,y,16,11,'f8faf0',17);
  }
  return body;
});
add('portable_fuel_interface',({use})=>{
  const {bevel,rectangle}=use('core');
  const {brass,iron,bearing,cylinder,girder}=use('legacy/rolling-stock');
  const {strap}=use('hardware');
  let body='';
  for(const x of [16,144])body+=cylinder(x+8,0,80,56,brass)+girder(x,56,96,72,'353039',iron)+
    strap(x+20,62,56,17,x>16?'e12418':'611913',27);
  return {w:256,body:body+girder(0,144,128,112,iron,brass)+bevel(8,157,112,88,14,9,iron,-26)+
    rectangle(136,128,112,128,brass)+bearing(192,184,55,brass)};
});
add('flagpole',({use})=>use('hardware').tube(0,0,16,112,'383a46',22)+use('hardware').strap(0,0,32,16,'454751',25));
add('semaphore',({use})=>{
  const {rectangle}=use('core'),{strapFace:strap,bolt}=use('hardware');
  const {board}=use('legacy/rolling-stock').compose();
  let body='';
  for(const [x,y,tone] of [[0,0,'b23022'],[48,32,'d69924']]) {
    body+=strap(x,y,182-x,32,tone,28)+rectangle(64,y,32,32,y?'584025':'f7edcf')+
      strap(182,y,12,32,'474451',24)+board(194,y,62,32,'866035')+bolt(222,y+15,7,'6d695f');
  }
  for(const [x,c,a] of [[0,'fff8ee',0.78],[16,'f22921',0.49],[32,'ffd625',0.49]]) {
    body+=rectangle(x,64,16,16,c,a);
  }
  return {w:256,body};
});
add('conductor_whistle',({use})=>use('hardware').tube(0,0,128,128,'c39b57',30),'opaque');
add('copycat_vent_visible',({use})=>{
  const {rectangle,bevel}=use('core');
  let body=rectangle(0,0,128,128,'533272');
  for(const [i,c] of ['4244a3','248c92','7cae37','e6ad28','bc3425'].entries()) {
    const d=9+10*i;
    body+=bevel(d,d,128-2*d,128-2*d,4,3,c,22);
  }
  return body;
},'opaque');

function indicator({use},mode,isSwitch,box=false) {
  const {bevel,rectangle,polygon}=use('core');
  const {strap,bolt,disk}=use('hardware');
  const {compose,iron,steel,black}=use('legacy/rolling-stock');
  const {board}=compose();
  let body=box?rectangle(0,0,128,128,iron)+board(0,0,128,21,'7b5838')+board(0,107,128,21,'7b5838')+
    strap(0,20,128,13,steel,20)+strap(0,96,128,12,steel,20)+bevel(13,36,102,56,6,4,black,-22):
    rectangle(8,8,112,112,iron)+bevel(8,8,112,112,7,6,steel)+bevel(17,17,94,94,5,5,iron,-23);
  const red='d52523',green='49c643';
  if(mode==='none')return body+disk(64,64,44,red,8,27,5)+disk(64,64,32,iron,8,-15,5)+
    polygon([[27,93],[93,27],[101,34],[35,101]],red);
  if(isSwitch) {
    const fork=mode.includes('way');
    const facesLeft=mode.startsWith('left'),facesRight=mode.startsWith('right');
    const active=mode.endsWith('straight')?'straight':mode.endsWith('turn')?mode.split('_')[0]:mode.split('_')[1];
    const branches=[];
    if(fork||facesLeft)branches.push('left');
    if(fork||facesRight)branches.push('right');
    if(!mode.startsWith('2way'))branches.push('straight');
    for(const direction of branches.sort(a=>a===active?1:-1)) {
      const x={left:29,right:99,straight:64}[direction],c=active===direction?'ebd89c':'7c777c';
      body+=polygon([[57,86],[57,68],[x-6,34],[x+6,34],[71,68],[71,86]],c);
    }
    return body+strap(57,70,14,32,'ebd89c',20);
  }
  const both=mode==='both'||mode==='dual';
  const join=both||mode==='couple'||mode==='coupling',split=both||mode==='decouple'||mode==='decoupling';
  if(box)return body+strap(32,43,17,41,split?red:'551a20',20)+strap(78,43,17,41,join?green:'164526',20);
  return body+strap(57,38,14,54,steel,20)+strap(30,32,68,15,join?green:'18452e',20)+
    strap(30,82,68,15,split?red:'641e24',20)+bolt(64,64,6,'a9a7a5');
}
for(const mode of ['coupling','decoupling','dual'])
  add('coupler_box_'+mode,ctx=>indicator(ctx,mode,false,true),'opaque');
for(const mode of ['couple','decouple','both','none'])
  add('track_coupler_indicator_'+mode,ctx=>indicator(ctx,mode,false));
for(const mode of ['2way_left','2way_right','3way_left','3way_right','3way_straight','none',
  'left_straight','left_turn','right_straight','right_turn']) {
  add('track_switch_indicator_'+mode,ctx=>indicator(ctx,mode,true));
}
add('track_switch/axis',({use})=>use('hardware').tube(48,0,32,128,'7f7f80',24));
add('track_switch/axis_top',({use})=>use('core').rectangle(48,48,32,32,'505050')+
  use('core').bevel(48,48,32,32,3,4,'797979'));
add('track_switch/andesite_switch_flag',({use})=>use('hardware').strapFace(0,0,64,64,'b32d28',22));
add('track_switch/andesite_switch_top',({use})=>{
  const {compose,steel,bearing}=use('legacy/rolling-stock');
  return use('core').rectangle(0,0,128,128,steel)+compose().fit(13,13,102,102,
    use('timber')({boards:3,angle:90,color:'795733'}))+bearing(64,64,20,steel);
},'opaque');
add('track_switch/andesite_casing_xxshort',({use})=>{
  const {strapFace:strap,tube}=use('hardware');
  return tube(112,0,16,112,'82837d',18)+tube(88,8,16,104,'70746f',24)+strap(0,72,80,16,'787c77',21)+
    strap(0,88,128,40,'8e908c',22);
});
add('track_switch/brass_switch',({use})=>{
  const {strapFace:strap,bolt,tube}=use('hardware');
  const {brass,girder}=use('legacy/rolling-stock');
  return {w:256,body:girder(0,0,128,128,'604130',brass)+strap(0,56,128,26,brass,29)+
    bolt(64,76,13,'e2b751')+tube(0,128,128,40,brass,41)+strap(0,168,64,56,'af2a25',26)+
    strap(34,168,30,56,'e8dcbd',22)+tube(208,0,48,240,brass,40)};
});
module.exports=entries;

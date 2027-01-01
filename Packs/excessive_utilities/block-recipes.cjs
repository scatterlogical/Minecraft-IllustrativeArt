'use strict';
const {native}=require('./pack.json');
const all=require('../../Backlog/wave4c.json').excessive_utilities;
const keys=all.filter(k=>k.startsWith('block/')&&!native[k]);
const materials=require('./materials.cjs');
const models=require('./models.cjs');
const devices=require('./devices.cjs');
const generator=require('./generators.cjs');
const ctm=new Set(keys.filter(k=>k.endsWith('/particle')).map(k=>k.split('/')[1]));
const metals={copper:'c67450',creative:'ac399e',diamond:'5fe6de',golden:'edc44a',iron:'bfbbbd',
  netherite:'50424c',stone:'777273',wooden:'966735'};
function sprout(use,kind,stage) {
  const {polygon,move,group,shade}=use('core');
  const {ribbon}=use('ribbon').carving(28,.76);
  const {eye,repeat}=use('decor/instruments');
  if(kind==='red_orchid') {
    const plant=use('vegetation')({plant:'flower',color:'638528',bloom:'d73546',heart:'ed9a72',
      petals:6,stage,depth:31,seed:18});
    const scale=.61+.38*stage/7;
    return group('translate(64 128) scale('+scale+') translate(-64 -128)',plant);
  }
  const leaves=repeat(4,i=>move(48+i*9,127,group('rotate('+(i*31-57)+')',
    polygon([[-8,0],[-9,-11],[2,-23],[7,-8],[5,0]],shade('2b907b',i*6-12))+
    polygon([[-6,0],[2,-23],[1,-7]],'65b9a2'))));
  if(!stage)return leaves;
  const nodes=[[58,130,1.24],[88,110,1.21],[100,84,1.07],[83,44,1.18],[52,18,.88],[23,40,.82],
    [27,65,.75],[51,74,.74],[60,54,.64]].slice(0,Math.min(stage*2+1,9));
  if(stage<5)nodes.at(-1)[2]=.14;
  const stem=ribbon(nodes,13);
  const bud=stage>4?eye('218e84',55,56,[0,0,0,0,0,7,14,21][stage]):'';
  const shoot=stem.band(-1,1,'201d2c')+stem.band(-.48,.8,'543964')+stem.band(.28,.75,'694a83');
  return shoot+leaves+bud;
}
function face(use,key,t=0) {
  const [,kind,part]=key.split('/'),name=key.split('/').at(-1);
  if(part&&ctm.has(kind))return materials.connected(use,kind,name,t);
  if(kind==='colored')return materials.mineral(use,use('decor/geometry').dyes[part],name);
  if(kind==='compressed')return materials.compressed(use,Number(name));
  if(kind==='generator')return generator(use,part,name,t);
  const device=models(use,kind,part,name,t)??devices(use,kind,part,name,t);
  if(device!==null)return device;
  const {rectangle,turn,move,polygon,group}=use('core');
  const {plate,frame,eye,repeat,radial,pane,band,sheen}=use('decor/instruments');
  const {disk,bolt,tube}=use('hardware');
  const {compose,fill}=use('surface');
  if(kind==='ender_lily'||kind==='red_orchid')return sprout(use,kind,Number(name));
  if(kind==='spike') {
    const color=metals[part];
    const body=part==='wooden'?turn(name==='side'?90:0,use('timber')({color,boards:4})):
      part==='stone'?materials.mineral(use,color,'cobblestone'):fill(color)+sheen();
    return body+(name==='base'?frame(color,8):'');
  }
  if(kind==='lapis_caelestis')return fill('ffffff');
  if(kind==='blackout_curtain')return use('textile')({fabric:'satin',color:'373440',density:5,depth:14});
  if(kind==='cursed_earth') {
    const rot=use('soil')({color:'28232f',depth:16});
    if(name==='top')return rot;
    return use('soil')({color:'8a5539',depth:22})+
      compose({body:rot,mask:'M0 0H128V21L109 15L94 36L76 23L54 61L47 30L18 46L12 34L0 21Z'});
  }
  if(kind==='block_of_bedrockium')return use('rock')({color:'524c58',depth:26,count:32})+
    repeat(3,i=>move(0,12+i*46,band('77757e',16)+bolt(16,7,5,'a9a6aa')+bolt(111,8,5,'a9a6aa')));
  if(kind==='block_of_demon_metal')return plate('df6723')+pane(8,8,112,112,'ad201b',9,-28)+sheen('ff8f41');
  if(kind==='block_of_enchanted_metal')return plate('bce882')+pane(8,8,112,112,'89c765')+sheen();
  if(kind==='chandelier')return pane(5,0,118,19,'be8437')+eye('64d5b9',64,19,17)+
    repeat(5,i=>move(13+25*i,16,tube(-5,0,10,61+14*(2-Math.abs(i-2)),'98713a',28)+
      eye('ffdd92',0,61+14*(2-Math.abs(i-2)),11)));
  if(kind==='angel_block') {
    const wing=polygon([[9,66],[48,70],[57,85],[12,86],[24,80]],'e5a22d')+
      polygon([[20,89],[54,89],[46,98],[31,101]],'ffdc7b');
    return use('rock')({color:'30283f',depth:13})+wing+group('translate(128 0) scale(-1 1)',wing)+
      eye('facc63',64,53,21);
  }
  if(kind==='magical_wood')return use('timber')({color:'bd8b49',depth:17})+frame('835027')+
    disk(64,64,32,'63402b',8)+disk(64,64,24,'d8a248',8)+bolt(64,64,11,'af6d38');
  if(kind==='diamond_etched_computational_matrix')return use('magic')({spell:'sigil',color:'2a253d',glow:'6cded3'});
  if(kind==='moon_stone_ore_overlay')return radial(4,polygon([[4,10],[24,11],[27,29],[51,23],[64,49],
    [49,44],[43,34],[30,46],[17,35],[14,22]],'bdcfe1')+polygon([[5,11],[22,11],[16,18]],'e6f1ff'));
  if(kind==='depths_portal') {
    const {lit,carving}=use('ribbon');
    const shape=carving(36,.92).ribbon([[63,54,.2],[72,57,.4],[78,67,.51],[69,78,.54],
      [46,81,.63],[31,65,.75],[35,36,1],[55,20,.88],[88,25,.72],[111,57,.46],[102,84,.06]],8);
    const arm=lit(shape,'143445','247590',22,1);
    return use('rock')({color:'192931',depth:8,count:21})+turn(t*30,radial(3,arm));
  }
  if(kind==='last_millennium_portal')return use('magic')({spell:'sigil',color:'211f2c',glow:'ad93c6'});
  if(kind==='sandy_glass')return use('granular')({color:'d8c088',grit:17})+frame('bed2ca',7);
  if(kind==='square_glass')return repeat(4,i=>move(i%2*64,Math.floor(i/2)*64,
    rectangle(0,0,64,6,'c2deea')+rectangle(0,0,6,64,'accbd7')+rectangle(0,58,64,6,'8db2bc')+
    rectangle(58,0,6,64,'aacfd3')+polygon([[13,42],[36,16],[47,16],[13,52]],'d4f1f2')));
  if(kind==='ethereal_glass'||kind==='inverted_ethereal_glass')return materials.connected(use,kind,'standalone',0);
  throw Error('Missing design '+key);
}
function playback(key) {
  if(key==='block/crusher/on')return [4,5];
  if(key==='block/depths_portal')return [4,20,true];
  if(key==='block/enchanter/face_on')return [5,5];
  if(key==='block/ender_thermic_pump/top')return [32,2];
  if(key.endsWith('/front_on'))return [2,10,true];
  if(key==='block/generator/magmatic/side')return [3,8,true,[0,1,2]];
  if(key.includes('/fan_spinning'))return [8,1];
  if(key.startsWith('block/rainbow_'))return [7,10,true];
  if(key==='block/redstone_clock/on')return [20,1];
}
function contract(key) {
  const [,kind,part]=key.split('/'),name=key.split('/').at(-1);
  if(kind==='compressed'||kind.includes('dark_glass')||kind==='dark_ineffable_glass'||
    kind==='glowing_glass')return 'translucent';
  if(kind==='sandy_glass')return 'opaque';
  if(kind.includes('glass')||kind==='block_of_unstable_ingot')return 'cutout';
  const cut=['chandelier','creative_chest','crusher','drum','ender_collector','ender_lily','ender_marker',
    'ender_porcupine','ender_quarry_upgrade','furnace','magical_snow_globe','magnum_torch','moon_stone_ore_overlay',
    'player_chest','power_overload','red_orchid','redstone_lantern','resturbed_mob_spawner','transfer_pipe',
    'trash_can','wireless_fe_transmitter'];
  if(cut.includes(kind))return 'cutout';
  if(kind==='enchanter'&&name!=='side'||kind==='ender_flux_crystal'&&name!=='bottom'||
     kind==='mill'&&(part.startsWith('fan')||name==='side'&&part!=='dragon_egg')||
     kind==='peaceful_table'&&name==='side'||kind==='rainbow_generator_slab'&&name!=='center'||
     kind==='resonator'&&name==='side'||kind==='terraformer'&&part==='antenna')return 'cutout';
  return 'opaque';
}
function state(key) {
  const region=[[0,0,16,16]];
  const pair=(other,regions=region,allowAlpha=false)=>({state:{other,regions,eachFrame:!!playback(key),allowAlpha}});
  if(key.endsWith('/front_on'))return pair(key.slice(0,-3),[[4.75,9.375,11.25,12.5]]);
  if(key.endsWith('/on'))return pair(key.slice(0,-2)+'off',region,true);
  if(key.endsWith('_on')) {
    const other=key.slice(0,-3);
    return pair(keys.includes(other)?other:other+'_off',region,true);
  }
  return {};
}
module.exports=keys.map(key=>({
  key,composition:true,alpha:contract(key),...state(key),
  draw:({use,sheet})=>{
    const timing=playback(key);
    if(!timing)return face(use,key);
    const [count,frametime,interpolate,frames]=timing;
    const animation={frametime,...(interpolate?{interpolate}:{}),...(frames?{frames}:{})};
    const result=sheet(Array.from({length:count},(_,i)=>[face(use,key,i)]));
    return {...result,mcmeta:{animation}};
  }
}));

'use strict';
// Forbidden & Arcanus 2.6.2. A packed block UV is 8 design pixels. Renderer nets use this same unit.
const recipes=[];
module.exports=recipes;
const add=(name,draw,alpha='opaque',checks={})=>recipes.push({key:'block/'+name,draw,alpha,...checks});
const map=(name,draw)=>add(name,draw,'mapped');
const cut=(name,draw)=>add(name,draw,'cutout');
const extra=(key,draw)=>recipes.push({key,draw,alpha:'mapped'});
const tile=(name,draw)=>add(name,draw,'opaque',{repeat:['x','y']});
const stone=c=>c.use('pilot/runestone');
const wood=c=>c.use('pilot/runewood');
const forge=c=>c.use('pilot/ritual');
const relic=c=>c.use('pilot/relics');
function loop(name,n,animation,paint,scale=1) {
  add(name,c=>{
    const {w,h,body}=c.sheet(Array.from({length:n},(_,i)=>[paint(c,i)]));
    return {body:scale===1?body:c.use('core').group('scale('+scale+')',body),
      w:w*scale,h:h*scale,mcmeta:{animation}};
  },'sheet',{animation,frameCount:n});
}

tile('darkstone',c=>stone(c).stone());
add('polished_darkstone',c=>stone(c).stone(true));
tile('gilded_darkstone',c=>stone(c).goldSeams());
for(const kind of ['','cracked_','tiled_']) {
  tile(kind+'polished_darkstone_bricks',c=>stone(c).brick(kind==='cracked_',kind==='tiled_'));
}
for(const [key,style] of [['chiseled_','plain'],['gilded_chiseled_','gold'],['chiseled_arcane_','arcane'],
  ['arcane_','altar']])add(key+'polished_darkstone',c=>stone(c).carved(style));

const column='arcane_polished_darkstone_';
add(column+'pillar',c=>stone(c).pillar(), 'opaque',{repeat:['y']});
add(column+'pillar_side',c=>stone(c).pillar(true));
add(column+'pillar_top',c=>stone(c).capital());
map(column+'rod_side',c=>c.use('hardware').tube(48,0,32,128,'302f43',24));
map(column+'rod_top',c=>{
  const {strapFace}=c.use('hardware');
  return strapFace(0,0,48,48,'af782c',36)+strapFace(64,0,48,48,'2c2c39',22)+
    strapFace(0,56,48,16,'b5792e',28)+strapFace(64,56,48,16,'434253',20);
});

for(const material of ['stone','deepslate','darkstone']) {
  const host=c=>material==='darkstone'?stone(c).stone():c.tile(material);
  for(const crystal of material==='darkstone'?[false]:[true,false]) {
    const key=crystal?'arcane_crystal_ore/'+(material==='stone'?'':'deepslate_')+'arcane_crystal_ore':
      'runic_stone/runic_'+material;
    cut(key,c=>stone(c).vein(host(c),crystal,false));
    cut(key+'_layer',c=>stone(c).vein('',crystal,true));
  }
}
for(const bright of [true,false])tile((bright?'':'dark_')+'rune_block',c=>stone(c).rune(bright));
for(const [name,color] of [['deorum','d99c3d'],['stellarite','7d8168'],['obsidiansteel','473657'],
  ['arcane_crystal','a1d4f9']])add(name+'_block',c=>stone(c).ingot(color,name==='arcane_crystal'));
loop('corrupted_arcane_crystal_block',2,{frametime:16,interpolate:true,frames:[0,0,1]},
  (c,i)=>stone(c).shard('5267ad',i?'8bf5fb':'83aacd'));
loop('stella_arcanum',8,{frametime:2,interpolate:false,frames:[0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,6,5,4,3,2,1]},
  (c,i)=>stone(c).oreStar(i));
tile('soulless_sand',c=>c.use('granular')({color:'594034',depth:12,bands:4,seed:58}));
tile('soulless_sandstone',c=>c.tile('sandstone',{color:'583f35',depth:13,count:9}));
tile('polished_soulless_sandstone',c=>c.tile('sandstone',{color:'5a4237',depth:7,count:9}));
add('cut_soulless_sandstone_side',c=>c.tile('sandstone',{color:'5c4437',depth:9,count:9})+
  c.use('surface').trim({color:'5e4436',width:10,depth:16,edges:[true,false,true,false]}));
tile('cut_soulless_sandstone_top',c=>c.use('masonry')({color:'5a4137',mortar:'432f26',variation:9,
  rows:2,columns:2,joint:2,depth:12,edge:5,corner:4,stagger:0,bounded:true}));
tile('magical_dirt',c=>c.use('soil')({seed:4,count:11,color:'8f4e31',depth:23}));
for(const wet of [false,true])tile('magical_farmland'+(wet?'_moist':''),c=>
  c.use('granular')({farmland:true,seed:29,color:'a65732',moisture:wet?1:0,stones:49,depth:22}));

for(const [name,color,glow,seed] of [['aureal','8cc8ee','c1efff',9],
  ['blood','850c28','b42134',18],['experience','72e616','d4fc30',24]]) {
  for(const flow of [true,false]){
    const green=name==='experience',blue=name==='aureal';
    const count=blue?8:green?(flow?16:20):32;
    const speed=flow?(blue?6:green?3:1):2;
    const animation=speed===1?{}:{frametime:speed};
    if(blue)animation.interpolate=true;
    if(green&&!flow)animation.frames=Array.from({length:38},(_,i)=>i<20?i:38-i);
    loop('liquid/'+name+(flow?'_flow':'_still'),count,animation,(c,i)=>c.use('fluid')({
      color,glow,seed,flow,phase:i/count,bubbles:green?11:blue?3:0,bands:flow?6:3,bend:0.74,
      depth:green?27:blue?20:10,opacity:green?1:blue?0.94:(flow?236:227)/255}),flow?2:1);
  }
}
add('liquid/aureal_overlay',c=>c.use('core').rectangle(0,0,128,128,'8dcae1',192/255),'translucent');

for(const name of ['aurum','edelwood','arcane_edelwood','deorum','fungyss']) {
  if(name==='aurum')loop('aurum_planks',3,{frametime:40,interpolate:true,frames:[0,1,2]},
    (c,i)=>wood(c).board(name,i));
  else if(name!=='deorum')add(name+'_planks',c=>wood(c).board(name),'opaque',{repeat:['x']});
  for(const part of ['trapdoor','top','bottom']) {
    const opaque=name==='arcane_edelwood'&&part!=='trapdoor'||part==='bottom'&&name==='fungyss';
    add(name+(part==='trapdoor'?'_trapdoor':'_door_'+part),c=>wood(c).door(name,part),opaque?'opaque':'cutout');
  }
}
for(const [name,outer,inner,depth] of [['aurum_log','4c2214','ce8042',21],
  ['stripped_aurum_log','793924','de9854',12],['fungyss_stem','c5c3ce','c7c5cd',15]]) {
  tile(name,c=>c.use('timber')({seed:65,bark:true,angle:90,color:outer,boards:6,depth,grain:depth===21?2:0}));
  add(name+'_top',c=>{
    const rings=c.use('timber')({seed:65,color:inner,endgrain:true,depth});
    return rings+(name==='fungyss_stem'?'':stone(c).jewel(64,64,23,'ffcd60'));
  });
}
const edel='edelwood_log/edelwood_log';
tile(edel,c=>wood(c).bark());
tile(edel+'_inside',c=>wood(c).bark('inside'));
add(edel+'_face',c=>wood(c).bark('face'));
cut(edel+'_top',c=>c.use('surface').compose({body:c.use('timber')({color:'875034',endgrain:true,depth:21}),
  mask:'M16 16H112V112H16Z',reverse:true}));
loop(edel+'_oily',3,{interpolate:true,frametime:12},(c,i)=>wood(c).bark('oil',i));
map('edelwood_branch',c=>wood(c).twig());
map(edel+'_leaves',c=>wood(c).boughs());
cut('growing_edelwood',c=>wood(c).sapling());
cut('edelwood_ladder',c=>wood(c).ladder());
for(const nugget of [true,false]) {
  add((nugget?'nuggety_':'')+'aurum_leaves',c=>{
    let body=c.use('foliage')({seed:42,color:'dfa638',form:'maple',size:0.8,density:4,variation:55});
    if(nugget)for(const [x,y] of [[37,44],[93,89],[94,27]])body+=stone(c).jewel(x,y,12,'ffdb6f');
    return body;
  },'cutout',{repeat:['x','y']});
}
cut('aurum_sapling',c=>c.use('composition/grove').sapling(47,'613014','d49729','ffda55'));
cut('fungyss',c=>wood(c).fungus());
tile('fungyss_block',c=>wood(c).spots());
tile('fungyss_block_inside',c=>c.use('rock')({color:'b4aec2',seed:77,depth:10,count:23}));
for(let i=0;i<7;i++)cut('golden_orchid_stage'+i,c=>wood(c).orchid(i));
cut('yellow_orchid',c=>wood(c).orchid(6,true));
cut('nipa',c=>wood(c).palm());

for(let tier=1;tier<=5;tier++) {
  const base='hephaestus_forge/tier_'+tier+'/';
  for(const part of ['bottom','side','cloth_side','side_layer','top','top_layer']) {
    if(part==='cloth_side'&&tier===1)continue;
    if(part.endsWith('_layer')&&tier>=4) {
      loop(base+part,2,{interpolate:true,frametime:18},(c,i)=>forge(c).forge(tier,part,i));
    } else map(base+part,c=>forge(c).forge(tier,part));
  }
}
for(const fire of ['enchanted_fire','fire','soul_fire']) {
  const prefix='clibano/'+fire+'/clibano_';
  loop(prefix+'center_front',8,{interpolate:true,frametime:2},(c,i)=>forge(c).furnace(fire,i));
  loop(prefix+'side',5,{interpolate:true,frametime:6},(c,i)=>forge(c).channel(fire,i));
}
add('clibano/clibano_center_front_off',c=>forge(c).furnace(null,0));
add('clibano/clibano_center_side',c=>forge(c).center(false));
add('clibano/clibano_center_top',c=>forge(c).center(true));
add('clibano/clibano_corner',c=>forge(c).corner());
add('clibano/clibano_side_off',c=>forge(c).channel(null,0));
for(const enchanted of [false,true]) {
  for(const stage of ['lower','upper','middle','top']) {
    const base='obelisk/'+(enchanted?'corrupted_':'')+'arcane_crystal_obelisk_';
    map(base+stage,c=>forge(c).spire(enchanted,stage));
  }
  const key='pedestal/'+(enchanted?'magnetized_':'')+'darkstone_pedestal';
  map(key,c=>forge(c).pedestal(enchanted));
  map(key+'_top',c=>forge(c).pedestal(enchanted,true));
}
map('pedestal/pedestal_bottom',c=>c.use('core').move(8,8,c.use('pilot/monument').slab(112,112,'252634',22,9)+
  stone(c).frame(12,12,88,88,'353740',6,-27)));
map('obelisk_lower',c=>forge(c).socket());
add('obelisk_base',c=>stone(c).carved('altar')+c.use('hardware').corners('ecb646',6,9));
add('black_hole',c=>c.use('surface').fill('07040b'));
for(let i=0;i<3;i++)map('black_hole_aura_'+i,c=>({
  body:c.use('core').group('scale(2)',forge(c).aura(i)),w:256,h:256}));
for(const top of [false,true])loop('whirlwind_'+(top?'top':'side'),top?6:16,
  {interpolate:true,frametime:1},(c,i)=>forge(c).whirlwind(top,i));

for(const [name,color] of [['deorum','ce8c29'],['runic','999bbb'],['dark_runic','4a374c']]) {
  cut(name+'_glass',c=>relic(c).glass(color,name==='deorum'));
  map(name+'_glass_pane_top',c=>c.use('hardware').tube(56,0,16,128,color,20));
}
map('deorum_chain',c=>relic(c).chain());
for(const soul of [false,true])loop('deorum_'+(soul?'soul_':'')+'lantern',3,{frametime:8},
  (c,i)=>relic(c).lantern(soul,i));
for(const part of ['top','bottom','side'])map('utrem_jar/utrem_jar_'+part,c=>relic(c).jar(part));
map('mortar',c=>relic(c).mortar());
for(const top of [true,false])map('arcane_dragon_egg_'+(top?'top':'side'),c=>relic(c).egg(top));
for(const part of ['back','bottom','front','side','top','inside','research_desk_back','research_desk_side']) {
  map('desk/'+(part.startsWith('research')?'':'desk_')+part,c=>relic(c).desk(part));
}
for(const part of ['inside','front','back','side'])map('forbiddenomicon/forbiddenomicon_'+part,
  c=>relic(c).bookEnd(part));
for(const variant of ['','aurealic','eternal','cracked','fragmented','fading']) {
  map('obsidian_skull/'+(variant?variant+'_':'')+'obsidian_skull',c=>relic(c).skull(variant));
}
loop('quantum_core',2,{interpolate:true,frametime:14},(c,i)=>{
  const {move}=c.use('core'),{quantum}=relic(c);
  return quantum(0,!!i)+move(64,0,quantum(1,false))+move(0,64,quantum(2,!!i));
});
loop('quantum_injector',5,{frametime:6,interpolate:true,
  frames:[0,0,0,1,1,0,0,0,0,0,2,2,0,0,0,0,0,3,3,0,0,0,0,0,4,4,0,0]},(c,i)=>{
  let body='';
  for(let j=0;j<4;j++)body+=c.use('core').move(j%2*64,(j>>1)*64,relic(c).quantum(j,i===j+1));
  return body;
});
extra('entity/forbiddenomicon',c=>relic(c).book());
extra('entity/lost_soul/lost_soul',c=>relic(c).soul());
extra('entity/quantum_injector',c=>relic(c).injector(false));
extra('entity/quantum_injector_layer',c=>relic(c).injector(true));
for(const name of ['inner/union','outer/pure','inner/origin','outer/pactum','valid_ritual_indicator']) {
  extra('effect/magic_circle/'+name,c=>forge(c).circle(name));
}

'use strict';
const source=require('./model-inputs.json');
const collection=require('../../Workshop/blocks/collection.cjs');
const animate=require('./motion.cjs');
const auxiliary=require('./auxiliary.cjs');
const marks={
  animal_independence_selector_side:['bubble'],animal_resource_harvester_side:['question'],
  animal_stock_increaser_side:['heart'],block_destroyer_side:['flask'],block_placer_side:['funnel'],
  crop_recolector_side:['shovel'],enchantment_aplicator_side:['mine'],enchantment_invoker_side:['rod'],
  fluid_collector_side:['pin'],fluid_placer_side:['water'],fluid_pump_side:['funnel'],
  ore_processor_side:['funnel'],plant_fertilizer_side:['seed'],plant_interactor_side:['arrow'],
  plant_sower_side:['seed',180],potion_enervator_side:['flask'],sewage_composter_side:['arrow',180],
  water_resources_collector_side:['water'],wither_builder_side:['cauldron']
};
const stations={
  crimed:'963745',culinary:'c08b35',death:'613957',disenchantment:'539339',ender:'397d7a',explosive:'cf3335',
  frosty:'94cdea',furnace:'ca7736',halitosis:'dd55ad',magmatic:'f04033',meatallurgic:'cd776c',
  netherstar:'4d7977',pink:'bd68a2',potion:'5156ae',rocket:'a32736',slimey:'71be42'
};
const displays={
  biofuel_generator_side:'8653bd',bioreactor_side:'643493',dissolution_chamber_front:'9eceee',
  enchantment_aplicator_front:'4d4e52',enchantment_extractor_front:'776f78',enchantment_extractor_side:'605954',
  enchantment_invoker_front:'8cd9c9',fluid_collector_front:'81a4cc',fluid_placer_front:'677496',
  latex_processing_unit_front:'87789e',potion_enervator_front:'c2495d',spores_recreator_front:'ce494e',
  stasis_chamber_side:'5487bd'
};
function design(ctx,key) {
  const {rectangle,move,shade,bevel,polygon,turn,spiral}=ctx.use('core');
  const {bolt,strap,tube,disk}=ctx.use('hardware');
  const {lamp,terminal,skin,cap,ring,marked,back,window,lip,slots,grilles,scale,stamp,
    porcelain,slate,rubber,iron,colors}=ctx.use('composition/workcase');
  const {prism}=ctx.use('pilot/flux');
  const {grate,rotor}=ctx.use('pilot/machining');
  if(key.startsWith('generators/')) {
    const part=key.slice(11),face=part.startsWith('generator_front_');
    const kind=part.replace(/^generator_(front|side)_?/,'');
    const c=kind?stations[kind]:slate;
    if(!c)throw Error('Unclassified generator '+part);
    if(!face)return skin(c)+scale(22,13,84,77,stamp('power','939daa'));
    const body=terminal(c);
    return kind==='rocket'?body+scale(42,52,44,42,stamp('arrow','ede2e3')):body;
  }
  if(key.startsWith('base/')) {
    const [type,part]=key.slice(5).split('/');
    if(!part) {
      if(type==='side')return skin();
      if(type==='bottom')return cap(slate)+bevel(18,18,92,92,5,6,'46474f',-22);
      if(type==='top')return cap();
      if(type==='bottom_pity')return back()+grate(13,14,102,100,6);
      if(type==='side_pity')return grilles(5,slate,true);
      if(type==='top_pity')return cap(slate)+slots(5,i=>strap(10,14+21*i,108,16,'4e4d54',25));
    }
    if(type==='pity') {
      let timber=ctx.tile('oak',{color:'98733d',boards:4,grain:2})+ctx.use('composition/openings').frame('a57a3e');
      if(part==='side')return timber+window(21,36,86,56,iron)+bolt(64,64,13,slate);
      return timber+disk(64,64,34,iron,8,part==='top'?29:-31)+bolt(64,64,16,slate);
    }
    if(type==='simple') {
      if(part==='side')return grilles(3,iron,true);
      return cap(slate)+bevel(23,23,82,82,4,6,iron,-34)+disk(64,64,29,rubber,8,27);
    }
    if(type==='advanced') {
      if(part==='side')return cap(iron)+ctx.use('composition/openings').brace('51535e',false);
      return grilles(5,'b6bac2');
    }
    if(type==='supreme') {
      if(part==='side'||part==='side_alt')return back()+window(4,26,120,78,'cad5e2')+
        (part==='side_alt'?slots(3,i=>tube(27+i*32,32,10,64,iron,23)):'');
      return cap(iron)+window(23,23,82,82,'c4c9d2')+strap(30,58,68,11,'a8aeb5',24);
    }
    throw Error('No casing for '+key);
  }
  if(key.includes('black_hole_')||key.startsWith('transporters/')||key.startsWith('conveyor_')||
    ['mycelial','mycelial_clean','dark_glass','dark_glass_ctm','pink_slime_block','nose','catears'].includes(key)) {
    return auxiliary(ctx,key);
  }
  if(marks[key])return marked(...marks[key]);
  if(displays[key]) {
    const ink=displays[key],chamber=key==='dissolution_chamber_front';
    let body=skin()+window(15,29,98,43,ink);
    if(chamber)return body+slots(2,i=>tube(37+i*43,35,12,31,'daeaf0',31));
    if(key.includes('enchantment'))body+=strap(42,75,44,8,'d5d6df',26);
    if(key==='spores_recreator_front')return body+slots(3,i=>disk(38+26*i,50,7,'fff1b4',5));
    return body+slots(5,i=>strap(27+16*i,37,7,28,shade(ink,i%2?17:-18),23));
  }
  const worktop=(color,mode='port')=>{
    const base=cap();
    if(mode==='window')return base+window(19,19,90,90,color);
    if(mode==='port')return base+ring(45,slate)+prism(64,64,29,color,8);
    return base+bevel(23,23,82,82,5,6,slate,-33)+rotor(64,64,32,0.2)+bolt(64,64,13,color);
  };
  const sidePort=(c,lit=false)=>back()+window(15,12,98,90,c)+
    (lit?lamp(64,114,'ce4945'):strap(28,103,72,12,iron,25));
  switch(key) {
    case 'biofuel_generator_top':return worktop('7e449b','fan');
    case 'bioreactor_top':return worktop('592778','window')+spiral(64,64,31,31,1.7,8,'9657bc');
    case 'dye_mixer_top':return worktop('536a78','fan');
    case 'enchantment_aplicator_top':return cap()+bevel(18,31,92,66,5,5,iron,-31)+strap(35,60,58,8,'6b6176',20);
    case 'enchantment_extractor_top':return worktop('526674','fan');
    case 'enchantment_invoker_top':return worktop('a2203f','window')+prism(64,64,33,'cc2b57');
    case 'enchantment_refiner_top':return worktop('482151','window')+spiral(64,64,31,31,1.7,8,'b275e4');
    case 'fluid_crafter_side':return skin()+window(23,17,82,69,'49648f');
    case 'fluid_crafter_top':return worktop('375f99','window');
    case 'fluid_laser_base_side':return sidePort('3c434e')+tube(23,40,12,47,'77c5df',28)+
      tube(93,40,12,47,'77c5df',28);
    case 'fluiddictionary_side':return skin()+slots(2,i=>window(17+i*49,24,43,55,'bcd5c7'));
    case 'hydrator_side':return sidePort('436d3a',true)+scale(30,20,68,64,stamp('water','80cde4'));
    case 'hydroponic_bed_side':return sidePort('2e613c',true)+scale(26,20,76,72,stamp('seed','98c05c'));
    case 'hydroponic_bed_top':return cap()+lip(11,11,106,106,iron)+ctx.use('surface').compose({
      body:scale(17,17,94,94,ctx.use('soil')({color:'674028',roots:2})),mask:'M17 17H111V111H17Z'});
    case 'infinity_charger_side':return skin()+window(41,8,46,82,'9b1722')+tube(54,17,20,65,'df313a',24);
    case 'item_splitter':return skin()+scale(21,13,86,75,stamp('funnel'))+slots(2,i=>bolt(28+72*i,80,5,slate));
    case 'laser_base_bottom':return sidePort('312f32')+disk(64,56,32,rubber,7,-20)+
      lamp(12,59,'dd373c')+lamp(116,59,'dd373c');
    case 'laser_base_side':return sidePort('1b1c23')+lamp(29,109,'e56944')+lamp(99,109,'43bccc');
    case 'laser_base_top':return worktop('181820');
    case 'laser_drill_bottom':return sidePort('312d38')+bolt(64,54,22,slate)+lamp(12,59,'bc3447');
    case 'laser_drill_front':return sidePort('251f27',true)+disk(64,54,35,rubber,8)+prism(64,54,19,'544658',8);
    case 'laser_drill_top':return worktop('65c3e2','fan');
    case 'lava_fabricator_side':return skin()+window(29,14,70,74,'b74d1d')+prism(64,49,23,'ff9936');
    case 'lava_fabricator_top':return worktop('db6123','window')+prism(64,64,24,'f68721');
    case 'mechanical_dirt_side':return skin('483149')+strap(0,8,128,30,'49355d',30)+
      slots(4,i=>move(i*30,35,polygon([[2,0],[24,0],[17,6+i*4]],'30223e')));
    case 'mechanical_dirt_top':return ctx.use('soil')({color:'452c62',count:21,depth:22});
    case 'mob_detector_side':return skin()+slots(3,i=>tube(31+26*i,41,14,28,'8c97ac',25));
    case 'mob_duplicator_side':return skin()+window(25,4,78,43,'274e70')+slots(3,i=>bolt(40+24*i,26,5,slate));
    case 'mob_duplicator_top':return back()+ring(55,'594073')+spiral(64,64,45,45,2.7,9,'61769a');
    case 'mob_slaughter_factory_side':return marked('mine',0,'736a6f');
    case 'ore_washer':return skin()+window(16,14,96,77,'ded5bd')+tube(58,18,12,68,iron,22);
    case 'oredictionary_converter_side':return back()+window(15,25,98,70,'3d322a')+strap(29,53,70,17,'ffaa00',28);
    case 'oredictionary_converter_top':return worktop('886921','window')+grate(27,27,74,74,3,true);
    case 'petrified_fuel_generator_front':return terminal('d26221')+grate(22,26,84,34,4,true);
    case 'pitiful_fuel_generator_front':return ctx.tile('oak')+grate(15,19,98,80,4,true);
    case 'plant_sower_top':return cap()+scale(20,20,88,88,stamp('seed'));
    case 'potion_enervator_back':return back()+ring(54,iron)+disk(64,64,36,rubber,8)+
      slots(6,i=>turn(60*i,bolt(64,18,7,['cc5650','eac640','75c755','5595f1','ba68d8','e8b335'][i])));
    case 'protein_generator_side':return terminal('bd4041')+grate(28,26,72,25,4);
    case 'protein_generator_top':return worktop('8f3b43','fan');
    case 'proteinreactor_side':return skin('be4948')+grate(17,32,94,34,6);
    case 'proteinreactor_top':return worktop('912435','window');
    case 'resourceful_furnace_front':return skin()+grate(16,10,96,48,6)+window(15,60,98,46,'f58824')+
      slots(3,i=>prism(41+23*i,84,11,'ffe777'));
    case 'sewer_side':return skin()+scale(16,15,96,82,stamp('funnel','634934'));
    case 'sewer_top':return cap()+window(12,12,104,104,'49382a')+slots(3,i=>strap(19,30+29*i,90,12,'81634b',33));
    case 'simulated_hydroponic_bed_side':return sidePort('288c7e')+scale(19,17,90,76,stamp('seed','48d7b5'));
    case 'sludge_refiner_side':return skin()+strap(16,28,96,15,'63412d',24)+scale(21,30,86,55,stamp('funnel'));
    case 'sludge_refiner_top':return worktop('826440','fan');
    case 'spores_recreator_top':return worktop('b22638','window')+slots(3,i=>disk(43+20*i,65,8,'f3e1bb',5));
    case 'villager_trade_exchanger_front':return back('805745')+bevel(23,6,82,59,1,5,'b7896d')+
      slots(2,i=>window(19+50*i,68,40,27,'759459'))+strap(17,59,94,12,'412f2a',22);
    case 'water_condensator_side':return sidePort('1b242f')+scale(30,23,68,61,stamp('water','496671'));
    case 'water_condensator_top':return worktop('233140','window')+disk(64,64,21,'e3f1f1',6);
    case 'wither_builder_top':return cap()+window(13,15,102,99,'38291e')+grate(23,30,82,68,3);
    default:throw Error('Unknown station '+key);
  }
}
module.exports=collection(source,face=>{
  for(const key of source.keys) {
    let alpha='opaque';
    if(key.startsWith('conveyor_')&&key!=='conveyor_black')alpha='cutout';
    if(['black_hole_tank_side_overlay','nose','transporters/particle'].includes(key))alpha='cutout';
    if(key.startsWith('dark_glass')||key.startsWith('fluids/milk_')||key==='pink_slime_block'||
      key==='mycelial_clean')alpha='translucent';
    const timing=source.motion[key];
    face(key,alpha,(ctx,i,t)=>timing?animate(ctx,key,i,t):design(ctx,key));
  }
});

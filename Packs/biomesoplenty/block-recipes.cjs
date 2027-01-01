'use strict';
const {hardwood,log,joinery}=require('./wood.cjs');
const {trees,crown,sapling}=require('./canopy.cjs');
const {field,bloom,tall,scrub}=require('./flora.cjs');
const {timings,creature,strands,animate}=require('./grotto.cjs');
const terrain=require('./terrain.cjs');
const entries=[];
function add(name,draw,alpha='cutout') {
  entries.push({key:'block/'+name,composition:true,draw,alpha});
}
function names(list,renderer,alpha) {
  for(const n of list.split(/\s+/))add(n,ctx=>renderer(ctx,n),alpha);
}

for(const species of Object.keys(hardwood)) {
  for(const part of ['log','log_top','planks','stripped_log','stripped_log_top']) {
    const name=part.startsWith('stripped')?part.replace('stripped_', 'stripped_'+species+'_'):species+'_'+part;
    add(name,ctx=>log(ctx,species,part),'opaque');
  }
  for(const part of ['door_top','door_bottom','trapdoor']) {
    const opaque=['maple','fir','empyreal','redwood','pine'].includes(species)||
      (species==='hellbark'&&part==='door_bottom');
    add(species+'_'+part,ctx=>joinery(ctx,species,part),opaque?'opaque':species==='magic'?'translucent':'cutout');
  }
}
add('pine_log_knot',ctx=>log(ctx,'pine','log_knot'),'opaque');
add('umbran_log_holes',ctx=>log(ctx,'umbran','log_holes'),'opaque');
for(const species of 'dead fir hellbark jacaranda magic mahogany palm redwood umbran willow'.split(' ')) {
  for(const style of ['standard_track','standard_track_mip','portal_track','portal_track_mip',
    'standard_track_crossing']) {
    add('track/'+species+'/'+style+'_'+species,({use})=>use('legacy/tracks')(hardwood[species][1],style,species),
      style.endsWith('crossing')?'opaque':'cutout');
  }
}
for(const species of Object.keys(trees)) {
  add(species+'_sapling',ctx=>sapling(ctx,species));
  const extras={flowering_oak:['leaves_overlay'],pine:['leaves_overlay'],magic:['leaves_alt'],
    willow:['leaves_mossy','leaves_mossy_overlay']};
  const parts=species.endsWith('_maple')?['leaf_pile']:extras[species]||[];
  for(const part of ['leaves',...parts])add(species+'_'+part,ctx=>crown(ctx,species,part));
}

for(const species of ['tall_lavender','tall_white_lavender','blue_hydrangea','goldenrod','icy_iris','barley',
  'sea_oats','cattail','reed','brimstone_cluster']) {
  for(const half of ['top','bottom']) {
    add(species+'_'+half,ctx=>tall(ctx,species,half));
    if(species==='barley')add(species+'_'+half+'_alt',ctx=>tall(ctx,species,half,true));
  }
}
names('rose orange_cosmos burning_blossom pink_daffodil pink_daffodil_petals pink_hibiscus glowflower wilted_lily '+
  'glowshroom toadstool sprout potted_sprout potted_glowshroom potted_lavender potted_white_lavender '+
  'endbloom potted_endbloom lavender lavender_alt white_lavender white_lavender_alt violet potted_violet',bloom);
names('clover clover_stem huge_clover_petal huge_clover_stem huge_clover_stem_back wildflower wildflower_stem '+
  'white_petals white_petals_stem waterlily_inner waterlily_outer huge_lily_pad_north_east '+
  'huge_lily_pad_north_west huge_lily_pad_south_east huge_lily_pad_south_west',field);
names('bush bramble_leaves bramble_thorns dead_branch tiny_cactus tiny_cactus_alt tundra_shrub tundra_shrub_red '+
  'dune_grass desert_grass dead_grass high_grass high_grass_plant spanish_moss spanish_moss_plant enderphyte '+
  'brimstone_bud blackstone_bulb blackstone_spines lumaloop lumaloop_lit lumaloop_plant lumaloop_plant_lit '+
  'waterlily_stem willow_vine',scrub);

for(const color of ['black','white','orange']) {
  for(const surface of ['sand','sandstone','sandstone_top','sandstone_bottom']) {
    add(color+'_'+surface,ctx=>terrain(ctx,color+'_'+surface),'opaque');
  }
  for(const finish of ['cut','chiseled']) {
    add(finish+'_'+color+'_sandstone',ctx=>terrain(ctx,finish+'_'+color+'_sandstone'),'opaque');
  }
}
for(const suffix of ['','_2','_3','_4','_5']) {
  for(const type of ['thermal_calcite','thermal_calcite_vent'])add(type+suffix,ctx=>terrain(ctx,type+suffix),'opaque');
}
names('algal_end_stone algal_end_stone_side bramble brimstone brimstone_bricks brimstone_fumarole_side '+
  'chiseled_brimstone_bricks dried_salt glowshroom_block glowshroom_block_inside glowing_moss_block '+
  'mossy_black_sand mossy_black_sand_top origin_grass_block_side origin_grass_block_snow origin_grass_block_top '+
  'rose_quartz_block thermal_calcite_inventory toadstool_block',terrain,'opaque');
names('brimstone_fumarole rose_quartz_cluster large_rose_quartz_bud medium_rose_quartz_bud '+
  'small_rose_quartz_bud mossy_black_sand_side',terrain);
names('null_block liquid_null_underwater blood_underwater',creature,'opaque');
names('null_overlay null_overlay_alt null_plant null_plant_alt barnacles spider_egg_side spider_egg_top '+
  'spider_egg_bottom eyebulb_top_closed eyebulb_bottom_closed',creature);
names('wispjelly',creature,'translucent');
for(const name of Object.keys(timings)) {
  const alpha=/eyebulb|hair|pus/.test(name)?'cutout':name.startsWith('blood')?'translucent':'opaque';
  add(name,ctx=>animate(ctx,name),alpha);
}
names('glowworm_silk glowworm_silk_strand flesh_tendons flesh_tendons_alt flesh_tendons_strand '+
  'flesh_tendons_strand_alt hanging_cobweb hanging_cobweb_strand hanging_cobweb_single hanging_cobweb_strand_single '+
  'hanging_cobweb_broken hanging_cobweb_strand_broken stringy_cobweb stringy_cobweb_top stringy_cobweb_bottom '+
  'stringy_cobweb_alt webbing',strands);
module.exports=entries;

'use strict';
const keys=require('../../Backlog/wave2g.json').chipped;
const windows=require('./windows.json');
const cutouts=new Set(('pointed_dripstone lily_pad iron_bars nether_sprouts brown_mushroom crimson_fungus '+
  'crimson_roots mangrove_roots red_mushroom warped_fungus glass_pane vine ladder redstone_torch torch '+
  'warped_roots workbench glass').split(' '));
const clearPane='block/glass/ctm/clear_leaded_glass_ctm/0';
// The direct ice carvings use alpha 191. Athena's cells and all five giant/pillar particles are solid.
function clearIce(key) {
  return key.startsWith('block/ice/')&&!key.includes('/ctm/')&&
    !/\/(massive_ice_bricks|(simple|curly|fine|ornate)_ice_pillar)$/.test(key);
}
function coverage(key) {
  const material=key.split('/')[1];
  if(key===clearPane) return 'blank';
  if(clearIce(key))return 'translucent';
  if(material.endsWith('_leaves')||cutouts.has(material)) return 'cutout';
  if(windows[key]) return windows[key].length?'cutout':'mapped';
  if(material.endsWith('_stained_glass')) return 'translucent';
  if(isLantern(material))return 'cutout';
  if(material==='cobweb')return 'mapped';
  return 'opaque';
}

const benches=require('./workbench-uv.json');
const light=new Set(require('./lights.json'));
const masonry=new Set((
  'amethyst_block ancient_debris andesite basalt blackstone blue_ice borderless_bricks bricks '+
  'calcite clay coal_block cobblestone crying_obsidian dark_prismarine deepslate diorite dirt '+
  'dripstone_block end_stone gilded_blackstone granite ice lapis_block lodestone magma_block '+
  'mossy_cobblestone mossy_stone_bricks mud mud_bricks nether_bricks netherrack obsidian '+
  'packed_ice packed_mud prismarine purpur_block quartz_block raw_copper_block raw_gold_block '+
  'raw_iron_block red_nether_bricks red_sandstone redstone_block sandstone smooth_stone '+
  'snow_block stone tuff').split(' '));
const details=new Set((
  'acacia_leaves alchemy_book birch_leaves bone_block brown_mushroom_block carved_pumpkin '+
  'chisel cobweb dark_oak_leaves diamond_block dried_kelp_block emerald_block glowstone '+
  'gold_block gravel hay_block iron_bars iron_block jack_o_lantern jungle_leaves ladder '+
  'lantern melon moss_block multimeter mushroom_stem needles nether_wart_block netherite_block '+
  'oak_leaves ochre_froglight pearlescent_froglight pointed_dripstone pumpkin '+
  'red_mushroom_block redstone_lamp redstone_torch sand saw sea_lantern shroomlight '+
  'soul_lantern soul_sand sponge spruce_leaves torch verdant_froglight vine warped_wart_block '+
  'watering_can waxed_copper_block waxed_exposed_copper waxed_oxidized_copper '+
  'waxed_weathered_copper').split(' '));


// Groups are the nonempty UV islands of each bench model, in workbench-uv.json order.
// Flat crossed sprites use the same tile as their second plane and keep the area around the prop transparent.
const benchesByRole={
  alchemy_bench:['8b3029',{
    timber:[0,1],cloth:[2],fringe:[3,4,12],apron:[5,11],feather:[6],book:[7],
    cover:[8,9,10,15,16,18],post:[13,14],pot:[17],potTop:[19],page:[20,22,23,24,25],beam:[21]
  }],
  botanist_workbench:['75462e',{
    timber:[0,1],herbal:[2],herbalEdge:[3],apron:[4,5,7,13],flower:[6],bloom:[8],leafBook:[9],cover:[24],
    pot:[10,14,16,18,25,26,31,32,33,35,36,38,40,43],potTop:[11,12,15,19,37],beam:[17,20],
    tincture:[21,22,23,29,39,41,42],page:[28,34],brass:[27,30]
  }],
  glassblower:['9b5631',{
    brick:[0,3,4,10,11],kiln:[1,8],timber:[2,5],hammer:[6],kilnTop:[7,9],
    brace:[12,13],apron:[14,15],post:[16,17],beam:[18]
  }],
  mason_table:['694c3b',{
    brace:[0,5],steel:[1,2,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,29,31],
    mould:[3,4],hammer:[6],beam:[7,8,9],post:[26,27],brass:[28,30,32,33,34,35]
  }],
  loom_table:['ba8e5b',{
    threadEnd:[0],timber:[1,2,3,4,5],thread:[6],post:[7,8,10,11,12,13,14,15],
    sash:[9],spool:[18,19],beam:[16,17,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35],unused:[36]
  }],
  carpenters_table:['936138',{
    shelf:[0],timber:[1,2],apron:[3,4,6,7,9,10],hammer:[5],saw:[8],
    beam:[11,12,13,16,17,18,19],post:[14,15]
  }],
  tinkering_table:['906038',{
    timber:[0,2,9,10,11,14],steel:[1,3,5,6,7,8,12,15,16,17,25,26],inlay:[4],
    beam:[13,18,23,29,30],candle:[19,20,21,22,24],flame:[27],brass:[28,31,32,33,34]
  }]
};
function workbench(use,name) {
  const [color,roles]=benchesByRole[name];
  return use('decor/bench')(benches[name],roles,color);
}

const isLantern=type=>/^(special_)?(soul_)?lantern$/.test(type);
const shades={blue:'36529c',golden:'ddad33',dark_blue:'2d3981',red:'bc353d',white:'e2ddd9',
  purple:'993bb5',green:'4a7c3f',lime:'a6c84e',gray:'787578',yellow:'e8b139',orange:'d86d2a'};
// The hanging parent samples both lid and chain from a pane, and its north pane has
// only two zero-area side faces. Keep the source dimensions and isolate these four bindings.
function hangingCage(key) {
  const lantern='chipped:'+key;
  const face=uv=>({texture:'#lantern',uv});
  const sides=uv=>Object.fromEntries(['north','east','south','west'].map(direction=>[direction,face(uv)]));
  const cap=y=>({from:[5,y,5],to:[11,y+1,11],faces:{
    ...sides([0,12,6,13]),up:face([0,10,6,16]),down:face([0,10,6,16])
  }});
  const panel=face([0,0,6,10]),link=face([11,1,15,4]);
  const rotation={axis:'y',angle:-45,origin:[0,0,0]};
  const elements=[
    cap(2),cap(13),
    {from:[7,3,7],to:[9,10,9],faces:{...sides([7,3,9,10]),up:face([7,3,9,5])}},
    ...[5,11].map(x=>({from:[x,3,5],to:[x,13,11],faces:{east:panel,west:panel}})),
    ...[5,11].map(z=>({from:[5,3,z],to:[11,13,z],faces:{north:panel,south:panel}})),
    {from:[9.5,14,0],to:[13.5,17,0],rotation,faces:{north:link,south:link}},
    {from:[11.5,14,-2],to:[11.5,17,2],rotation,faces:{east:link,west:link}}
  ];
  return {textures:{lantern,particle:lantern},render_type:'minecraft:cutout',elements};
}
function lamp(use,key,material,name) {
  const light=use('decor/lantern');
  const tint=shades[name.startsWith('dark_blue')?'dark_blue':name.split('_')[name.startsWith('small_')?1:0]];
  const {animation,frameCount}=timeline(key);
  const frame=index=>light(name,{soul:material.includes('soul'),specialAtlas:material.startsWith('special'),
    tint,frame:index});
  const cages=['ender_lantern','yellow_tube_lantern','blue_tube_soul_lantern','wrought_iron_lantern'];
  const binding=cages.includes(name)?{models:{[name+'_hanging']:hangingCage(key)}}:{};
  if(!animation)return {body:frame(0),...binding};
  const body=Array.from({length:frameCount},(_,i)=>use('core').move(0,128*i,frame(i))).join('');
  return {body,h:128*frameCount,mcmeta:{animation},...binding};
}

const fixtures=new Set(require('./craft.json'));
const crops=new Set(require('./harvest.json'));
const plants=new Set(require('./garden.json'));
let motifs;
function createMotifs(shared,column,textile,organic) {
  return {
    enamel:material=>shared.match(shared.dyes,material)?shared.color(shared.dyes,material)[3]:'a45f45',
    stems:require('./stems.cjs')(shared),
    plant:require('./garden.cjs')(shared),
    crop:require('./harvest.cjs')(shared),
    fixture:require('./craft.cjs')(shared),
    timber:require('./joinery.cjs')(shared),
    stone:require('./masonry.cjs')({...shared,column}),
    detail:require('./details.cjs')(shared),
    decorative:require('./decor.cjs')({...shared,
      drape:m=>textile({color:m[3],fabric:'drape',density:7,depth:12}),
      canvas:(m,density=8)=>textile({color:m[3],fabric:'canvas',density,depth:18}),
      scales:m=>organic({color:m[3],tissue:'scales',density:5,depth:12})
    })
  };
}
function drawFace(forms,key,material,name,style,index) {
  if(material==='cobweb')return forms.fixture(material,name,false);
  if(plants.has(key))return forms.plant(material,name);
  if(name.startsWith('slight_smile_')||material.endsWith('_mushroom_block')||material==='moss_block') {
    return forms.crop(material,name);
  }
  if(material==='mushroom_stem'||crops.has(key))return forms.crop(material,name);
  const draw=masonry.has(material)?forms.stone:details.has(material)?forms.detail:
    /(_log|_stem|_planks|barrel|bookshelf)$/.test(material)?forms.timber:
    /(concrete|terracotta|glass|glass_pane|wool)$/.test(material)?forms.decorative:null;
  if(!draw)throw Error('No component family for '+key);
  const face=draw(material,style,index,false,name);
  return fixtures.has(key)?forms.fixture(material,name,false,face):face;
}

const aggregate={
  andesite:'85848b',dirty:'78604d',dusty:'97877c',orange:'bd7043',rought:'706873',sandy:'b49a75',sifted:'938e8a'
};
const sand={
  ash:'736f71',coarse:'daba83',desert:'edce90',kelp:'abab64',lush_red:'ae5b37',overgrown:'b2a76d',
  pearl:'ede0bc',soft:'fae6a9',tar:'534137',wet_red:'ac492b',wet:'b59062',white:'f2e9e0'
};
function grit(use,material,name) {
  const gravel=material==='gravel';
  const kind=name.slice(0,-material.length-1);
  const color=(gravel?aggregate:sand)[kind];
  if(!color)throw Error('Missing aggregate '+name);
  return use('granular')(gravel?{color,stones:kind==='sifted'?68:kind==='rought'?34:49,
    depth:18,segmented:true,grit:0,seed:17}:{color,depth:kind==='soft'?8:13,grit:kind==='coarse'?8:0,
    bend:kind==='wet'?.52:.94,bands:kind==='wet_red'?5:4});
}

function render({use},key) {
  if(key.startsWith('block/workbench/')) return workbench(use,key.split('/')[2]);
  if(key==='block/crimson_roots/flowered_crimson_roots') {
    return use('vegetation')({color:'972349',bloom:'e54636',heart:'ffb436',petals:5});
  }
  if(key==='block/nether_sprouts/high_nether_sprouts') {
    return use('vegetation')({plant:'grass',color:'309995',density:8});
  }
  if(key===clearPane) return use('core').rectangle(0,0,128,128,'ffffff',0);
  const [,material,part,pattern,slot]=key.split('/');
  const name=pattern||part;
  if(material.endsWith('torch'))return require('./torches.cjs')(use,key);
  const style=name.replace(material,'X').replace(/_ctm$/,'');
  const index=slot===undefined?-1:Number(slot);
  if(name==='bulby_sponge')return use('organic')({tissue:'flesh',color:'daba4e',accent:'755a2a',density:6});
  if(name.startsWith('bubbling_')&&material.endsWith('wart_block')) {
    const warped=material.startsWith('warped');
    return use('organic')({tissue:'flesh',density:5,color:warped?'318279':'982232',accent:warped?'40bcbe':'cf3b46'});
  }
  if(name==='faded_soul_sand')return use('rock')({color:'73594e',depth:10,count:23,openPlanes:true});
  if(material==='redstone_lamp')return use('decor/signal')(name);
  if(material==='gravel'||material==='sand')return grit(use,material,name);
  if(isLantern(material))return lamp(use,key,material,name);
  if(material.endsWith('door')) {
    const trap=material.endsWith('_trapdoor');
    const species=material.replace(/_(trap)?door$/,'');
    return use('decor/door')(species,style.split('_X')[0],trap,!trap&&!name.endsWith('_top'),windows[key]);
  }
  const geo=use('decor/components');
  const column=use('decor/column');
  const shared=use('decor/geometry');
  motifs??=createMotifs(shared,column,use('textile'),use('organic'));
  if(material.endsWith('_wool')) {
    use('textile');
    if(style.includes('scaled'))use('organic');
  }
  if(light.has(key))return motifs.stems(name);
  const glazed=material.endsWith('glass');
  if(glazed&&style.endsWith('_pillar')) {
    const clear=material==='glass';
    return use('decor/column')(clear?'c7e6f0':motifs.enamel(material),style,index,{glass:true,clear});
  }
  if(material.endsWith('terracotta')&&['X_column','X_pillar'].includes(style)) {
    return use('decor/column')(motifs.enamel(material),style,index);
  }
  if(material.endsWith('concrete')&&style==='X_pillar') {
    return use('decor/column')(motifs.enamel(material),'concrete',index);
  }
  // Model coordinates for all six giant motifs. The actual texture files are the quadrant cells.
  const giant=index>=0&&!name.endsWith('_ctm')&&(
    /^(circular|starry|inscribed)_X$/.test(style)||/^(diamond_X_bricks|large_X_sigil|loreful_X)$/.test(style));
  const raw=drawFace(motifs,key,material,name,style,giant?-1:index);
  const base=giant?geo.fit(-128*(index%2),-128*Math.floor(index/2),256,256,raw):raw;
  if(clearIce(key)) {
    const backing=use('core').rectangle(0,0,128,128,'9cc8f3');
    return '<g opacity="'+191/255+'">'+backing+base+'</g>';
  }
  if(coverage(key)==='opaque'&&typeof base==='string') {
    return use('core').rectangle(0,0,128,128,'604c43')+base;
  }
  return base;
}

function timeline(key) {
  if(key==='block/lantern/burning_coal_lantern') return {frameCount:1,animation:{frametime:8}};
  if(!light.has(key)||key.startsWith('block/special_')) return {};
  if(key.includes('_stem/')) return {frameCount:5,animation:{interpolate:true,frametime:10}};
  return {frameCount:3,animation:{frametime:key.endsWith('/iron_bowl_lantern')?2:8}};
}

module.exports=keys.filter(key=>key.startsWith('block/')).map(key=>({
  key,alpha:coverage(key),draw:render,...timeline(key),
  ...(key.startsWith('block/redstone_lamp/')&&key.endsWith('_on')?
    {state:{other:key.slice(0,-3),regions:[[1,1,15,15]],allowOutside:true}}:{})
}));

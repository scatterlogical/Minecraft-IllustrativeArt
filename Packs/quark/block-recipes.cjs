'use strict';
const inputs=require('./model-inputs.json');
const collection=require('../../Workshop/blocks/collection.cjs');
const {construction}=require('./buildings.cjs');
const fixture=require('./fixtures.cjs');
const garden=require('./garden.cjs');
const potato=require('./potatoes.cjs');
const wood={ancient:'d6c5d1',azalea:'acb462',blossom:'8e443c'};
const bark={ancient:'89828e',azalea:'5c4329',blossom:'5a3028'};

function material(ctx,key,i) {
  const {rectangle,shade,bevel,turn,polygon,move}=ctx.use('core');
  const {slots,scale}=ctx.use('composition/workcase');
  const {strap,bolt,tube}=ctx.use('hardware');
  const {ladder}=ctx.use('composition/architectural');
  const {species,boards,frame}=ctx.use('composition/openings');
  const {hatch,shelf}=ctx.use('composition/grove');
  const kinds={...species,...wood,iron:'898a95'};
  if(key.startsWith('track/')) {
    const [,kind,name]=key.split('/');
    const style=name.slice(0,-kind.length-1);
    const sprite=ctx.use('legacy/tracks')(kinds[kind],style,kind);
    if(style==='portal_track_mip')sprite.body=rectangle(0,0,256,256,'ad7ec1',1/255)+sprite.body;
    if(style==='standard_track'||style==='portal_track') {
      sprite.body=rectangle(176,32,24,32,'56465f')+sprite.body;
      if(style==='portal_track')sprite.body+=tube(248,168,8,88,'a582b7',23);
    }
    return sprite;
  }
  if(key.startsWith('tiny_potato/'))return potato(ctx,key.split('/')[1]);
  const timber=key.match(/^(stripped_)?(.*)_(bookshelf|ladder|log|log_top|planks|trapdoor|door_top|door_bottom)$/);
  if(timber) {
    const [,stripped,kind,part]=timber;
    const c=kinds[kind],trim=kind==='ancient'?'89714c':'50424a';
    if(!c)throw Error(key);
    switch(part) {
      case 'bookshelf':return shelf(c,17);
      case 'ladder':return ladder(c,kind==='iron',kind);
      case 'log':return ctx.use('timber')({bark:!stripped,color:stripped?shade(c,-8):bark[kind],grain:3,
        boards:stripped?1:6,angle:90,depth:stripped?14:24});
      case 'log_top': {
        const end=ctx.use('timber')({color:c,endgrain:true,depth:21,seed:54});
        if(stripped)return end;
        const core=ctx.use('surface').compose({body:end,mask:'M0 0H128V128H0Z'});
        return bevel(0,0,128,128,0,6,bark[kind],22)+scale(9,9,110,110,core);
      }
      case 'planks':return ctx.tile('oak',{color:c,boards:4,grain:2});
      case 'trapdoor':return kind==='blossom'?boards(c)+frame(c)+bolt(103,64,8,trim):hatch(c,trim,kind==='ancient');
      case 'door_top':case 'door_bottom': {
        const style={ancient:'Gothic',azalea:'Glazed',blossom:'Lodge'}[kind];
        const pair=ctx.use('extension/furniture').door({color:c,boards:4,depth:24,style,seed:71,trim});
        return pair[part==='door_top'?0:1][0];
      }
    }
    throw Error(key);
  }
  if(key.includes('bamboo_post')) {
    const c=key.startsWith('stripped_')?'cfad64':'81973c';
    if(key.endsWith('connect'))return rectangle(0,0,128,128,c)+tube(48,0,32,128,c,25);
    return rectangle(0,0,128,128,c)+tube(0,0,32,128,c,27)+strap(0,39,32,10,shade(c,-12),23)+
      bevel(32,0,32,32,0,5,shade(c,20));
  }
  if(key.startsWith('bamboo_mat')) {
    const mat=rectangle(0,0,128,128,'855629')+slots(8,j=>tube(j*16,0,16,128,'cd9e59',25));
    if(key.endsWith('side'))return turn(90,mat);
    if(key.endsWith('borderless'))return mat;
    if(key.endsWith('full'))return mat+slots(3,j=>strap(0,14+j*46,128,6,'8b6439',20));
    return mat+frame('9a6b37',128,9);
  }
  if(key.startsWith('bonded_')) {
    const c={bonded_leather:'975035',bonded_rabbit_hide:'c7a181',bonded_ravager_hide:'554a48'}[key];
    if(!c)throw Error(key);
    return ctx.use('textile')({color:c,fabric:'leather',density:4,depth:17})+
      slots(8,i=>turn(45,strap(12+i*14,60,9,4,shade(c,48),17)));
  }
  if(/(_leaves|_sapling|_sack|_crate)/.test(key)||
    /^(potted\/|glow_shroom|chorus_|glow_lichen|cloud|cut_vine|cactus_|sugar_cane_|stick_|thatch)/.test(key)) {
    return garden(ctx,key);
  }
  if(/^(magnet_|crafter_|paper_|chute_|crate|ender_|pipe_|gold_bars|iron_rod|monster_box|mud_brick_lattice)/.test(key)||
    /^(dyed_item_frame|randomizer_|rope|trough_|blaze_lantern|duskbound_lantern|stone_(brick_)?lamp)/.test(key)||
    key.includes('_furnace_')||key==='grate')return fixture(ctx,key,i);
  return construction(ctx,key);
}
function coverage(k) {
  if(k.startsWith('track/')) {
    if(k.includes('portal_track_mip'))return 'translucent';
    return k.includes('crossing')?'opaque':'cutout';
  }
  if(/(_corundum$|_crystal_lamp|_framed_glass$)/.test(k)||
    ['cloud','dirty_glass','myalite_crystal'].includes(k))return 'translucent';
  if(inputs.masks[k]||k.includes('_on_overlay')||k.startsWith('potted/')||
    /(_cluster|_ladder|_leaves|_sapling)$/.test(k)||/^(chorus_weed|chorus_twist)/.test(k))return 'cutout';
  if(['ancient_door_top','ancient_door_bottom','azalea_door_top','azalea_door_bottom','ancient_trapdoor',
    'azalea_trapdoor','cut_vine','framed_glass','glow_lichen_growth','glow_shroom','glow_shroom_big',
    'glow_shroom_ring','glow_shroom_small','gold_bars','grate','monster_box','mud_brick_lattice','rope'].includes(k)) {
    return 'cutout';
  }
  return 'opaque';
}
module.exports=collection(inputs,face=>{
  for(const key of inputs.keys)face(key,coverage(key),(ctx,i)=>material(ctx,key,i));
});

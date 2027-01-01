'use strict';
const stones={
  andesite:'858689',blackstone:'332d36',blue_nether:'126569',calcite:'d5cfcb',cobblestone:'717172',
  diorite:'c1bcba',dirt:'7b5032',dripstone:'815b4c',granite:'a26452',jasper:'a14436',limestone:'cbbd91',
  myalite:'a49cba',shale:'344f58',tuff:'676b64',raw_copper:'ac724a',raw_gold:'eeb947',raw_iron:'ba9378',
  sandstone:'d7bd77',red_sandstone:'b35f2c',soul_sandstone:'5b4030',permafrost:'8ba4bc',mud:'6d473a',
  netherrack:'702d31',midori:'5b793a',iron:'a0a2ab'
};
const dyes={black:'29262e',blue:'34559f',brown:'744129',cyan:'19848c',gray:'54565c',green:'597329',
  light_blue:'5aa6c4',light_gray:'a29c98',lime:'77b734',magenta:'ad479d',orange:'d1752b',pink:'de86a4',
  purple:'74429b',red:'ae3730',white:'e9e4df',yellow:'e7af2b'};
const corundum={black:'414350',blue:'64c7e3',green:'73d557',indigo:'4964bc',orange:'de6b29',
  red:'cb4041',violet:'d74cb6',white:'cee0e0',yellow:'f2ca3d'};
function construction(ctx,key) {
  const {rectangle,shade,turn,bevel,move,polygon,wrap}=ctx.use('core');
  const {bolt,strap,tube,disk}=ctx.use('hardware');
  const {fill,compose}=ctx.use('surface');
  const {cap,slots}=ctx.use('composition/workcase');
  const {glow,gleam,prism,radial}=ctx.use('pilot/flux');
  const {pillar,shingles,cushion}=ctx.use('composition/architectural');
  const slab=(c,depth=26)=>fill(shade(c,-31))+bevel(0,0,128,128,0,6,c,depth)+
    polygon([[7,69],[89,6],[117,6],[7,90]],shade(c,8));
  const brick=(c,count=4)=>ctx.use('masonry')({color:c,mortar:shade(c,-48),depth:21,rows:count,
    columns:count/2,edge:4,corner:5,joint:2,variation:10});
  const panel=key.match(/^(.+)_(stool|shingles|framed_glass)$/);
  if(panel) {
    const c=dyes[panel[1]];
    if(!c)throw Error(key);
    if(panel[2]==='shingles')return shingles(c);
    if(panel[2]==='stool')return cushion(c,'835634');
    return rectangle(0,0,128,128,c,145/255)+ctx.use('glass')({trim:shade(c,-32),width:6,glazing:'leaded'});
  }
  const gem=key.match(/^([a-z]+)_(corundum|corundum_cluster|crystal_lamp|crystal_lamp_on)$/);
  if(gem) {
    const c=corundum[gem[1]];
    if(!c)throw Error(key);
    if(gem[2]==='corundum_cluster')return ctx.use('crystal')({color:c,glint:shade(c,64),count:3});
    if(gem[2]==='corundum')return compose({opacity:204/255,body:fill(shade(c,-35))+
      slots(9,i=>wrap([3,39,89,32,77,117,10,54,100][i],[16,6,18,45,59,53,89,92,106][i],
        prism(0,0,[27,19,33,31,28,18,27,25,32][i],shade(c,[7,-13,0][i%3]),5),35))});
    const lit=key.endsWith('_on');
    const tint=lit?shade(c,24):shade(c,-37);
    return rectangle(0,0,128,128,tint,191/255)+radial(strap(0,0,128,13,shade(c,-57),32)+
      bolt(14,14,10,shade(tint,22)))+prism(64,64,36,tint,5)+
      (lit?gleam(42,53,22):'');
  }
  if(key==='mossy_cobblestone_bricks') {
    const {leaf,branch}=ctx.use('composition/grove');
    return brick(stones.cobblestone)+branch(23,[[18,-5],[37,18],[33,42],[66,61],[85,69]],5,'456134')+
      slots(6,i=>leaf(32+i*7,24+i*8,'536638',i%2?-89:62,0.65));
  }
  if(key==='shingles')return shingles('ba714c');
  if(key==='carved_mud_bricks')return ctx.use('relief')({motif:'quartz',color:'774e3b'});
  if(key.startsWith('chiseled_')) {
    const c=stones[key.slice(9).replace(/_bricks$/,'')];
    if(!c)throw Error(key);
    const name=key.split('_')[1];
    const motifs={andesite:'stone',calcite:'quartz',diorite:'stone',dripstone:'quartz',granite:'quartz',
      jasper:'stone',limestone:'quartz',myalite:'stone',shale:'stone',soul:'quartz',tuff:'stone'};
    const seed=Object.keys(motifs).indexOf(name)+57;
    return ctx.use('relief')({motif:motifs[name],color:c,depth:24,seed,width:seed%2?6:9,angle:(seed%4)*90});
  }
  if(key.endsWith('_bricks')) {
    const name=key.slice(0,-7);
    if(!stones[name])throw Error(key);
    const body=brick(stones[name],name.startsWith('raw_')?2:4);
    if(name!=='raw_copper')return body;
    return body+polygon([[15,6],[50,5],[42,18],[27,16],[17,29]],'4d9585',0.84)+
      polygon([[97,74],[112,69],[119,88],[108,107],[80,95]],'4ba799',0.71);
  }
  if(key.startsWith('polished_')) {
    const c=stones[key.slice(9)];
    if(!c)throw Error(key);
    return slab(c,17);
  }
  if(key.includes('_pillar')) {
    const c=stones[key.split('_pillar')[0]];
    if(!c)throw Error(key);
    return pillar(c,key.endsWith('_top'),key.startsWith('iron')?36:20);
  }
  if(stones[key])return ctx.use('rock')({color:stones[key],depth:key==='shale'?13:18,
    stretch:key==='shale'?1.56:1,seed:key==='limestone'?21:23});
  switch(key) {
    case 'smooth_stone_vertical_slab_side':return fill('6d6c6e')+
      slots(2,i=>bevel(i*64,0,64,128,1,5,'928d89',21));
    case 'soul_sandstone_bottom':return ctx.use('rock')({color:'432d25',count:18,openPlanes:false});
    case 'soul_sandstone_top':return ctx.use('rock')({color:'725449',count:8});
    case 'cut_soul_sandstone':return slab('5c4032',19);
    case 'dusky_myalite':return ctx.use('rock')({color:'685884',count:16});
    case 'duskbound_block':return ctx.use('relief')({color:'655491',motif:'quartz',depth:29});
    case 'midori_block':return slab('648046');
    case 'myalite_crystal':return compose({opacity:0.5,body:rectangle(0,0,128,128,'b6aac6',0.43)+
      slots(6,i=>prism([26,67,107,18,59,99][i],i<3?33:95,24,'a8a0c2',5))});
    case 'charcoal_block':return ctx.use('rock')({color:'221f24',openPlanes:false,count:17,depth:11});
    case 'gravisand':return ctx.use('soil')({color:'738783',count:23,pebbles:5});
    case 'framed_glass':return ctx.use('glass')({trim:'806952',width:8,glazing:'leaded'});
    case 'dirty_glass':return ctx.use('glass')({color:'83695d',trim:'675445',width:8,opacity:195/255})+
      polygon([[16,89],[37,61],[45,73],[32,103]],'735548',0.62)+gleam(73,51,21);
    case 'dirty_glass_pane_top':case 'framed_glass_pane_top':return fill('553722')+tube(56,0,16,128,'72543b',26);
    case 'iron_plate':return cap('81838a')+strap(9,50,110,28,'9a9a9e',26);
    case 'rusty_iron_plate':return cap('846757')+strap(9,50,110,28,'8f6c54',26)+
      polygon([[55,52],[64,26],[73,19],[74,56],[83,79],[62,102]],'8c4938',0.46);
    default:throw Error('Building '+key);
  }
}
module.exports={construction,dyes};

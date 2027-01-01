'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const inputs=require('./model-inputs.json');
const atlas=require('./atlases.cjs');
const machine=require('./machines.cjs');

const dyes={black:'29242f',blue:'2553d3',brown:'734323',cyan:'17a7b2',gray:'646768',green:'21644c',
  light_blue:'7ba9ef',light_gray:'b5b6b6',lime:'79cf40',magenta:'bd5083',orange:'ce743c',pink:'e57cab',
  purple:'904ea7',red:'a01d32',white:'ededed',yellow:'ffd44b'};
const crystals={diamatine:'3de5d7',emeradic:'5bdb3d',enori:'adb6bf',palis:'2046c9',restonia:'d51d29',
  void:'24343d'};
const oils={canola_oil:['b18629','dbb53c',81],crystallized_oil:['763822','9e5331',75],
  empowered_oil:['c03b54','f16174',72],refined_canola_oil:['635733','887735',51]};
function material(ctx,key,i,phase) {
  const {move,turn,shade,bevel,rectangle,polygon,spiral}=ctx.use('core');
  const {bolt,strap,tube}=ctx.use('hardware');
  const {radial,prism,gleam}=ctx.use('pilot/flux');
  const {slots,cap}=ctx.use('composition/workcase');
  if(key.includes('_crystal_block')) {
    const color=crystals[key.replace(/^empowered_/,'').split('_')[0]];
    const crystal=shade(color,key.startsWith('empowered_')?(i?-22:28):0);
    const trim=key.startsWith('empowered_')?color:'7a5d44';
    return cap(trim)+bevel(14,14,100,100,10,7,shade(crystal,-49),27)+
      bevel(19,19,90,90,13,10,crystal,43)+radial(bolt(11,11,7,'c4c3c3'))+
      polygon([[30,46],[45,29],[86,29],[44,33],[30,59]],shade(crystal,68));
  }
  if(key.startsWith('lamp_')&&!key.includes('controller')) {
    const c=dyes[key.slice(5).replace(/_on$/,'')];
    if(!c)throw Error(key);
    const lit=key.endsWith('_on');
    const dim=shade(c,key.startsWith('lamp_white')?-82:-19);
    return ctx.use('lighting')({color:'494350',trim:lit?'968271':dim,mode:lit?'powered':'unpowered',
      accent:shade(c,41)});
  }
  if(key.startsWith('fluid/')) {
    const [color,glow,seed]=oils[key.slice(6).replace(/_(still|flowing)$/,'')];
    return ctx.use('fluid')({color,glow,seed,flow:key.endsWith('flowing'),phase,bands:4,depth:8,bubbles:0});
  }
  if(key.includes('_stage_')) {
    const [kind,stage]=key.split('_stage_');
    const {flowering,paddy}=ctx.use('composition/fieldcrops');
    const age=Number(stage);
    if(kind==='rice')return paddy(age);
    const [color,petals,heart,seed]={flax:['377646','989adc','4e5095',12],coffee:['226d2f','f6f5ed','e6ddac',20],
      canola:['58953d','ffe451','bb8422',31]}[kind];
    return flowering({age,color,petals,heart,seed,bushy:kind==='coffee'});
  }
  if(key.startsWith('models/')||key.startsWith('canola_'))return atlas(ctx,key,crystals);
  const quartz='1c1d2c';
  function polished(color) {
    return rectangle(0,0,128,128,color)+polygon([[0,117],[117,0],[128,0],[128,11],[11,128],[0,128]],
      shade(color,9))+polygon([[0,99],[99,0],[106,0],[0,106]],shade(color,6));
  }
  switch(key) {
    case 'black_quartz_ore':
    case 'black_quartz_deepslate_ore': {
      const deep=key.includes('deep');
      const host=ctx.use('rock')({seed:deep?77:23,count:deep?17:15,stretch:deep?1.7:1,color:deep?'46434b':'797474'});
      return ctx.use('ore')({host,color:'191926',glint:'504a5f',seed:91,aspect:0.87});
    }
    case 'black_quartz_block':return polished(quartz);
    case 'black_quartz_block_top':return polished('191923');
    case 'black_quartz_brick_block':return ctx.use('masonry')({color:'222332',rows:4,columns:2,edge:4,
      mortar:'080819',depth:13,variation:6});
    case 'black_quartz_pillar_block':return rectangle(0,0,128,128,'10101a')+
      slots(5,i=>tube(i*25.6,0,24,128,quartz,16));
    case 'black_quartz_pillar_block_top':return rectangle(0,0,128,128,quartz)+spiral(64,64,50,50,2.3,7,'383746');
    case 'chiseled_black_quartz_block':return ctx.use('relief')({motif:'quartz',color:quartz,depth:13});
    case 'chiseled_black_quartz_block_top':return ctx.use('relief')({motif:'stone',color:quartz,depth:13});
    case 'smooth_black_quartz_block':return rectangle(0,0,128,128,'161522')+bevel(0,0,128,128,2,5,quartz,10);
    case 'block_greenhouse_glass':return ctx.use('glass')({trim:'9fb8c4',width:8})+gleam(28,31,25)+gleam(91,95,14);
    case 'ender_casing':return polished('1c836c')+radial(bevel(0,0,22,22,0,4,'9ab0ba')+bolt(11,11,7,'484c54'));
    case 'ethetic_green_block':return polished('118968');
    case 'ethetic_white_block':return polished('e4deda');
    case 'tiny_torch':return tube(56,88,16,40,'825331',29)+strap(56,101,16,8,'d08b34',22)+
      bevel(56,88,16,16,0,3,'ffed8d');
    default:return machine(ctx,key,i,phase);
  }
}

module.exports=collection(inputs,face=>{
  for(const key of inputs.keys) {
    const transparent=key.includes('_stage_')||key==='block_greenhouse_glass'||inputs.masks[key];
    face(key,transparent?'cutout':'opaque',(ctx,index,phase)=>material(ctx,key,index,phase));
  }
});

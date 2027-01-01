'use strict';
const source=require('./model-inputs.json');
const mappings=require('./regions.json');
const mount=require('./trophy.cjs');
const wood={
  acacia:'a65a39',bamboo:'c2a656',birch:'dbbb89',cherry:'ca9481',crimson:'783d56',dark_oak:'523421',
  jungle:'af7757',mangrove:'8a4436',oak:'ac7e48',spruce:'735038',warped:'387873'
};
const minerals={
  andesite:'858080',blackstone:'3c383f',bricks:'a45841',calcite:'dfd9cf',deepslate:'554f5c',diorite:'c5c2bc',
  dripstone:'96705e',dripstone_block:'96705e',granite:'a06b5d',quartz:'ede3d1',quartz_block:'ede3d1',
  red_sandstone:'bb6736',sandstone:'ddbf88',stone:'847e7a',smooth_stone:'96928f'
};
const dyes={
  black:'36323d',blue:'3b518d',brown:'72472e',cyan:'258789',gray:'55505c',green:'557533',light_blue:'629bd3',
  light_gray:'aca5a6',lime:'8aad38',magenta:'b6439c',orange:'cc6f32',pink:'df8193',purple:'74448c',
  red:'99343a',white:'e4ded7',yellow:'e8b345'
};
const ceramic={
  blue:'415ba4',wood:'935930',yellow:'d59836',terracotta:'ab573d',white:'e3dcd1',golden:'d79e46'
};

function boards(ctx,name,vertical=false) {
  return ctx.tile(name==='spruce'?'spruce':'oak',{color:wood[name],angle:vertical?90:0,grain:2,boards:4,depth:18});
}
function unit(ctx,kind,species,part,front) {
  const {front:draw,shelf}=ctx.use('composition/cabinetry');
  const {bevel}=ctx.use('core');
  const c=wood[species];
  const shape=part.split('_').at(-1);
  const seed=species.charCodeAt(0)*13+species.length;
  if(front)return draw(c,front==='front_4'?'single':shape,front,seed);
  if(kind==='cupboard'&&/_[12]$/.test(part))return draw(c,'single',part,seed);
  if(kind==='shelf'&&/^shelf_(left|right|middle|single)$/.test(part))return shelf(c,shape,seed);
  if(/_(back|top|bottom)$/.test(part))return boards(ctx,species);
  if(part.includes('side')) {
    const x=shape==='right'?95:12;
    return boards(ctx,species,true)+bevel(4,5,120,118,3,5,c,-20)+bevel(x,11,20,105,2,3,c);
  }
  throw Error(part);
}

function atlas(ctx,key,regions) {
  const chunks=key.split('/');
  const [kind,part]=chunks;
  const slug=chunks.at(-1);
  const upholstery=ctx.use('composition/upholster');
  const {rectangle,bevel,polygon}=ctx.use('core');
  if(kind==='trophy') {
    if(slug==='trophy_wall'||slug==='large_trophy_wall') {
      const body=boards(ctx,'spruce');
      const plinth=slug==='trophy_wall'?body:upholstery.pack(regions,(w,h)=>upholstery.spar(w,h,'704c35',h>w),body);
      if(slug==='trophy_wall')return plinth+bevel(0,112,48,16,1,2,'d6a34d',31);
      return plinth+bevel(0,56,24,8,0.5,1,'d6a34d',31);
    }
    return mount(ctx,slug.replace(/_trophy$/,''),regions);
  }
  if(slug.endsWith('_cushion')||slug.endsWith('_sheet')) {
    const color=dyes[slug.replace(/_(cushion|sheet)$/,'')];
    return upholstery.cushion(regions,color,slug.endsWith('_sheet'));
  }
  if(kind==='stackable_book')return upholstery.binding(regions,dyes[slug.replace(/_book$/,'')]);
  if(kind==='stackable_jar')return upholstery.glazed(ctx,regions,'873155','jar');
  if(kind==='pot'||kind==='crockery')return upholstery.glazed(ctx,regions,ceramic[slug.split('_')[0]],
    part==='bowl'?'bowl':kind);
  if(kind==='bench'&&slug==='metal_particles')return ctx.use('panel')({color:'4c474a',studs:0});
  if(kind==='bench'&&['bench','frozen_bench'].includes(slug))return slug==='bench'?
    upholstery.joinery(regions,'514f59','iron'):upholstery.joinery(regions,'95cfeb','ice');
  if(kind==='kitchen_hood') {
    return upholstery.pack(regions,(w,h)=>{
      let body=bevel(0,0,w,h,0,Math.min(w/6,h/6,2),'53525a');
      if(w>=25&&h>=10) {
        for(let x=3;x<w-3;x+=5)body+=bevel(x,2,3,h-4,1,1,'2f2e33',-22);
      }
      return body;
    },rectangle(0,0,128,128,'45454b'));
  }
  if(kind==='trim'||kind==='counter'&&part==='top') {
    const material=slug.replace(/_(corner|pillar)_trim.*$/,'').replace(/_planks$/,'');
    if(wood[material])return upholstery.joinery(regions,wood[material]);
    if(!minerals[material])throw Error('Unknown stone '+material);
    const color=minerals[material];
    const surface=material==='bricks'?ctx.use('masonry')({color,mortar:'754b3c',rows:4,columns:2,depth:24}):
      ctx.tile('stone',{color,depth:material.startsWith('quartz')?10:20,seed:81});
    return upholstery.pack(regions,(w,h)=>{
      if(w>=20&&h>=20)return upholstery.scale(surface,w,h);
      return bevel(0,0,w,h,0,Math.min(w/7,h/7,1.5),color,18)+
        polygon([[0,h],[w*0.4,h*0.52],[w,h]],'261a22',0.09);
    },rectangle(0,0,128,128,color));
  }
  const species=Object.keys(wood).find(k=>slug.startsWith(k+'_'));
  if(!species)throw Error('Missing material '+key);
  if(kind==='counter')return upholstery.counter(regions,wood[species],Number(slug.slice(-1)));
  if(['table','fancy_bed','bench','dining_bench','chair','couch'].includes(kind)) {
    return upholstery.joinery(regions,wood[species]);
  }
  throw Error('Missing model recipe '+key);
}

module.exports=source.keys.map(key=>{
  const [kind,name,part,front]=key.split('/');
  const bounds=source.boundaries[source.masks[key]-1];
  const overlay=name==='overlay';
  const alpha=bounds||overlay?'cutout':'opaque';
  function draw(ctx) {
    if(overlay) {
      const [type,shape]=part.split('_');
      return ctx.use('composition/cabinetry').overlay(type,shape);
    }
    if(kind==='oven')return ctx.use('composition/cabinetry').oven(ctx,name);
    if(['cupboard','drawer','shelf'].includes(kind))return unit(ctx,kind,name,front||part,front&&part);
    const body=atlas(ctx,key,mappings[source.layouts[key]]);
    if(!bounds)return body;
    const [width,height]=bounds;
    const scale=width>32||height>32?2:128/Math.max(width,height);
    const w=width*scale,h=height*scale;
    const clipped=ctx.use('composition/bounds').clip(body,bounds);
    const result=ctx.use('composition/upholster').scale(clipped,w,h);
    return {w,h,body:result};
  }
  return {key:'block/'+key,alpha,composition:true,draw};
});

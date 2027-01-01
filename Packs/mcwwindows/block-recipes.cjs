'use strict';
const inputs=require('./model-inputs.json');
const collection=require('../../Workshop/blocks/collection.cjs');
const dyes={
  black:'282638',blue:'394fa1',brown:'744330',cyan:'21888f',gray:'535461',green:'4a783d',light_blue:'64b5db',
  light_gray:'aba9ac',lime:'85bd3a',magenta:'b94b9e',orange:'d0712e',pink:'e887a5',purple:'7d429c',
  red:'af3939',white:'e7e4db',yellow:'eab440'
};
const minerals={andesite:'858184',diorite:'d4d0cf',granite:'ab7060',iron:'a7a3a4'};
function window(ctx,key) {
  const {species,sparAt,mirror,reflection,cut,box,insert,boards}=ctx.use('composition/openings');
  const {rectangle,shade,polygon,bevel}=ctx.use('core');
  const {strap,bolt}=ctx.use('hardware');
  const {compose}=ctx.use('surface');
  if(key==='polished_diorite')return ctx.use('rock')({color:minerals.diorite,depth:14,seed:55,count:38});
  if(key.endsWith('_shutter')) {
    const name=key.replace(/(_louvered)?_shutter$/,'');
    const paint=species[name]||minerals[name];
    if(!paint)throw Error('Missing shutter '+key);
    const stone=Boolean(minerals[name]);
    const bar=(x,y,w,h)=>stone?bevel(x,y,w,h,0,2,paint):sparAt(x,y,w,h,paint);
    // The last two UV units texture both ends and the thickness of the shutter.
    let body=rectangle(0,0,88,128,shade(paint,-31))+rectangle(112,0,16,128,paint)+bar(112,0,16,128);
    const solid=['birch','dark_oak','spruce'].includes(name);
    if(key==='birch_shutter')body+=bevel(16,18,56,94,3,4,'eee3c7',23)+
      polygon([[21,88],[31,22],[49,23],[67,77],[58,108],[34,101]],'fff8e3');
    if(key==='dark_oak_shutter')body+=insert(12,18,64,42,paint)+insert(12,69,64,42,paint);
    if(key==='spruce_shutter')body+=compose({body:boards(paint),mask:box(0,0,88,128)});
    if(!key.includes('louvered')&&!solid)body=cut(box(24,24,40,80),body);
    for(const x of [0,68])body+=bar(x,0,20,128);
    for(const y of [8,108])body+=strap(0,y,88,20,paint,24);
    if(key.includes('louvered')) {
      for(let i=4;i>=0;i--)body+=strap(15,23+i*17,58,21,paint,32);
    } else if(key==='spruce_shutter') {
      for(const y of [28,93])body+=strap(0,y,88,9,'43312b',25);
    } else if(!solid)for(const y of [44,77])body+=strap(12,y,64,9,paint,25);
    for(const y of [17,118])body+=bolt(9,y,4,shade(paint,-26));
    return body;
  }
  const glints=reflection(18,24)+reflection(84,81,0.79);
  if(key==='glass')return glints;
  if(key==='glasstwo')return cut(box(8,8,112,112),rectangle(0,0,128,128,'b4d4db'))+glints;
  if(key==='one_glass_pane_top')return rectangle(56,0,8,128,'60657e',0.953)+rectangle(64,0,8,128,'333247',0.965);
  if(key==='one_way_glass')return rectangle(0,0,128,128,'241f36')+
    polygon([[0,64],[64,0],[102,0],[0,102]],'433a59',0.32);
  if(key==='one_glass')return rectangle(0,0,128,128,'29253c',0.375)+
    cut(box(8,8,112,112),rectangle(0,0,128,128,'37364e',0.94))+compose({body:glints,opacity:0.76});
  const dye=Object.keys(dyes).find(d=>key.startsWith(d+'_'));
  if(!dye)throw Error('Unknown window '+key);
  const paint=dyes[dye];
  const type=key.slice(dye.length+1);
  if(type.startsWith('curtain')) {
    const {folds}=ctx.use('pilot/drapery');
    if(type==='curtain')return folds(paint,[128,126,130,128,128],5);
    const cloth=folds(paint,[123,111,78,111,123],5,33)+strap(0,59,76,12,shade(paint,-17),28)+
      bolt(59,65,5,'b2945a');
    return type==='curtain_right'?mirror(cloth):cloth;
  }
  // Top and bottom terminate the leading. Middle panels continue the diamond across both edges.
  const opacity=dye==='brown'?186/255:165/255;
  if(type==='side')return rectangle(56,0,8,128,shade(paint,16),opacity)+
    rectangle(64,0,8,128,shade(paint,-24),opacity);
  const shadeBar=shade(paint,-20);
  const top=['top','base'].includes(type),bottom=['bottom','base'].includes(type);
  let glass=rectangle(0,0,128,128,paint)+polygon([[10,87],[63,14],[92,17],[12,116]],shade(paint,16))+
    polygon([[24,0],[38,0],[96,64],[38,128],[24,128],[83,64]],shadeBar)+
    polygon([[96,0],[106,0],[48,64],[106,128],[96,128],[37,64]],shadeBar);
  for(const x of [0,112])glass+=bevel(x,-4,16,136,0,3,shadeBar,22);
  if(top)glass+=strap(0,0,128,13,shadeBar,23);
  if(bottom)glass+=strap(0,115,128,13,shadeBar,23);
  return compose({body:glass,opacity});
}
module.exports=collection(inputs,face=>{
  for(const key of inputs.keys) {
    const transparent=/_(base|top|bottom|middle|side)$/.test(key)||key==='one_glass';
    const cutout=inputs.masks[key]||key.endsWith('shutter')||key==='glass'||key==='glasstwo';
    face(key,transparent?'translucent':cutout?'cutout':'opaque',ctx=>window(ctx,key));
  }
});

'use strict';

const dyes={
  white:'fff9e6',black:'292831',blue:'557bee',brown:'976a2d',cyan:'4ca7c3',gray:'565660',
  green:'56a449',light_blue:'85e6ff',light_gray:'939399',lime:'8cdb31',magenta:'e957fa',
  orange:'ffb631',pink:'ffbaff',purple:'b363df',red:'f23d39',yellow:'fbfa56'
};
const entries=[];
function add(name,draw,alpha='opaque') {
  entries.push({key:'block/'+name,composition:true,alpha,draw});
}
function connected(key,kind,color) {
  const ctm={ctm_version:1,type:'ctm',layer:'SOLID',textures:['simplylight:block/'+key+'_ctm']};
  add(key,ctx=>({body:ctx.use('composition/diffuser').pane(color,kind),mcmeta:{ctm}}));
  add(key+'_ctm',ctx=>{
    const draw=edges=>ctx.use('composition/diffuser').pane(color,kind,edges);
    return ctx.sheet([[draw(''),draw('x')],[draw('y'),draw('corner')]]);
  },'opaque');
}
function fixtures(ctx,color,white) {
  const {rectangle,bevel,shade}=ctx.use('core');
  const {lens}=ctx.use('composition/diffuser');
  const shell='48454d';
  // Shared wall light and floor foot. The lower wall strip overlaps the foot at v=5.
  return bevel(0,0,64,56,0,5,shell)+bevel(64,0,64,56,0,5,shell)+
    lens(64,8,64,40,color)+bevel(0,56,24,32,0,3,shell)+bevel(24,56,24,32,0,3,shell)+
    lens(8,64,16,24,color)+lens(24,64,16,24,color)+
    bevel(48,56,32,32,0,4,shell)+bevel(80,56,32,32,0,4,shell)+
    rectangle(0,88,16,16,color,white?64/255:111/255)+bevel(48,88,32,8,0,2,shell)+
    rectangle(80,88,48,32,shell)+lens(80,88,16,24,color)+lens(96,88,16,24,color)+
    lens(112,88,16,16,color)+lens(112,104,16,16,color)+
    rectangle(0,120,128,8,shell)+rectangle(8,120,112,8,color)+
    rectangle(8,125,112,3,shade(color,-22));
}
for(const [dye,color] of Object.entries(dyes)) {
  const white=dye==='white';
  const suffix=white?'':'_'+dye;
  const prefix=white?'':'omni/';
  const key='full_block/illuminant'+suffix+'_block';
  for(const on of [false,true])add(key+(on?'_on':''),ctx=>{
    const {bevel}=ctx.use('core');
    const dim=color.replace(/../g,p=>Math.round(parseInt(p,16)*0.25).toString(16).padStart(2,'0'));
    return bevel(0,0,128,128,0,5,'393741',21)+ctx.use('composition/diffuser').lens(6,6,116,116,on?color:dim,on);
  });
  for(const kind of ['panel','slab'])connected(kind+'/illuminant_'+kind+suffix,kind,color);
  add(prefix+'omni'+suffix,ctx=>fixtures(ctx,color,white),'translucent');
  add(prefix+'omni2'+suffix,ctx=>{
    const {rectangle,shade}=ctx.use('core');
    return rectangle(0,0,16,128,color)+rectangle(0,0,3,128,shade(color,24))+
      rectangle(12,0,4,128,shade(color,-27))+rectangle(16,0,16,16,color)+
      ctx.use('composition/diffuser').lens(16,0,16,16,color);
  },'cutout');
  add((white?'':'post/')+'post_lightface'+suffix,ctx=>
    ctx.use('surface').fill('25242a')+ctx.use('composition/diffuser').lens(6,6,68,68,color));
}
connected('slab/illuminant_slab_down','back','86848b');
add('slab/illuminant_slab_sides',ctx=>{
  const {rectangle}=ctx.use('core');
  let body=ctx.use('surface').fill('34323b');
  for(const [y,h] of [[0,64],[64,32]]) {
    body+=rectangle(0,y+6,128,h-12,'85838c')+rectangle(0,y+6,128,4,'a19fa5')+
      rectangle(0,y+h-12,128,6,'605e68');
  }
  return body+rectangle(0,96,128,32,'fff9e6');
});
add('black',ctx=>ctx.use('surface').fill('232229'));
add('blankstripe',ctx=>ctx.use('surface').fill('232229')+ctx.use('core').rectangle(0,0,128,6,'504e56'));
add('glow',ctx=>ctx.use('core').rectangle(0,0,128,128,'fff9e6',64/255),'translucent');
module.exports=entries;

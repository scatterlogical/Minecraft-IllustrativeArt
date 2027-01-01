'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const inputs=require('./model-inputs.json');
const ceramics=require('./ceramics.cjs');

function jaw(ctx,biting) {
  const {polygon,turn,shade}=ctx.use('core');
  const {colony}=ctx.use('composition/colony');
  let body=colony({base:'030b11',rim:'0b1b22',eye:'05151c',flash:'10303a',rows:4});
  body+=polygon([[48,0],[69,0],[78,22],[67,56],[73,88],[61,128],[48,128],[56,84],[44,37]],'020811');
  if(biting)for(const angle of [0,180]) {
    for(const [y,length] of [[6,44],[38,33],[71,38],[99,41]]) {
      const tip=[13+length,y+10];
      const bone=shade('c5cbab',(y%13)-6);
      body+=turn(angle,polygon([[9,y],[30,y-2],tip,[32,y+24],[7,y+21]],'66745d')+
        polygon([[10,y],[31,y],tip,[25,y+15],[12,y+14]],bone)+
        polygon([[10,y],[31,y],tip,[23,y+5],[12,y+11]],'eff3da'));
    }
  }
  return body;
}
function gleam(ctx,frame,level=null) {
  const {colony,nodule}=ctx.use('composition/colony');
  const color=frame?'fffcd0':'dbddb1';
  let body=colony({base:'959f7e',rim:frame?'dce3c1':'c3caa4',eye:color,flash:'fffede',rows:5});
  if(level!==null) {
    for(const [x,y,r] of [[91,33,27],[38,82,31]]) {
      body+=nodule(x,y,r,'99a275',color,.26,.78);
      if(level<6)body+=nodule(x,y,r*(1-level/6)*.84,'7a835f','353a30',.26,.72);
    }
  }
  return body;
}
function amberShell(ctx) {
  const {compose,trim,path}=ctx.use('surface');
  const {polygon}=ctx.use('core');
  const {regular}=ctx.use('surface');
  let resin=ctx.use('rock')({color:'e18d2d',depth:16,stretch:.64,count:9,variation:8,seed:46});
  for(const [x,y,r] of [[29,88,7],[38,75,3],[96,28,10],[104,46,4],[74,105,3]]) {
    resin+=polygon(regular(x,y,r,6,.32),'b66a18')+polygon(regular(x,y-1,r*.82,6,.32),'fbb84f')+
      polygon(regular(x-1.5,y-2,r*.35,5,.32),'fff296');
  }
  const body=compose({body:resin+trim({width:6,color:'f9b04e',depth:28})+
    path('M12 57L15 30L38 10H63Z M29 55L58 26L55 39Z M79 115L111 78L113 98L100 114Z','ffdf7a',.64),opacity:.6});
  // Scope the parent replacement to this child. A parent that hardcodes honey bypasses all three slots.
  const elements=[0,1].map(offset=>{
    const faces={};
    for(const side of ['up','down','north','east','south','west']) {
      const end=16-offset;
      const uv=offset&&side==='down'?[end,offset,offset,end]:[offset,offset,end,end];
      faces[side]=offset?{texture:'#inner',uv}:{texture:'#outer',uv,cullface:side};
    }
    return {from:Array(3).fill(offset),to:Array(3).fill(16-offset),faces};
  });
  const base='deeperdarker:block/crystallized_amber_';
  const model={parent:'minecraft:block/block',render_type:'minecraft:translucent',elements,
    textures:{particle:'#inner',inner:base+'inner',outer:base+'outer'}};
  return {body,models:{crystallized_amber:model}};
}
function cactus(ctx,top) {
  const {rectangle,turn,polygon,spiral,bevel,shade}=ctx.use('core');
  if(top) {
    let head=rectangle(8,8,112,112,'9c3b18')+bevel(8,8,112,112,5,8,'f49211',29);
    for(const a of [0,90,180,270])head+=turn(a,polygon([[31,8],[40,24],[46,18],[45,8]],'ca5811'));
    return head+spiral(64,64,38,39,1.46,8,'c86615')+spiral(64,60,38,39,1.46,8,'ffbf2c');
  }
  let body=rectangle(8,16,112,112,'c15c15');
  for(const x of [8,36,64,92])body+=bevel(x,16,28,112,2,5,shade('ec8312',x%18),28);
  for(const [x,y,d] of [[8,39,1],[8,91,1],[120,58,-1],[120,115,-1],[71,64,1],[49,104,-1]]) {
    body+=polygon([[x-8*d,y-16],[x+9*d,y+1],[x+4*d,y+9],[x,y+7]],'552316')+
      polygon([[x-8*d,y-16],[x+9*d,y+1],[x+6*d,y+4]],'9e481c');
  }
  return body;
}
function portal(ctx,t) {
  const {wrap,spiral}=ctx.use('core');
  const {ripples,tau,compose}=ctx.use('surface');
  const phase=t*tau;
  let body=ripples('093147',22,4,.93,phase);
  for(const [x,y,r] of [[14,33,21],[71,92,24],[100,27,13]]) {
    body+=wrap((x+128*t)%128,y+6*Math.sin(phase),spiral(0,1,r,r*.8,1.76,9,'06516b',phase)+
      spiral(0,-2,r,r*.8,1.76,9,'159394',phase),r*1.8);
  }
  return compose({body,opacity:.76});
}
module.exports=collection(inputs,face=>{
  require('./strata.cjs')(face);
  require('./living.cjs')(face);
  face('ancient_vase','cutout',ceramics.vase);
  face('sculk_jaw_side','opaque',ctx=>ctx.use('rock')({color:'09161e',depth:6,variation:5,count:11}));
  face('sculk_jaw','opaque',ctx=>jaw(ctx,false));
  face('sculk_jaw_biting','opaque',ctx=>jaw(ctx,true));
  face('sculk_gleam','opaque',(ctx,f)=>gleam(ctx,f));
  for(let i=0;i<=6;i++)face('porous_sculk_gleam_'+i,'opaque',(ctx,f)=>gleam(ctx,f,i));
  for(const top of [false,true])face('gloomy_cactus_'+(top?'top':'side'),'cutout',ctx=>cactus(ctx,top));
  face('gloomy_geyser','opaque',ctx=>{
    const {spiral}=ctx.use('core');
    return ctx.use('composition/colony').colony({base:'1c1414',rim:'311c19',eye:'47251a',flash:'f18923'})+
      ctx.use('hardware').disk(64,64,49,'672e18',9,-39,11)+
      spiral(63,65,41,39,2.3,8,'fb650f')+spiral(63,61,41,39,2.3,8,'ffcf3f');
  });
  for(const bordered of [false,true])face((bordered?'bordered_':'')+'lite_block','opaque',ctx=>{
    const {rectangle,polygon}=ctx.use('core');
    const {fill,trim}=ctx.use('surface');
    let body=fill('5ebbb9');
    for(const y of [0,32,64,96])body+=rectangle(0,y,128,26,'99e6dc')+
      polygon([[0,y+1],[72,y+4],[96,y+2],[128,y+1],[128,y+9],[0,y+9]],'d5fbf5');
    return bordered?body+trim({color:'493935',depth:16,width:12}):body;
  });
  face('gloomslate_light','opaque',(ctx,i)=>{
    const {disk}=ctx.use('hardware');
    return ctx.use('cut')({color:'342829',depth:14,width:8})+disk(64,64,52,'81775b',8,28,6)+
      disk(64,64,44,i?'fff8c8':'e9eac7',8,26,8)+disk(64,64,29,i?'ffffff':'fffbd4',6,12);
  });
  face('gleam_gel_block','translucent',ctx=>ctx.use('surface').compose({opacity:.62,
    body:ctx.use('rock')({color:'ceceae',count:18,variation:9,depth:19,rounded:.55})}));
  face('crystallized_amber_inner','translucent',ctx=>ctx.use('surface').compose({opacity:140/255,
    body:ctx.use('rock')({color:'ce7628',stretch:.7,variation:11,depth:31,count:18})}));
  face('crystallized_amber_outer','translucent',amberShell);
  face('otherside_portal','translucent',(ctx,i,t)=>portal(ctx,t));
  face('soundproof_glass','translucent',(ctx,i,t)=>{
    const {compose,trim,fill,path,tau}=ctx.use('surface');
    const {shade}=ctx.use('core');
    return compose({body:fill('163652'),opacity:.21},
      {body:trim({width:7,color:shade('385371',16*Math.sin(t*tau+.17)),depth:18}),opacity:.53},
      {body:path('M16 45L18 29L36 13H45Z M24 48L42 28L38 40Z M95 113L113 96V104L102 114Z','a7d3e5'),opacity:.64});
  });
}).concat(ceramics.placed);

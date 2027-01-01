'use strict';
const source=require('./model-inputs.json');
const collection=require('../../Workshop/blocks/collection.cjs');
const firing={
  amber:['ba621a','8a341d','f6bb43','sun'],aquamarine:['3d978a','255a5d','73cebb','sprig'],
  bubblegum:['ee82bc','9d175d','ffbdd4','lozenge'],cherenkov:['175379','06a5cf','5ad3ed','greek'],
  conifer:['aaba51','48462c','e0ea78','pine'],fluorescent:['fffbd9','e7ac8b','fffdfb','ribbons'],
  honey:['eeb14b','f98e24','ffdc74','comb'],icy_blue:['86c8f6','d3f7fb','f4fcff','flake'],
  lavender:['ab79cb','744596','d7a4f0','woven'],maroon:['5f1322','a7271e','df4c24','flame'],
  mint:['8ce4ba','439866','5db48b','wave'],navy:['163354','161439','803c86','eclipse'],
  peach:['c09479','6b4946','f8d9ae','urn'],persimmon:['ac3c23','e26726','f28941','steps'],
  rose:['bc245a','e64957','f99197','rose'],spring_green:['56a538','287e36','aff670','jewel'],
  ultramarine:['413acc','6287ef','93d2fe','coil'],wine:['55273f','2c1b35','844264','lattice']
};
function wax(ctx,color,on) {
  const {rectangle,shade,polygon}=ctx.use('core');
  const {tube}=ctx.use('hardware');
  // The exposed wick and side strip share the left two columns of the source.
  return tube(0,48,16,80,color,28)+rectangle(0,40,8,8,on?'ffb42e':'302734')+
    polygon([[0,48],[16,48],[16,55],[11,53],[8,66],[4,54],[0,57]],on?'ffe99b':shade(color,37))+
    polygon([[0,90],[6,85],[8,98],[14,105],[10,119],[1,114]],shade(color,-15));
}
function draw(ctx,kind,dye) {
  const color=ctx.use('pilot/drapery').dyes[dye];
  if(!color)throw Error('Unregistered dye '+dye);
  const {rectangle,polygon,shade,turn}=ctx.use('core');
  if(kind==='candle'||kind==='candle_lit')return wax(ctx,color,kind==='candle_lit');
  if(kind==='terracotta')return ctx.use('rock')({color,seed:93,depth:8,openPlanes:true,count:12});
  if(kind==='glazed_terracotta')return ctx.use('composition/glaze')(...firing[dye]);
  if(kind==='concrete')return ctx.use('rock')({color,seed:64,depth:12,openPlanes:true,count:16});
  if(kind==='concrete_powder')return ctx.use('granular')({color,bands:4,bend:0.9,depth:11,seed:12});
  if(kind==='wool')return ctx.use('textile')({color,fabric:'wool',density:3,depth:14});
  if(kind==='stained_glass_pane_top')return rectangle(56,0,8,128,shade(color,16),0.9)+
    rectangle(64,0,8,128,shade(color,-23),0.9);
  if(kind==='stained_glass')return rectangle(0,0,128,128,color,0.4)+
    polygon([[0,71],[71,0],[101,0],[0,101]],shade(color,24),0.26)+
    polygon([[128,71],[71,128],[101,128],[128,101]],shade(color,24),0.26)+
    polygon([[0,14],[14,0],[22,0],[0,22]],shade(color,28),0.31)+
    polygon([[14,128],[128,14],[128,22],[22,128]],shade(color,28),0.31)+
    [0,90,180,270].map(a=>turn(a,rectangle(0,0,128,5,shade(color,-20),0.32))).join('');
  if(kind==='shulker_box')return ctx.use('ceramic')({color,glaze:shade(color,-32),depth:17,
    pattern:'star',sides:4,width:7});
  throw Error('No design '+kind);
}
module.exports=collection(source,face=>{
  for(const key of source.keys) {
    const dye=Object.keys(firing).find(name=>key.startsWith(name+'_'));
    if(!dye)throw Error('Unrecognised dye '+key);
    const kind=key.slice(dye.length+1);
    const alpha=kind.includes('glass')?'translucent':kind.includes('candle')?'cutout':'opaque';
    const checks=kind==='candle_lit'?{maskLike:'block/'+dye+'_candle',distinct:['block/'+dye+'_candle']}:{};
    face(key,alpha,ctx=>draw(ctx,kind,dye),checks);
  }
});

'use strict';
const upgrades=require('./upgrades.cjs');
const colors={blue:'2469ad',red:'bd3633',green:'439546',yellow:'e1bf36',orange:'d08f26',purple:'944ba4'};
const trim='7e7b78',iron='b7b5af',graphite='3c393e',amber='efb43f';
function steel(ctx,c=iron) {
  return ctx.use('pilot/flux').lid(ctx.use('core').shade(c,-12),c);
}
function rail(ctx,key) {
  const corner=key.endsWith('_corner'),junction=key.startsWith('junction_');
  const {turn,bevel,polygon}=ctx.use('core');
  const {disk,bolt}=ctx.use('hardware');
  const {prism}=ctx.use('pilot/flux');
  let body=ctx.use('composition/track')({corner});
  if(junction) {
    const pins=polygon([[0,0],[28,0],[24,10],[10,10],[10,32],[0,32]],'842325')+
      polygon([[3,3],[24,3],[20,7],[6,7],[6,26],[3,26]],'d64837')+bolt(8,8,6,'9d4b39');
    for(const a of corner?[90,180,270]:[0,90,180,270])body+=turn(a,pins);
  } else {
    const x=corner?81:64,y=corner?81:64;
    body+=disk(x,y,33,'232840',8)+disk(x,y,28,'354e85',8)+disk(x,y,23,trim,5,-27)+
      prism(x,y,18,'c4c1cb',5)+bevel(x-9,y+23,18,6,2,1,'82cded');
  }
  return body;
}
function managers(ctx,key) {
  const {bevel,shade,rectangle,polygon}=ctx.use('core');
  const {strap}=ctx.use('hardware');
  const color=colors[key.split('_').at(-1)];
  if(key.startsWith('cargo_distributor_'))return steel(ctx,graphite)+bevel(12,12,104,104,8,7,color,34)+
    polygon([[19,84],[86,19],[108,19],[42,100],[19,109]],shade(color,31),0.58);
  if(key.endsWith('_bot'))return steel(ctx);
  if(key.endsWith('_top')) {
    let body=steel(ctx)+bevel(22,22,84,84,5,6,graphite,-25);
    const rails=key.startsWith('liquid')?[34,59,84]:[35,61,87];
    for(const x of rails)for(const y of [35,61,87])body+=bevel(x-3,y-4,17,16,3,3,'9d2225')+
      polygon([[x-1,y+6],[x+2,y-2],[x+10,y-2],[x+6,y+4]],'f34735');
    return body;
  }
  if(key.startsWith('cargo_manager_'))return steel(ctx)+bevel(0,61,68,67,5,6,graphite,-30)+
    bevel(5,67,57,57,5,5,color)+strap(8,80,51,12,shade(color,17),23)+bevel(27,85,13,19,3,3,shade(color,-24));
  if(key.startsWith('liquid_manager_')) {
    const gauge=bevel(0,2,67,124,6,6,graphite,-27)+bevel(7,9,53,110,5,6,color)+
      polygon([[15,21],[42,14],[32,29],[15,54]],shade(color,46),0.4);
    return steel(ctx)+gauge+Array.from({length:7},(_,i)=>rectangle(6,24+i*13,i%2?9:16,4,graphite)).join('');
  }
  throw Error(key);
}
function detector(ctx,key) {
  const {turn,bevel,shade,polygon,rectangle}=ctx.use('core');
  const {strap,disk}=ctx.use('hardware');
  const [,kind,edge]=key.split('_'),c=colors[edge];
  if(edge==='top'&&kind==='junction')return steel(ctx,trim)+disk(64,64,52,'8d8e8f',9)+disk(64,64,39,iron,9);
  if(edge==='top') {
    let body=steel(ctx,graphite);
    for(const [i,name]of ['yellow','red','blue','green'].entries()) {
      body+=turn(i*90,bevel(20,10,88,25,5,5,colors[name])+polygon([[33,25],[64,46],[96,25]],colors[name]));
    }
    return body;
  }
  if(edge==='bot')return steel(ctx,kind==='redstone'?'635f63':trim)+bevel(26,26,76,76,6,8,graphite,-31)+
    bevel(39,39,50,50,4,6,kind==='redstone'?'5f575e':iron);
  const base=steel(ctx,'3e3c40');
  const bar=y=>bevel(14,y,100,23,4,5,shade(c,-40),-25)+strap(19,y+5,90,13,c,24);
  switch(kind) {
    case 'junction':return base+strap(29,-2,70,45,iron,23)+bar(84);
    case 'station':return base+strap(0,0,128,38,iron,23)+bar(83);
    case 'unit':return base+bar(13)+bar(92);
    case 'redstone':return base+strap(12,0,104,34,iron,23)+rectangle(0,36,128,7,graphite)+bar(90);
    case 'manager':return base+bar(85)+strap(0,0,128,40,iron,23)+bevel(48,32,32,15,5,4,trim);
    default:throw Error(key);
  }
}
function station(ctx,key) {
  const {turn,rectangle,polygon,bevel}=ctx.use('core');
  const {strap,bolt,disk,tube}=ctx.use('hardware');
  const {fill}=ctx.use('surface');
  if(key.startsWith('cart_assembler_side_')) {
    const panel=Number(key.at(-1));
    const blades=Array.from({length:5},(_,i)=>turn(i*72+30*(panel-1),
      polygon([[64,65],[50,54],[44,39],[62,30],[74,32],[76,45],[68,50]],'855734')+
      polygon([[55,49],[48,39],[61,33],[72,35],[73,39]],'c18a45'))).join('');
    return steel(ctx)+bevel(24,24,80,80,6,6,'819098',27)+disk(64,64,34,graphite,9,-28)+blades+
      disk(64,64,13,'936642',7)+bolt(64,64,7,trim);
  }
  if(key.startsWith('upgrade_side_')) {
    const color=key.endsWith('0_icon')?'4c494d':'664630';
    return fill(color)+tube(0,24,16,80,color,30)+bolt(8,32,4,trim)+bolt(8,96,4,trim);
  }
  if(key.endsWith('_icon')||key.endsWith('_active'))return upgrades(ctx,key);
  if(key.startsWith('module_toggler')) {
    if(key.endsWith('_bot'))return steel(ctx);
    if(key.endsWith('_side'))return steel(ctx)+turn(90,tube(54,0,20,128,trim,27))+
      [0,1].map(i=>turn(i*180,polygon([[53,31],[18,62],[51,99],[56,80],[37,61],[58,45]],
        i?'4c52a2':amber))).join('');
    let body=steel(ctx);
    for(const a of [0,90,180,270])body+=turn(a,
      strap(22,0,42,12,'494f99',21)+strap(64,0,42,12,amber,21));
    return body;
  }
  if(key==='cart_assembler_bot'||key==='cart_assembler_top')return steel(ctx,key.endsWith('top')?'bab6af':iron);
  const materials={reinforced_metal_block:'688ba5',galgadorian_block:'aa6271',enhanced_galgadorian_block:'954678'};
  const tone=materials[key];
  if(!tone)throw Error(key);
  return steel(ctx,tone);
}
// Three stock blocks bind the wrong bottom slot. Keep placements and all other names unchanged.
function models() {
  const name=key=>'stevescarts:block/'+key;
  const press=(prefix,side)=>({parent:'minecraft:block/cube_bottom_top',textures:{
    top:name(prefix+'_top'),bottom:name(prefix+'_bot'),side:name(side),particle:name(prefix+'_top')
  }});
  const liquid=color=>name('liquid_manager_'+color);
  return {
    cart_assembler:press('cart_assembler','cart_assembler_side_1'),
    activator:press('module_toggler','module_toggler_side'),
    liquid_manager:{parent:'minecraft:block/cube',textures:{particle:liquid('top'),down:liquid('bot'),
      up:liquid('top'),north:liquid('yellow'),east:liquid('red'),south:liquid('blue'),west:liquid('green')}}
  };
}
const keys=require('./model-inputs.json').keys;
module.exports=keys.map(key=>{
  const isRail=key.includes('_rail');
  const draw=isRail?rail:key.startsWith('detector_')?detector:
    /^(cargo_distributor|cargo_manager|liquid_manager)_/.test(key)?managers:station;
  return {key:'block/'+key,composition:true,alpha:isRail?'cutout':'opaque',draw(ctx) {
    const body=draw(ctx,key);
    const model={cart_assembler_bot:'cart_assembler',liquid_manager_bot:'liquid_manager',
      module_toggler_bot:'activator'}[key];
    return model?{body,models:{[model]:models()[model]}}:body;
  }};
});

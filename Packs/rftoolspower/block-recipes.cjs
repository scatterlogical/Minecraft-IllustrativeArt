'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const inputs=require('./model-inputs.json');
const ui=ctx=>ctx.use('composition/rfdisplay');
const housing=ctx=>ctx.use('composition/rftools');

function windowPane(ctx) {
  const {rectangle,polygon,bevel}=ctx.use('core');
  const {compose}=ctx.use('surface');
  const {bolt}=ctx.use('hardware');
  // A single model unit of rail, sampled by the twelve bars and their end caps.
  let body=compose({body:bevel(0,0,128,128,0,4,'515260',27),mask:'M8 8H120V120H8Z',reverse:true})+
    rectangle(8,8,112,112,'08b456',55/255);
  for(const x of [4,124])for(const y of [4,124])body+=bolt(x,y,3.4,'81848b');
  return body+polygon([[13,38],[32,13],[43,13],[21,36]],'e0ffff',0.6)+
    polygon([[29,36],[42,21],[44,25],[35,36]],'dbffff',0.57)+
    polygon([[94,115],[111,94],[117,94],[99,115]],'d4ebff',0.48);
}

function windowModel() {
  // The four variants share one mesh. Draw each unique rail and glass cuboid once.
  const elements=[];
  const faces=Object.fromEntries(['down','east','north','south','up','west'].map(key=>[key,{texture:'#window'}]));
  for(const x of [0,15])for(const z of [0,15])elements.push({from:[x,0,z],to:[x+1,16,z+1],faces});
  for(const y of [15,0]) {
    for(const z of [0,15])elements.push({from:[1,y,z],to:[15,y+1,z+1],faces});
    for(const x of [0,15])elements.push({from:[x,y,1],to:[x+1,y+1,15],faces});
  }
  elements.push({from:[1,1,1],to:[15,15,15],faces});
  const textures={window:'rftoolspower:block/dimcell/dimensionalcellwindows'};
  return {'dimcell/main':{elements,textures,render_type:'minecraft:translucent'}};
}
function dimension(ctx,suffix) {
  const {bevel,shade,polygon}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  if(suffix==='windows')return {body:windowPane(ctx),models:windowModel()};
  const [,mode,tier]=suffix.match(/^(in|out)?(advanced|creative|simple)?$/);
  const color={simple:'647687',advanced:'157dad',creative:'bbb540'}[tier]||'cc2c34';
  // The down face of the inner cube occupies only model units 3..13.
  const body=housing(ctx).housing('open')+bevel(16,16,96,96,8,5,'4f4f58',-24)+
    bevel(24,24,80,80,7,5,color,38)+disk(64,64,33,shade(color,17),8,21)+
    polygon([[30,64],[63,30],[85,30],[30,85]],'fff8ee',0.11);
  if(!mode)return body;
  const ring=mode==='in'?'54cefd':'ff9329';
  return body+bevel(41,41,46,46,7,4,ring,23)+bevel(51,51,26,26,4,4,color,-28);
}

function cell(ctx,key,frame) {
  const {bevel,rectangle,shade,polygon,turn}=ctx.use('core');
  const {bolt}=ctx.use('hardware');
  if(key==='cell')return housing(ctx).housing('side');
  if(key==='cellhoriz_t1')return housing(ctx).housing('top');
  if(key.endsWith('mask')) {
    const c=key==='inputmask'?'336fbc':'d1a928';
    return rectangle(0,0,128,128,'454853')+bevel(20,20,88,88,8,7,c,37)+
      polygon([[28,58],[58,28],[81,28],[28,81]],'f0ffff',0.16);
  }
  const [,section,tier]=key.match(/^cell(upper|lower|both|middle)_t([123])$/);
  const plate=['','9a989c','504a53','241f2b'][+tier];
  // A pulse travels down each recessed bus. Wrap the bars before placing either cap.
  let body=rectangle(0,0,128,128,plate);
  for(const side of [0,180])body+=turn(side,rectangle(0,0,9,128,'464654')+rectangle(3,0,4,128,'605e67'));
  for(const [i,x]of [18,36,54,72,90,108].entries()) {
    body+=rectangle(x-6,0,12,128,shade(plate,-26))+rectangle(x-4,0,8,128,'410f1a');
    // Keep each stop at least two art units clear of a seam at all four phases.
    const y=(frame*32+[26,102,49,7,78,38][i])%128;
    for(const d of [-128,0,128]) {
      const z=y+d;
      body+=rectangle(x-4,z,8,54,'772128')+rectangle(x-3,z+8,6,21,'b04232')+
        rectangle(x-2,z+11,3,12,'da7145');
    }
  }
  const end=bevel(0,0,128,13,2,3,'585760',26)+bolt(9,6,4,'8c8991')+bolt(119,6,4,'8c8991');
  if(section==='both'||section==='upper')body+=end;
  if(section==='both'||section==='lower')body+=turn(180,end);
  return body;
}

function furnace(ctx,key,frame) {
  const {bevel,rectangle,polygon}=ctx.use('core');
  const {housing:panel,socket,teeth,screen}=housing(ctx);
  const {array,glyph}=ui(ctx);
  const vent=panel('open')+teeth()+socket(16,15,96,76);
  if(key==='blazing_agitator_side')return bevel(0,64,128,64,0,4,'53515d',26)+teeth()+
    bevel(14,75,100,19,4,4,'272437',-18)+bevel(20,79,88,11,2,2,'f5c740',29);
  if(key==='coalgenerator')return vent+array(4,i=>bevel(25,20+16*i,78,14,3,3,'100e19',-23));
  if(key==='coalgenerator_glow')return array(4,i=>bevel(32,24+16*i,64,8,2,2,
    ['982221','bd2d17','eb491b','bc2813'][frame],28));
  if(key==='blazing_infuser')return screen({h:66})+teeth()+glyph('M29 64L54 36 M46 36L54 44 M66 45L87 66 M66 66L87 45');
  const active=key==='blazing_generator_busy';
  const heat=active?['c07b21','eca522','ffda3b','ecaa24'][frame]:'72642b';
  return vent+bevel(26,21,76,63,5,4,heat,-20)+polygon([[30,72],[35,54],[47,64],[55,44],[51,29],[67,42],[72,60],
    [85,49],[86,38],[96,54],[98,71],[91,80],[39,80]],active?'ffffaa':'968435',0.63);
}

function monitor(ctx,key) {
  const {ports,digit,array}=ui(ctx);
  const {bevel}=ctx.use('core');
  const {housing:panel,socket}=housing(ctx);
  if(key.startsWith('powerlevel_'))return digit(key.at(-1));
  const face=panel('open')+socket(15,15,98,98,'261920');
  const meter=key==='power_level'?bevel(22,22,84,84,6,4,'700e1b',-29)+digit('8','831a25'):
    array(5,i=>bevel(25,88-i*15,78,13,3,3,i<+key.at(-1)?'e43325':'351f29',25));
  return face+meter+ports('9e32bf');
}
function ender(ctx,key) {
  const {array,halo,solid,glyph,ports}=ui(ctx);
  const {disk}=ctx.use('hardware');
  const {polygon,group,move}=ctx.use('core');
  const {screen,teeth}=housing(ctx);
  const pearl=disk(64,64,54,'075750',11,35,12)+disk(64,64,37,'073837',10,-26)+
    polygon([[24,60],[41,29],[66,26],[45,43],[40,61]],'60ead0')+
    polygon([[31,45],[43,30],[53,29],[44,45]],'eaffdf');
  switch(key) {
    case 'blueglow':case 'redglow':return solid(key);
    case 'endergenic':return windowPane(ctx);
    case 'floatingsphere':return halo();
    case 'floatingpearl':return pearl;
    case 'redflash':case 'whiteflash':return array(7,i=>
      ctx.use('surface').compose({body:disk(64,64,63-i*7,key==='redflash'?'ff2317':'ffffff',12,0),
        opacity:0.05+i*0.065}));
    case 'ender_monitor':return screen()+ports('a542b9')+move(26,26,group('scale(0.6)',pearl));
    case 'pearl_injector':return screen({h:66})+teeth()+glyph('M37 29H91V73H37Z M43 32L60 48 M46 48H60V34')+
      move(46,34,group('scale(0.35)',pearl));
    default:throw Error(key);
  }
}

module.exports=collection(inputs,face=>{
  for(const key of inputs.keys) {
    const [folder,name]=key.split('/');
    const alpha=/windows|endergenic\/endergenic|flash|floatingsphere/.test(key)?'translucent':
      /powerlevel_|floatingpearl|_glow|agitator/.test(key)?'cutout':'opaque';
    face(key,alpha,(ctx,i)=>{
      if(folder==='monitor')return monitor(ctx,name);
      if(folder==='dimcell')return dimension(ctx,name.slice('dimensionalcell'.length));
      if(folder==='powercell')return cell(ctx,name,i);
      if(folder==='endergenic')return ender(ctx,name);
      if(key==='top')return housing(ctx).housing('top');
      return furnace(ctx,name||key,i);
    });
  }
});

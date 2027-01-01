'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const inputs=require('./model-inputs.json');

function draw(ctx,key,i) {
  const {rectangle,polygon,turn,bevel,move,shade}=ctx.use('core');
  const {bolt,strap,tube,disk}=ctx.use('hardware');
  const {fill,compose}=ctx.use('surface');
  const {slots}=ctx.use('composition/workcase');
  const {radial}=ctx.use('pilot/flux');
  const {oxidation,hammered,anvil,crossedLinks,track,lantern}=ctx.use('composition/metalwork');
  const stage=key.replace('oxidised','oxidized').match(/exposed|oxidized|weathered/)?.[0]??'unaffected';
  const kind=key.replace(/(exposed|weathered|oxidized|oxidised)_/,'');
  const [c]=oxidation[stage],dark=shade(c,-56);
  const rim=(width,depth)=>radial(polygon([[0,0],[128,0],[128-width,width],[width,width]],c)+
    polygon([[0,0],[128,0],[123,5],[5,5]],shade(c,depth))+
    polygon([[width-4,width-4],[132-width,width-4],[128-width,width],[width,width]],shade(c,-depth)));
  const diagonals=()=>turn(-45,strap(0,57,128,14,c,30))+turn(45,strap(0,57,128,14,c,30));
  if(key.startsWith('copper_lamp/')) {
    const on=key.includes('_on');
    const light=on?'ffcd60':dark;
    const grid=ctx.use('lighting')({fixture:'bulb',accent:light,mode:on?'powered':'off',color:c,trim:dark});
    return grid+disk(64,64,11,dark,6,28,3)+bolt(64,64,7,key.endsWith('_powered')?'ed2a20':'71262d');
  }
  switch(kind) {
    case 'copper_ladder':return require('./fittings.cjs').ladder(ctx,key,c);
    case 'copper_chain':return crossedLinks(c);
    case 'copper_bars':return require('./fittings.cjs').post(key,
      slots(3,j=>tube(16+j*40,0,16,128,c,32))+
      strap(23,16,41,16,c,28)+strap(64,96,42,16,c,28)+strap(-4,56,30,16,c,30)+
      strap(102,56,30,16,c,30)+slots(3,j=>bolt(24+j*40,[63,23,103][j],6,shade(c,13))));
    case 'copper_rail':return track(c,false);
    case 'copper_rail_corner':return track(c,true);
    case 'copper_lantern':case 'copper_soul_lantern':return lantern(c,kind.includes('soul'),i);
    case 'copper_hopper_inside':return fill(dark)+bevel(24,24,80,80,0,9,shade(c,-27),-30)+
      bevel(44,44,40,40,0,7,shade(c,-75),-29);
    case 'copper_hopper_outside':return hammered(stage)+strap(-7,0,142,13,c,26)+
      strap(-7,36,142,12,c,32)+bevel(32,48,64,48,0,5,c,-23)+tube(48,96,32,32,c,26);
    case 'copper_hopper_top':case 'copper_cauldron_top':return rim(19,31);
    case 'copper_cauldron_inner':return fill('38353b')+bevel(22,22,84,84,15,12,'49444a',-24);
    case 'copper_cauldron_bottom':return fill('473f40')+radial(bevel(0,0,32,32,0,4,'53494a',24));
    case 'copper_cauldron_side':return fill('4b4144')+strap(-5,0,138,17,'575155',27)+
      polygon([[0,35],[21,39],[37,83],[98,84],[128,63],[128,105],[0,105]],'393138')+
      disk(64,53,28,'5a5153',6,21,6)+bolt(64,53,16,'484045');
    case 'copper_anvil':return hammered(stage)+strap(-7,0,142,10,c,22);
    case 'copper_anvil_top':return anvil(stage,0);
    case 'chipped_copper_anvil_top':return anvil(stage,1);
    case 'damaged_copper_anvil_top':return anvil(stage,2);
    case 'chiseled_copper':return hammered(stage)+diagonals()+rim(14,33)+bevel(45,45,38,38,0,6,c,36);
    case 'copper_grate':return ctx.use('mesh')({color:c,pitch:5,depth:37,wire:5,border:false})+rim(8,25);
    case 'copper_trapdoor':return diagonals()+rim(19,32)+bevel(50,50,28,28,2,5,c,35)+
      radial(bolt(11,11,6,shade(c,7)));
    case 'copper_door_bottom':return hammered(stage)+rim(14,28)+bevel(87,6,22,29,7,4,'605049',33)+
      bevel(92,11,12,19,4,3,c,-22)+strap(0,88,17,24,'745946',28);
    case 'copper_door_top':return diagonals()+rim(16,30)+bevel(48,48,32,32,1,6,c,30)+
      strap(0,16,17,24,'745946',29);
    default:throw Error('Unbound copper part '+key);
  }
}
module.exports=collection(inputs,face=>{
  for(const key of inputs.keys) {
    const cut=inputs.masks[key]||key.endsWith('_top')&&/(hopper|cauldron)/.test(key)||
      /(_lantern|_bars|_ladder|_chain|_grate|_rail|_rail_corner|_door_top|_trapdoor)$/.test(key);
    face(key,cut?'cutout':'opaque',(ctx,i)=>draw(ctx,key,i));
  }
});

'use strict';
const inputs=require('./model-inputs.json');
const collection=require('../../Workshop/blocks/collection.cjs');

function hatch(ctx,name) {
  const {species,iron,reflection,cut,box,divided,brace,arch,hinge,frame,shoji,slats,boards,bamboo,
    tracery,warning}=ctx.use('composition/openings');
  const {bevel,rectangle,shade,turn}=ctx.use('core');
  const {bolt,strap,corners}=ctx.use('hardware');
  const [type]=name.split('/');
  const metal=type.startsWith('metal');
  const c=metal?iron:species[name.split('/')[1].slice(0,-(type.length+10))];
  if(!c)throw Error('Unknown hatch '+name);
  const metalwork='5a4638';
  const rim=frame(c,128,18,metal)+(metal?corners('aea991',4,10):'');
  const planks=metal?rectangle(0,0,128,128,c):boards(c);
  const square=arch(24,24,80,80,5);
  const slot=box(24,24,80,80);
  switch(type) {
    case 'bamboo':
      return cut(slot,planks)+bamboo(c,128)+slats(22,21,84,86,4,c,true)+slats(22,25,84,78,2,c);
    case 'barn':return planks+brace(c)+rim;
    case 'barrel':return planks+strap(0,22,128,15,metalwork,32)+strap(0,91,128,15,metalwork,32)+
      [12,62,114].map(x=>bolt(x,29,4,metalwork)+bolt(x,98,4,metalwork)).join('');
    case 'barred':return cut(slot,planks+rim)+slats(20,18,88,92,3,c);
    case 'beach':return cut(arch(24,24,80,80,24),planks+rim)+slats(26,18,76,92,2,c,true)+
      strap(18,60,92,9,c,29);
    case 'blossom':return cut(arch(30,30,68,68,10),planks+rim)+slats(38,24,52,80,2,c,true)+
      strap(25,59,78,10,c,29);
    case 'classic':return cut(square,planks+rim)+strap(19,57,90,14,c,29)+turn(90,strap(19,57,90,14,c,29));
    case 'cottage':return planks+strap(0,20,128,8,metalwork,26)+strap(0,99,128,8,metalwork,26)+
      bolt(12,24,4,'9d9175')+bolt(116,103,4,'9d9175');
    case 'four_panel':return planks+divided(11,11,106,106,c,2,2);
    case 'metal_trapdoor':
    case 'glass':return cut(square,planks+rim)+reflection(31,30)+reflection(79,80,0.7);
    case 'metal_full_trapdoor':return planks+rim+bevel(18,18,92,92,6,4,c,-28)+
      turn(90,hinge(30,'544d48')+hinge(98,'544d48'));
    case 'metal_warning_trapdoor':return planks+rim+bevel(18,18,92,92,6,4,c,-22)+warning();
    case 'mystic':return cut(square,planks)+tracery(c)+rim;
    case 'paper':return shoji(shade(c,27),10,10,108,108,3,3)+rim;
    case 'swamp':return cut(arch(40,40,48,48,11),planks+bevel(18,18,92,92,12,7,c,-29)+rim);
    case 'tropical':return cut(slot,planks)+rim+slats(21,17,86,94,2,c,true);
    case 'whispering':return planks+rim+bevel(18,18,92,92,4,6,c,-34)+
      turn(90,hinge(64,metalwork))+turn(-90,hinge(64,metalwork));
    default:throw Error('Unknown hatch '+name);
  }
}
module.exports=collection(inputs,face=>{
  for(const key of inputs.keys) {
    const solid=['barn','barrel','cottage','four_panel','paper','whispering','metal_full_trapdoor',
      'metal_warning_trapdoor'].includes(key.split('/')[0]);
    face(key,solid?'opaque':'cutout',ctx=>hatch(ctx,key));
  }
});

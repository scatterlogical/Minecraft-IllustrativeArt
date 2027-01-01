'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const inputs=require('./model-inputs.json');

function machine(ctx,name,t) {
  const {bevel,rectangle,turn,polygon,move,group,shade}=ctx.use('core');
  const {housing,teeth,socket,screen,led}=ctx.use('composition/rftools');
  const {glyph,array,digit}=ctx.use('composition/rfdisplay');
  const {disk}=ctx.use('hardware');
  const dark=housing('open')+socket(14,14,100,100,'111522');
  if(name.startsWith('movercontrol')) {
    const page=name==='movercontrol'?'1':name.at(-1);
    return dark+array(4,i=>bevel(25,23+i*16,78,12,2,2,i===2?'337634':'e9da39',20))+
      move(84,96,group('scale(0.36)',move(-64,-64,turn(180,digit(page,'5c9fff')))))+
      glyph('M69 90L63 96L69 102 M99 90L105 96L99 102');
  }
  const face=screen({h:66})+teeth();
  const slots=array(5,i=>bevel(40,37+i*10,48,7,2,1,'dcf8e6',20));
  const star=glyph('M28 15V42 M15 28H41 M19 19L37 37 M19 37L37 19');
  switch(name) {
    case 'machinebuilder':return face+glyph('M30 64L55 36 M40 28L63 48 M48 28L65 44 M64 55H97V76H64Z M81 55V76');
    case 'machinecomposer':return face+glyph('M28 29H53V52H28Z M36 44L45 37 M70 47H97V72H70Z')+
      led(83,59,6,'72d5b2');
    case 'machinescanner':return face+disk(73,44,19,'d6fceb',9,20)+disk(73,44,13,'286752',8,-19)+
      glyph('M59 57L37 73');
    case 'machinevehiclebuilder':return screen()+polygon([[36,66],[48,62],[60,45],[84,45],[90,60],[96,66],
      [96,79],[36,79]],'d5f6e8')+bevel(66,49,14,12,2,2,'326456',-10)+
      disk(49,79,8,'1d342c')+disk(84,79,8,'1d342c');
    case 'machinemover':return screen({h:78})+slots;
    case 'machinemovercontroller':return screen({h:78})+slots+star;
    case 'moverstatus':return dark+glyph('M46 44L54 34H76L84 43V53L63 67V76')+led(63,91,6,'bcffff');
    case 'machineprojector':return dark+array(9,i=>bevel(29+i%3*26,29+Math.floor(i/3)*26,18,18,3,3,
      shade('143336',Math.round(67*Math.sin(Math.PI*t))),16));
    case 'machineshieldprojector':return housing('top')+disk(64,64,41,'383744',10,-29)+led(64,64,30,'5ba785');
    case 'machinespacechamber':
    case 'machinespacechambercontroller':{
      const mesh=name.endsWith('controller');
      const aperture=ctx.use('surface').compose({body:housing('open')+socket(18,18,92,92),
        mask:'M24 24H104V104H24Z',reverse:true});
      const grid=mesh?array(3,i=>array(3,j=>bevel(27+i*26,27+j*26,22,22,3,3,'394f7b',24))):'';
      return aperture+rectangle(24,24,80,80,'09e3f7',129/255)+grid;
    }
    default:throw Error(name);
  }
}
function shield(ctx,key,t) {
  const {rectangle,turn,polygon,group,move,bevel}=ctx.use('core');
  const {digit}=ctx.use('composition/rfdisplay');
  if(key==='shield/shieldfull')return rectangle(0,0,128,128,'ffffff');
  if(key==='shield/shieldtransparent')return rectangle(0,0,128,128,'ffffff',127/255);
  if(key==='shieldtexture')return ctx.use('composition/field').mist(0,0,true);
  const groupNumber=+key.at(-1)||0;
  if(key.startsWith('shieldtemplate')) {
    const color=['009cff','ff2224','20ed32','e6df28'][groupNumber];
    const rail=bevel(0,0,128,9,1,2,color,31)+polygon([[4,8],[16,8],[66,60],[63,69]],color);
    return [0,90,180,270].map(angle=>turn(angle,rail)).join('');
  }
  if(key.startsWith('shieldtest/'))return move(64,64,group('scale(1.4)',move(-64,-64,turn(180,
    digit(groupNumber,'ffffff')))));
  if(key.startsWith('shieldstripes/'))return ctx.use('composition/field').rain(groupNumber,t);
  if(key.startsWith('shield/'))return ctx.use('composition/field').mist(groupNumber,t);
  throw Error(key);
}
const overlays={supportblock:['09e3f7',129],supportredblock:['ff0000',92],supportyellowblock:['fff600',126],
  'effects/black':['000000',255]};
module.exports=collection(inputs,face=>{
  for(const key of inputs.keys) {
    const overlay=overlays[key];
    const alpha=/^shield(template|test)/.test(key)?'cutout':
      /spacechamber|support|^shield/.test(key)&&!key.endsWith('shieldfull')?'translucent':'opaque';
    face(key,alpha,(ctx,i,t)=>{
      if(overlay)return ctx.use('core').rectangle(0,0,128,128,overlay[0],overlay[1]/255);
      return key.startsWith('shield')?shield(ctx,key,t):machine(ctx,key,t);
    });
  }
});

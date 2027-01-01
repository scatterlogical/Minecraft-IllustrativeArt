'use strict';
const keys=require('../../Backlog/wave2e.json').xtonesreworked;
function lamp({use},name) {
  const {rectangle,bevel,polygon}=use('core');
  const {bolt,corners}=use('hardware');
  // FlatLamp rotates a 16 x 3 slab. Every side uses the last three rows in model UV space.
  if(name==='lamp_side')return rectangle(0,104,128,24,'39373c')+rectangle(0,104,128,7,'777679')+
    rectangle(0,104,128,2,'8c898a')+rectangle(0,124,128,4,'27262c')+
    bolt(12,115,4,'888688')+bolt(116,115,4,'888688');
  const frame=rectangle(0,0,128,128,'39373c')+bevel(0,0,128,128,1,6,'55535b',25)+corners('83828a',5,10);
  if(name==='lamp_down')return frame+bevel(14,14,100,100,9,6,'424049',-26);
  const on=name==='lamp_up_on';
  const lens=bevel(16,16,96,96,9,7,on?'f6e8c4':'302b36',-21)+
    polygon([[23,77],[29,27],[80,23],[56,33],[44,50]],on?'fffef5':'46434d')+
    polygon([[98,51],[106,42],[103,89],[92,104],[69,106],[87,95]],on?'fce0a2':'24202b');
  return frame+bevel(12,12,104,104,9,4,'28262c',-24)+lens;
}
function draw(context,key) {
  const [,family,name]=key.split('/');
  return family==='lamp_flat'?lamp(context,name):context.use('decor/xtones')(key);
}
module.exports=keys.map(key=>({
  key,draw,alpha:key.startsWith('block/glaxx/')?'translucent':key.endsWith('/lamp_side')?'cutout':'opaque',
  ...(key.endsWith('/lamp_up_on')?{state:{other:'block/lamp_flat/lamp_up_off',regions:[[2,2,14,14]]}}:{})
}));

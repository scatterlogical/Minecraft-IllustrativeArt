'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const ns='rftoolsstorage:block/';

function orientedStorage() {
  const multipart=[];
  const facings={north:{},south:{y:180},west:{y:270},east:{y:90},up:{x:-90},down:{x:90}};
  for(const [facing,rotation]of Object.entries(facings)) {
    function bind(id,properties={}) {
      const apply={model:ns+'storage/'+id,...rotation};
      multipart.push({apply,when:{facing,...properties}});
    }
    bind('modular_storage');
    for(const type of ['none','generic','ore'])bind('overlay'+type,{type});
    bind('overlayamount_empty',{amount:'empty'});
    for(let i=0;i<8;i++) {
      bind('overlayamount'+i,{amount:'g'+i});
      bind('overlayamount_remote'+i,{amount:'r'+i});
    }
  }
  return {modular_storage:{multipart}};
}

function cabinet(ctx,top) {
  const {housing,teeth}=ctx.use('composition/rftools');
  const {compose}=ctx.use('surface');
  const {bevel,polygon}=ctx.use('core');
  const h=top?112:80;
  const frame=housing('open')+bevel(11,11,106,h-6,6,5,'abcbd8',-22)+(top?'':teeth());
  const aperture=compose({body:frame,reverse:true,mask:'M16 16H112V'+h+'H16Z'});
  const reflections=polygon([[23,49],[42,24],[49,24],[30,48]],'d7f8fc')+
    polygon([[38,41],[46,32],[49,35],[43,42]],'c5dfe7')+
    polygon([[90,h-13],[101,h-24],[105,h-24],[101,h-14],[93,h-9]],'d2eaf4');
  return aperture+reflections;
}
function chest(ctx,x,y) {
  const {bevel,rectangle}=ctx.use('core');
  return bevel(x,y,42,34,4,3,'d7f5ea',25)+bevel(x+4,y+5,34,24,2,2,'266356',-26)+
    rectangle(x+3,y+13,36,4,'dbffed')+bevel(x+17,y+11,8,11,2,2,'e5fff7',18);
}
function front(ctx,storage) {
  const {housing,teeth,screen,socket}=ctx.use('composition/rftools');
  const {bevel,polygon}=ctx.use('core');
  if(!storage) {
    const echo=polygon([[31,34],[24,44],[24,57],[31,66],[34,62],[29,55],[29,46],[34,37]],'dcf7ed');
    return screen({h:66})+teeth()+chest(ctx,43,35)+echo+ctx.use('core').group('translate(128 0) scale(-1 1)',echo);
  }
  // The bar is eight pixels wide at 128x and lies three model units from the left.
  const body=housing('open')+teeth()+socket(19,17,18,78)+bevel(24,24,8,64,1,1,'16212a',-12)+
    socket(46,16,63,61)+bevel(49,19,57,55,5,4,'347e62',-30)+chest(ctx,56,29)+
    bevel(51,76,58,16,3,3,'2c2934',-24);
  return {body,blockstates:orientedStorage()};
}

function bar(ctx,remote) {
  const {rectangle,bevel}=ctx.use('core');
  let body=rectangle(0,0,128,128,'212634');
  // The level models use only the first unit of each two-unit column. Reserve the lower half for empty.
  for(let i=0;i<8;i++)for(let j=i;j<8;j++) {
    const x=i*16,y=j*8;
    const lamp=bevel(x,y,8,8,1,1,remote?'ffd85e':'50e67c',30);
    body+=lamp+ctx.use('core').move(8,0,lamp);
  }
  if(remote)return body;
  const north={texture:'#overlaya',uv:[0,8,1,16],cullface:'north'};
  const elements=[{from:[12,5,-0.2],to:[13,13,16],faces:{north}}];
  return {body,models:{'storage/overlayamount_empty':{elements,textures:{overlaya:ns+'overlayamount'}}}};
}

function label(ctx,ore) {
  const {bevel,polygon}=ctx.use('core');
  const body=ore?[0,1,2,3].map(i=>ctx.use('core').move(12*i,0,
    polygon([[56,87],[58,81],[64,80],[68,84],[64,88]],i%2?'c98e4e':'abafb9')+
    polygon([[57,86],[58,81],[64,80]],'ffebbd'))).join(''):bevel(56,80,48,8,2,2,'e1e5dd',26);
  const key='overlay'+(ore?'ore':'generic');
  const north={texture:'#overlay',cullface:'north',uv:[0,0,16,16]};
  const elements=[{from:[0,0,-0.12],to:[16,16,16],faces:{north}}];
  const model={elements,textures:{overlay:ns+key},render_type:'minecraft:cutout'};
  return {body,models:{['storage/'+key]:model}};
}

const keys=['machinecraftingmanager','machinecraftingmanager_top','machinestoragescanner','machinemodularstorage',
  'overlayamount','overlayamountremote','overlaygeneric','overlayore'];
module.exports=collection({keys},face=>{
  face(keys[0],'cutout',ctx=>cabinet(ctx,false));
  face(keys[1],'cutout',ctx=>cabinet(ctx,true));
  face(keys[2],'opaque',ctx=>front(ctx,false));
  face(keys[3],'opaque',ctx=>front(ctx,true));
  face(keys[4],'opaque',ctx=>bar(ctx,false));
  face(keys[5],'opaque',ctx=>bar(ctx,true));
  face(keys[6],'cutout',ctx=>label(ctx,false));
  face(keys[7],'cutout',ctx=>label(ctx,true));
});

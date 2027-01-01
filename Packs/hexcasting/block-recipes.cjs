'use strict';
// Railways registers a compat material under the host namespace. The same track geometry serves both.
const keys=require('./model-inputs.json').keys;
module.exports=keys.map(name=>{
  const style=name.match(/^track\/edified\/(standard_track(?:_crossing|_mip)?|portal_track(?:_mip)?)_edified$/)?.[1];
  if(!style)throw Error('Unbound edified track '+name);
  const portalMip=style==='portal_track_mip';
  const alpha=portalMip?'translucent':style.endsWith('crossing')?'opaque':'cutout';
  return {key:'block/'+name,composition:true,alpha,draw({use}) {
    const sprite=use('legacy/tracks')('8952a4',style,'edified');
    const {rectangle}=use('core');
    if(portalMip)sprite.body=rectangle(0,0,sprite.w,sprite.h,'9367ab',1/255)+sprite.body;
    if(['standard_track','portal_track'].includes(style)) {
      sprite.body=rectangle(176,32,24,32,'56465f')+sprite.body;
      // Unlike the base portal sheet, the Edified model has an additional right-hand rail strip.
      if(style==='portal_track')sprite.body+=use('hardware').tube(248,168,8,88,'a582b7',23);
    }
    return sprite;
  }};
});

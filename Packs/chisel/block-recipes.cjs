'use strict';
const keys=require('../../Backlog/wave2f.json').chisel;
function coverage(key) {
  if(key.endsWith('_tool')) return 'cutout';
  if(key.includes('/glass')) return key.endsWith('-ctm')?'mapped':'cutout';
  if(key.includes('/ice')) return 'translucent';
  return 'opaque';
}
const kit=require('../../Workshop/fittings.cjs')(require('../../Workshop/base.cjs'));
let draw;
function render({use},key) {
  const components=use('decor/components');
  draw??=require('./art.cjs')(kit,components);
  let sprite=draw(key);
  // Atlas overview cells use fractional sizes. Give opaque faces a continuous mortar underlay.
  if(coverage(key)==='opaque'&&typeof sprite==='string') {
    sprite=use('core').rectangle(0,0,128,128,'514a48')+sprite;
  }
  return animated(key)?{...sprite,mcmeta:{animation}}:sprite;
}
const animation={interpolate:true,frametime:10};
const animated=key=>/^block\/(ctm\/)?log_bordered\/crimson_planks(\/[0234])?$/.test(key);
module.exports=keys.filter(key=>key.startsWith('block/')).map(key=>({
  key,alpha:coverage(key),draw:render,...(animated(key)?{animation,frameCount:5}:{})
}));

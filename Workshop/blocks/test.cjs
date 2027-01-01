const assert=require('node:assert/strict');
const {compare,checkPixels}=require('./verify.cjs');
const {profiles}=require('../../BlockGenerators/extension/uv.cjs');

function solid(width,height=width) {
  return {width,height,data:Buffer.alloc(width*height*4,255)};
}
for(const size of [64,128]) {
  const original=solid(size);
  const changed=solid(size);
  changed.data[0]=0;
  assert.throws(()=>compare(original,changed,{regions:profiles.Mixer}),/No visible/);
  changed.data[4*(size*size/16+size/4)]=0;
  assert.throws(()=>compare(original,changed,{regions:profiles.Mixer}),/outside/);
  changed.data[0]=255;
  compare(original,changed,{regions:profiles.Mixer});
  const animated=solid(size,size*2);
  const state={regions:profiles.Mixer,eachFrame:true};
  animated.data.set(changed.data);
  assert.throws(()=>compare(animated,original,state),/No visible/);
  animated.data.set(changed.data,changed.data.length);
  compare(animated,original,state);
  changed.data[4*(size*size/16+size/4)+3]=0;
  assert.throws(()=>compare(original,changed,{regions:profiles.Mixer}),/mask/);
  assert.throws(()=>checkPixels(original,{alpha:'cutout'},size),/transparent/);
  assert.throws(()=>checkPixels(changed,{alpha:'opaque'},size),/coverage/);
  assert.throws(()=>checkPixels(changed,{alpha:'blank'},size),/blank/);
  checkPixels(changed,{alpha:'cutout'},size);
  const seam=solid(size);
  for(let y=0;y<size;y++) seam.data.fill(0,4*y*size,4*y*size+3);
  assert.throws(()=>checkPixels(seam,{repeat:'xy'},size),/seam/);
  checkPixels(seam,{repeat:'y'},size);
  const layout={alpha:'sheet',layout:'Vertical'};
  const tank=solid(size,4*size);
  checkPixels(tank,layout,size);
  assert.throws(()=>checkPixels(original,layout,size),/resolution/);
  tank.data.fill(0,0,4*size*size);
  assert.throws(()=>checkPixels(tank,layout,size),/cell 0/);
  checkPixels(tank,{...layout,blankCells:[0]},size);
}

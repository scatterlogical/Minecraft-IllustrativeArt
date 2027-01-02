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

// The resource loader interprets an empty frame list as the complete strip in order.
for(const size of [64,128]) {
  const image=solid(size,size*2);
  const checks={alpha:'opaque',animation:{frames:[]},frameCount:2};
  assert.throws(()=>checkPixels(image,checks,size),/static/);
  image.data[0]=0;
  checkPixels(image,checks,size);
  const blank={...image,data:Buffer.alloc(image.data.length)};
  assert.throws(()=>checkPixels(blank,{alpha:'mapped'},size),/Empty UV/);
  checkPixels(blank,{alpha:'blank'},size);
}

for(const bounded of [false,true]) {
  const masonry=require('../../BlockGenerators/masonry.cjs')({bounded,cracks:1,rows:2,columns:2});
  const ids=Array.from(masonry.matchAll(/ id="([^"]+)"/g),match=>match[1]);
  assert.equal(ids.length,4);
  assert.equal(new Set(ids).size,4);
  for(const m of masonry.matchAll(/url\(#([^)]+)\)/g))assert(ids.includes(m[1]));
}
const makeTrack=require('../../BlockGenerators/legacy/tracks.cjs');
for(const form of ['standard_track','standard_track_mip','standard_track_crossing','portal_track','portal_track_mip']) {
  const result=makeTrack('3e4c93',form,'phantom');
  assert.deepEqual(result.blankCells,[1]);
  assert.equal(result.w,result.h*2);
}

const {deduplicate}=require('./collection.cjs');
const cut='<defs><clipPath id="rim"><rect width="4"/></clipPath></defs>';
assert.equal(deduplicate(cut+'<g/>'+cut+'<g/>'),cut+'<g/><g/>');
assert.throws(()=>deduplicate(cut+cut.replace('"4"','"3"')),/Conflicting clip paths/);

for(const size of [64,128]) {
  const square=solid(size*8);
  const checks={alpha:'sheet',layout:'Full',blankCells:[41]};
  for(let i=3;i<square.data.length;i+=4) {
    const x=(i>>2)%square.width,y=Math.floor((i>>2)/square.width);
    if(y>=6*size||(y>=5*size&&x>=size&&x<2*size))square.data[i]=0;
  }
  checkPixels(square,checks,size);
  square.data[square.data.length-1]=1;
  assert.throws(()=>checkPixels(square,checks,size),/padding/);
}

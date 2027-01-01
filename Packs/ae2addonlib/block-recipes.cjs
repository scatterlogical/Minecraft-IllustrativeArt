// AE2 Addon Lib 1.0.3. WaterBasedFluidType supplies these neutral textures to tinted fluids.
'use strict';
const animation={frametime:2};
const entries=['flowing','still'].map(type=>{
  const flow=type==='flowing';
  return {key:'block/water_'+type,alpha:flow?'translucent':'opaque',animation,frameCount:32,draw:c=>{
    const frames=Array.from({length:32},(_,i)=>[c.use('fluid')({
      color:'c9c9c9',glow:'efefef',depth:16,bubbles:0,bands:flow?6:4,bend:flow?0.62:0.9,
      seed:95,phase:i/32,flow,opacity:flow?180/255:1
    })]);
    const strip=c.sheet(frames);
    if(flow)return {w:256,h:256*32,body:c.use('core').group('scale(2)',strip.body),mcmeta:{animation}};
    return {...strip,mcmeta:{animation}};
  }};
});
entries.push({key:'block/water_overlay',alpha:'translucent',
  draw:c=>c.use('core').rectangle(0,0,128,128,'c9c9c9',180/255)});
module.exports=entries;

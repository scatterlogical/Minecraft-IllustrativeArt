'use strict';
function emitter(k,on,vertical) {
  const {r,move,panel,bolt,repeat,spin,p}=k;
  const lens=on?'bfffff':'4ba5ac';
  const face=r(0,0,16,6,'626470')+panel(0,0,16,6,'d0d1d4',0.45)+
    panel(0.64,1.08,14.72,3.84,'646677',0.49,-25)+
    panel(1.14,1.76,13.72,2.48,lens,0.31)+r(1.63,2.66,12.74,0.68,on?'ffffff':'7ac9ca')+
    repeat(4,i=>move([1,4.39,10.38,13.77][i],0,
      panel(0,0.09,1.23,5.82,'b5b6c1',0.29)+bolt(0.61,1,0.38,'898997')+bolt(0.61,5,0.38,'898997')));
  function band(width) {
    return r(0,0,width,2,'7b7d83')+panel(0,0,width,2,'c4c5c8',0.27)+
      panel(width/2-1.59,0.36,3.18,1.28,on?'87ecef':'687780',0.22)+
      p([[width/2-1.33,0.59],[width/2+0.97,0.59],[width/2+0.48,0.93],[width/2-1.33,1.17]],lens);
  }
  const body=face+r(0,6,16,6,'858791')+panel(0,6,16,6,'b9bbbe',0.51)+
    repeat(5,i=>panel(2.1+i*2.59,7.18,1.3,3.64,'737982',0.28,-28))+
    move(0,12,band(16))+move(0,14,band(16))+move(0,16,band(6))+move(16,0,band(6));
  return k.atlas(vertical?spin(90,16,16,body):body,32);
}
function pedestal(k) {
  return k.atlas(k.r(0,0,16,13,'83848a')+k.panel(0,0,16,13,'c4c5c4',0.67)+
    k.panel(1.48,1.53,13.04,9.94,'dadbd8',0.44,-19)+k.gleam(2,2,11,8.8,0.19)+
    k.repeat(4,i=>k.bolt(i%2?14.67:1.33,i<2?1.33:11.67,0.72,'a6a7a4')));
}
function light(k) {
  const {fill,r,p,repeat,move}=k;
  return k.animate(16,require('./playback.json')['block/laser_block_powered'],frame=>{
    const stream=repeat(9,i=>{
      const x=1.7+i*1.52,y=(frame+i*i*3)%16;
      const spark=p([[0,0],[0.45,-0.72],[0.5,1.37],[0.08,3.94]],'faffff',0.61);
      return move(x,y,spark)+move(x,y-16,spark)+move(x,y+16,spark);
    });
    return '<g opacity="0.8">'+fill('bbcfd0')+r(0,0,0.83,16,'8eb4b7')+
      r(15.17,0,0.83,16,'8eb4b7')+r(7.64,0,0.72,16,'ddf2f2')+stream+'</g>';
  });
}
module.exports=['laser_block_powered','laser_source_base','laser_fence_source_block',
  'laser_fence_source_block_powered','laser_source_block','laser_source_block_powered'].map(name=>({
  key:'block/'+name,alpha:name==='laser_block_powered'?'translucent':'cutout',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(name==='laser_block_powered')return light(k);
    if(name==='laser_source_base')return pedestal(k);
    // The powered fence model still reads the unpowered rotated top. The loose powered atlas is horizontal.
    return emitter(k,name.endsWith('_powered'),name==='laser_fence_source_block');
  }
}));

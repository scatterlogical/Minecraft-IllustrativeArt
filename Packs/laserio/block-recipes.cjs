'use strict';
function connector(k,gold) {
  const {r,repeat,panel,bolt,disk,gleam,move}=k;
  const metal=gold?'edb52b':'c8d3d6',shadow=gold?'976021':'808996';
  function pad(y,back) {
    return move(0,y,panel(0,0,12,12,metal,0.52)+panel(1.37,1.37,9.26,9.26,shadow,0.32,-24)+
      disk(6,6,4,metal,8,25)+disk(6,6,2.77,back?shadow:'373749',8,-22)+
      repeat(4,i=>bolt(i%2?10.61:1.39,i<2?1.39:10.61,0.79,shadow)));
  }
  const body=r(0,0,32,32,'313444')+pad(0,false)+pad(12,true)+
    panel(12,0,6,6,'464856',0.58)+disk(15,3,1.98,'b1f8fa',7,31)+
    panel(12,6,6,6,shadow,0.49)+panel(18,0,6,6,metal,0.48)+
    panel(24,0,6,6,shadow,0.48)+repeat(4,i=>panel(18,6+2*i,6,2,'454b57',0.28))+
    repeat(4,i=>panel(24+i*2,6,2,5,'44bdbf',0.41)+gleam(24.38+i*2,6.49,1.21,2.28))+
    repeat(4,i=>panel(18,14+i*2,12,2,metal,0.31)+bolt(19.17,15+i*2,0.56,shadow)+
      bolt(28.83,15+i*2,0.56,shadow))+
    repeat(3,i=>panel(12,12+i*2,6,2,'4c535d',0.31))+panel(12,20,6,4,'364152',0.54)+
    repeat(6,i=>panel(20+2*i,22,2,2,'ededed',0.24)+panel(30,11+2*i,2,2,'ededed',0.25))+
    repeat(4,i=>move(i*8,25,panel(0,0,2,7,'404352',0.31)+panel(6,0,2,7,'404352',0.31)+
      panel(2,0,4,7,'272635',0.4)+panel(2.69,0.72,2.62,5.56,'2a4775',0.43)+r(3.07,3,1.86,0.81,'659bbd')));
  return k.atlas(body,32);
}
function node(k,red) {
  const {r,repeat,panel,move,disk,gleam}=k;
  function layer(bright) {
    const color=red?(bright?'ff3726':'aa1305'):(bright?'ffffff':'828282');
    const edge=r(0,16,12,1,color)+r(0,27,12,1,color)+r(0,17,1,10,color)+r(11,17,1,10,color);
    const core=r(1,17,10,10,red?'5d0901':'535353')+disk(6,22,4.36,red?'3b0301':'353535',8,-19)+
      disk(6,22,2.56,red?'721707':'767676',7,24)+gleam(1.63,17.54,5.62,5.37,0.32);
    return r(0,0,24,16,'7d8890')+r(16,16,8,4,'7d8890')+
      repeat(8,i=>panel(0,i*2,16,2,'ced8dc',0.33)+gleam(3.1+i%3,0.43+i*2,5.86,1.1))+
      repeat(4,i=>move(16+i*2,0,panel(0,0,2,20,'cad6d9',0.35)+
        boltEnds()))+edge+'<g opacity="'+128/255+'">'+core+'</g>';
  }
  function boltEnds() {
    return k.bolt(1,1,0.68,'a0b0ba')+k.bolt(1,19,0.68,'a0b0ba');
  }
  const sheet=k.atlas(layer(false)+move(0,32,layer(true)),32);
  sheet.h*=2;
  if(!red)sheet.mcmeta={animation:{interpolate:true,frames:[{index:0,time:25},{index:1,time:25}]}};
  return sheet;
}
module.exports=['laser_connector','laser_connector_advanced','laser_node','laser_node_orig'].map(name=>({
  key:'block/'+name,alpha:name.includes('node')?'translucent':'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return name.includes('node')?node(k,name.endsWith('orig')):connector(k,name.endsWith('advanced'));
  }
}));

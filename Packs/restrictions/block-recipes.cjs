'use strict';
function arrow(k,inward) {
  const shape=[[0,2.37],[-2.04,0.02],[-0.76,0.21],[-0.69,-2.29],[0.69,-2.29],[0.76,0.21],[2.04,0.02]];
  const inside=shape.map(([x,y])=>[x*0.68,y*0.73]);
  return k.move(4,4,k.spin(inward?-45:135,0,0,
    k.facets(shape,inside,inward?'23703a':'9a2020',33,inward?'50ea56':'ff4637')+
    k.p([[-0.35,-1.6],[0.28,-1.6],[-0.21,0.43]],'ffffae',0.74)));
}
function field(k,part) {
  const {repeat,spin,panel,fill,bolt,p}=k;
  const glass=part.startsWith('oneway')||part==='sideone';
  const four=body=>repeat(4,i=>spin(i*90,8,8,body));
  const casing=glass?four(p([[0,0],[5.21,0],[4.18,0.76],[1.61,0.82],[0.72,1.82],[0.65,7.8],[0,8.72]],
    'c2dee6')+k.r(0,10,0.73,1.84,'96b7c4')+p([[0,0],[4.79,0],[1,0.49],[0,2.3]],'faffff')):
    fill('38353b')+panel(0,0,16,16,'726f6d',0.79)+panel(1.2,1.2,13.6,13.6,'878482',0.44,-19)+
    k.gleam(2,2,11.41,11.08,0.07)+four(bolt(1.41,1.41,0.63,'93918c'));
  if(part.startsWith('side'))return casing;
  const mechanism=glass?'':k.disk(8,8,2.53,'545156',8,-21)+k.disk(8,8,1.83,'73747a',8,22)+
    k.disk(8,8,0.99,part==='attractor'?'4ed05c':'e34a33',6,23);
  return casing+mechanism+four(arrow(k,part==='attractor'||part==='oneways'));
}
module.exports=['attractor','pusher','onewayn','oneways','side','sideone'].map(part=>({
  key:'block/'+part,alpha:part.startsWith('oneway')||part==='sideone'?'cutout':'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(field(k,part));
  }
}));

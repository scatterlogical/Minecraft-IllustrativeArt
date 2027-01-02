'use strict';
// Additional cuts leave earlier marks in place. Coordinates follow the renderer's X/Z projection.
const clusters=[
  [[6.4,3.6,3.3,2.45,16],[12.7,4.1,1.6,1.4,28],[2.5,12.8,2.2,1.52,-30],[7.4,13,0.8,1,35]],
  [[8.1,11.7,3.86,2.62,-8],[5.1,7.3,2.4,1.6,46],[13,7,2.2,2.7,22],[9.8,2.5,1.6,2.1,-5]],
  [[9.6,7.9,4.1,3.7,-19],[3.23,7.1,2.8,2.5,41],[13,12,3.03,2.99,-26],[5.1,11.2,2.2,3,19]]
];
function stain(k,slot,i) {
  const [x,y,w,h,angle]=slot,{p,move,spin,scale,shade}=k;
  const c=['85521e','784324','492e20','926322','605623','702820'][i%6];
  const shape=p([[-1,-0.1],[-0.7,-0.91],[-0.23,-0.815],[0.37,-1],[0.92,-0.61],[0.71,-0.17],[1,0.35],
    [0.49,0.72],[0.02,0.61],[-0.31,1],[-0.86,0.45],[-0.48,0.08]],c)+
    p([[-0.75,-0.37],[0.33,-0.7],[0.15,-0.38],[0.74,0.24],[-0.28,0.48],[0,-0.15]],shade(c,-21))+
    p([[-1.33,0.58],[-1.14,0.3],[-0.93,0.41],[-1,0.68]],c)+
    p([[0.88,0.81],[1.1,0.51],[1.23,0.97]],shade(c,16));
  return move(x,y,spin(angle,0,0,scale(w,h,shape)));
}
module.exports=[1,2,3].map(stage=>({
  key:'block/chopping_block_dirt_'+stage,alpha:'translucent',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const body=clusters.slice(0,stage).flat().map((slot,i)=>stain(k,slot,i)).join('');
    return k.atlas('<g opacity="0.815">'+body+'</g>');
  }
}));

'use strict';
// The egg is three nested cuboids sharing parts of one sheet.
const flecks=[[1,1.3],[4,3.5],[8.5,1.4],[11,3.7],[13.6,5],[2.8,6.4],[6.15,6.2],[1,9.8],
  [4,10.8],[7.9,9.2],[9,11.7],[13.7,9.1],[11.35,11.4],[3.1,14.1],[7.5,14],[13.3,13.5]];
function shell(k,stage) {
  const {p,fill,move,scale,pen}=k;
  let body=fill('faedbf')+flecks.map(([x,y],i)=>move(x,y,scale(i%3===0?-1:1,1,
    p([[-0.92,-0.16],[0.4,-0.87],[1.4,-0.52],[0.44,0.61],[-0.36,0.96]],'fff9de')+
    p([[-0.55,0.05],[-0.12,-0.32],[0.39,-0.16],[0.24,0.41],[-0.32,0.34]],i%3?'e7d49e':'d5b881')
  ))).join('');
  if(!stage)return body;
  const breaks=[[2.9,2.2,18],[8.8,2.6,-47],[1.65,7,81],[6.2,7.4,142],
    [12.4,10.1,-24],[2.65,12.6,64],[8.65,9.8,25],[14,13.8,169]];
  for(const [x,y,angle] of breaks) {
    const fissure='M-0.91 -1.24L0.09 -0.52 -0.38 0.12 0.34 0.35 0.71 1.25';
    const cracks=fissure+(stage===2?' M-0.38 0.12L-1.02 0.41 -1.58 0.18 -1.98 1.03 M0.09 -0.52L0.81 -1.1 1.48 -0.91':'');
    const width=stage===1?0.15:0.26;
    const split=k.spin(angle,0,0,pen(cracks,'785337',width)+
      (stage===2?p([[-0.17,-0.59],[0.55,-0.76],[0.33,-0.05],[-0.4,0.2]],'50382b'):''));
    body+=move(x,y,move(0.09,0.14,k.spin(angle,0,0,pen(cracks,'fffee6',width+0.1)))+split);
  }
  return body;
}
module.exports=[0,1,2].map(stage=>({
  key:'block/ostrich_nest_egg_cracked_'+stage,alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(shell(k,stage));
  }
}));

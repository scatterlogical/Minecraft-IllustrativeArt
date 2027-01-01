'use strict';
const timber=require('../timber.cjs');
const {group,move,rectangle,shade,polygon}=require('../core.cjs');
const {strapFace}=require('../hardware.cjs');
const {path,compose}=require('../surface.cjs');
// Sign and hanging sign unwraps use a 64 by 32 model grid. Keep the writing surface subdued.
module.exports=function signboard({color,post,chain='4a4b53',hanging=false,seed=77}) {
  function panel(x,y,w,h) {
    const mask='M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
    const grain=timber({color,grain:1,depth:9,seed,boards:2,groove:4});
    return compose({mask,body:move(x,y,group('scale('+w/128+' '+h/128+')',grain))});
  }
  const board=(y,width,h)=>{
    let wood=rectangle(2,y,2*width,2,shade(color,7))+rectangle(0,y+2,width*2+4,h,post);
    for(const x of [2,width+4])wood+=panel(x,y+2,width,h);
    return wood;
  };
  let body=board(hanging?12:0,hanging?14:24,hanging?10:12);
  if(!hanging) {
    body+=rectangle(2,14,4,2,post)+rectangle(0,16,8,14,post);
    for(let i=0;i<4;i++)body+=rectangle(i*2+.13,16,.45,14,shade(post,18));
  } else {
    body+=rectangle(4,0,32,4,post)+strapFace(0,4,40,2,post,18);
    const link=path('M0 1L1 0H2.5L3 1V5L2 6H.7L0 5Z M1 1V5H2V1Z',chain)+
      polygon([[.3,1],[1.1,.2],[2,.2],[.75,1.22],[.75,4.8],[.32,4.2]],shade(chain,58));
    const loop=link;
    for(const x of [0,6])body+=move(x,6,loop);
    for(const side of [1,-1]) {
      const arm=polygon([[0,6],[2,6],[6,1],[6,0],[4.8,0]],chain)+
        polygon([[.2,6],[5.1,0],[5.65,0],[.92,6]],shade(chain,38));
      body+=move(side===1?14:26,6,group('scale('+side+' 1)',arm));
    }
    body+=strapFace(18,6,4,1,chain,24);
  }
  return {body:group('scale(4)',body),w:256,h:128};
};

'use strict';
const timber=require('../timber.cjs');
const {group,move,rectangle,shade,polygon,bevel}=require('../core.cjs');
const {strapFace}=require('../hardware.cjs');
const {path,compose}=require('../surface.cjs');
// Sign and hanging sign unwraps use a 64 by 32 model grid. Keep the writing surface subdued.
module.exports=function signboard({color,post,chain='4a4b53',hanging=false,seed=77,
  opacity=255,postOpacity=opacity,cutout='',surface=null}) {
  const fade=(body,level)=>level===255?body:compose({body,opacity:level/255});
  function panel(x,y,w,h,front) {
    const mask='M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
    const inset=front?shade(color,13):color;
    const grain=surface?surface(inset):timber({color:inset,grain:1,depth:8,seed,boards:2,groove:4});
    const face=move(x,y,group('scale('+w/128+' '+h/128+')',grain));
    const border=bevel(x,y,w,h,.34,.58,color,22);
    return compose({mask,body:face+compose({body:border,reverse:true,
      mask:'M'+(x+.72)+' '+(y+.61)+'h'+(w-1.44)+'v'+(h-1.22)+'h-'+(w-1.44)+'Z'})});
  }
  const board=(y,width,h)=>{
    let wood=rectangle(2,y,2*width,2,shade(color,7))+rectangle(0,y+2,width*2+4,h,post);
    for(const x of [2,width+4])wood+=panel(x,y+2,width,h,x===2);
    return wood;
  };
  let body=fade(board(hanging?12:0,hanging?14:24,hanging?10:12),opacity);
  if(!hanging) {
    let support=rectangle(2,14,4,2,post)+rectangle(0,16,8,14,post);
    for(let i=0;i<4;i++)support+=rectangle(i*2+.13,16,.45,14,shade(post,18));
    body+=fade(support,postOpacity);
  } else {
    body+=fade(rectangle(4,0,32,4,post)+strapFace(0,4,40,2,post,18),postOpacity);
    for(const x of [6,16,22,32])body+=bevel(x,0,2.1,6,0,.32,chain,31);
    // Two perpendicular hanging planes. The end halves line up with the whole link on the other plane.
    const link=path('M0 1L1 0H2L3 1V3L2 4H1L0 3Z M.76 1.3V2.7L1.5 3.4L2.24 2.7V1.3L1.5 .6Z',chain)+
      polygon([[0,1],[1,0],[2,0],[.66,1.25],[.66,2.85],[0,3]],shade(chain,53));
    body+=move(6,7,link);
    body+=compose({mask:'M0 6H3V12H0Z',body:move(0,4,link)+move(0,10,link)});
    for(const side of [1,-1]) {
      const arm=group('rotate(39 1.5 2)',link);
      const mask=side===1?'M14 6H20V12H14Z':'M20 6H26V12H20Z';
      body+=compose({mask,body:move(side===1?14:26,6,group('scale('+side+' 1)',
        move(.5,2.4,arm)+move(2.5,-.4,arm)))});
    }
    body+=strapFace(18,6,4,1,chain,24);
  }
  if(cutout)body=compose({body,mask:cutout,reverse:true});
  return {body:group('scale(4)',body),w:256,h:128};
};

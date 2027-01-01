const {bevel,rectangle,turn,shade,polygon}=require('./core.cjs');
const {trim:rails,regular,compose}=require('./surface.cjs');
const {strap,bolt,corners,outline}=require('./hardware.cjs');
const timber=require('./timber.cjs');
module.exports=function storage({container='barrel',color='79522d',metal='39312d',accent='ad975f',
  depth=25,boards=5,seed=53,reinforced=false,moss=0}={}) {
  let body=timber({seed,color,boards,angle:90,depth:depth*0.65,groove:3,grain:2});
  if(moss>0) {
    for(const [x,y] of [[79,38],[37,92],[98,87]]) {
      body+=polygon([[x-12,y+1],[x-3,y-2],[x-7,y-9],[x+2,y-5],[x+3,y-1],[x+19,y+2],
        [x+3,y+4],[x+7,y+11],[x-1,y+7],[x-3,y+3]],'46531c',moss);
    }
  }
  if(container==='barrel') {
    for(let i=0;i<2;i++) body+=turn(i*180,rectangle(0,0,128,8,'1d1009',0.28)+
      polygon([[0,0],[18,0],[13,128],[0,128]],'271508',0.21));
    for(const y of [20,94]) body+=rectangle(0,y+10,128,9,'1e140d',0.4)+strap(-6,y,140,14,metal,depth);
  } else {
    body+=rails({width:18,color:shade(color,-11),depth,recess:true,seed,chipping:0.24});
    if(container==='crate') {
      for(const angle of [45,-45]) body+=turn(angle,strap(-22,54,172,20,shade(color,7),depth));
      body+=bolt(64,64,11,accent);
    }
    if(container==='lid'||container==='bottom') {
      body+=compose({body:rectangle(10,10,108,108,'1d0c03',0.29),
        mask:outline(regular(64,66,51,10)),reverse:true});
      if(container==='lid') body+=bolt(34,71,10,metal);
    }
    if(container==='chest') {
      body+=strap(-5,36,138,16,metal,depth)+bevel(48,30,32,47,7,5,accent,depth)+
        bolt(64,43,6,metal)+polygon([[60,63],[64,51],[69,63]],shade(metal,-24));
    }
    if(container==='drawer') for(const y of [11,66]) {
      body+=bevel(10,y,108,51,3,6,shade(color,-15),-depth)+strap(16,y+6,96,39,color,depth)+
        rectangle(37,y+22,54,13,'211810',0.52)+strap(36,y+17,56,12,metal,depth)+
        bolt(42,y+23,4,accent)+bolt(86,y+23,4,accent);
    }
    body+=rails({color,width:9,depth,seed,chipping:0.31});
  }
  if(reinforced) {
    for(let i=0;i<4;i++) body+=turn(i*90,polygon([[0,0],[31,0],[29,13],[13,27],[0,28]],metal)+
      polygon([[0,0],[31,0],[27,4],[4,4],[4,25],[0,28]],shade(metal,depth)));
    body+=corners(accent,6,11);
  }
  return body;
};

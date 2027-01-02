'use strict';
// Matching sheet metal parts on Dire's template manager and charging station.
module.exports=function cabinet(k,part,{enamel='bccdce',trim='7e9399'}={}) {
  const {r,bevel,bolt,fill,gleam,p,spin,repeat,panel}=k;
  const body=fill(trim)+bevel(0,0,16,16,0.77,0.62,enamel,24);
  const cover=panel(1.32,1.32,13.36,13.36,trim,0.46,-24)+panel(1.89,1.89,12.22,12.22,enamel,0.55)+
    gleam(2.42,2.42,9.72,11.16,0.16);
  const cap=repeat(4,i=>spin(90*i,8,8,p([[0,0],[3.67,0],[3.2,1.86],[1.83,3.12],[0,3.64]],trim)+
    bolt(1.38,1.31,0.83,'e3e3dc')));
  if(part==='top')return body+cover+cap;
  if(part==='bottom')return fill(trim)+bevel(0,0,16,16,1,1.19,'92a2a4',23)+
    panel(2,2,12,12,'86979b',0.59,-24)+repeat(4,i=>spin(90*i,8,8,bolt(2.22,2.22,0.8,'657078')));
  const lip=r(0,0,16,1.09,'e4f4ef')+r(0,1.09,16,0.42,trim)+
    p([[0,14],[1.23,14],[2.18,16],[0,16]],trim)+p([[16,14],[14.77,14],[13.82,16],[16,16]],trim);
  if(part==='front')return body+lip;
  if(part==='side')return body+lip+panel(2.53,4.18,10.94,11.82,trim,0.51,-28)+
    panel(3.17,4.84,9.66,11.16,enamel,0.52)+gleam(3.7,5.38,8.31,9.93,0.16)+
    bolt(4.48,6.22,0.74,trim)+bolt(11.52,6.22,0.74,trim);
  throw Error('Unknown gadget panel '+part);
};

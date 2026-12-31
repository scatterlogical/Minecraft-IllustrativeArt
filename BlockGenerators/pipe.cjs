const {rectangle,group,turn,bevel,polygon}=require('./core.cjs');
const {disk,bolt,tube,strap}=require('./hardware.cjs');
module.exports=function pipe({color='b56542',trim='77513e',depth=38,bore=34,connections=[true,false,true,false],
  fitting='union',collars=true,band='57c2c5',angle=0}={}) {
  const x=64-bore/2;
  let body='';
  for(let i=0;i<4;i++) if(connections[i]) {
    let arm=tube(x,-1,bore,66,color,depth);
    if(fitting==='cable') {
      arm='';
      for(let j=0;j<3;j++) arm+=tube(x+j*bore/3,-1,bore/3,66,j===1?band:color,depth);
    }
    if(fitting==='duct') arm=bevel(x,-9,bore,76,0,5,color,depth)+rectangle(x+7,-1,4,65,band);
    if(fitting==='glass') arm+=rectangle(x+bore*0.28,-1,bore*0.44,65,band)+
      rectangle(x+bore*0.32,-1,3,65,'ffffff',0.48);

    const direction=(i+angle/90)%4;
    if(direction>=2) arm=group('translate(128 0) scale(-1 1)',arm);
    if(collars) arm+=rectangle(x,18,bore,5,'211311',0.32)+strap(x-5,6,bore+10,13,trim,depth)+
      bolt(x+3,12,3,color)+bolt(125-x,12,3,color);
    body+=turn(90*i,arm);
  }
  const r=bore/2+8;
  body+=bevel(64-r,64-r,2*r,2*r,8,5,trim,depth);
  if(fitting==='duct'||fitting==='cable') {
    body+=strap(67-r,67-r,2*r-6,2*r-6,color,depth)+rectangle(71-r,60,2*r-14,8,band);
  } else {
    body+=disk(64,64,r-2,color,8,depth,4,Math.PI/8)+disk(64,64,r*0.63,trim,8,-depth);
    if(fitting==='glass') body+=disk(64,64,r*0.47,band,8,depth)+
      polygon([[56,64],[63,55],[68,55],[58,68]],'ffffff',0.48);
    else if(fitting==='valve') body+=turn(45,strap(64-r,57,2*r,14,band,depth))+bolt(64,64,7,trim);
    else body+=bolt(64,64,r*0.48,color);
  }
  return turn(angle,body);
};

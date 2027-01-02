'use strict';
const {random,polygon,shade,wrap,group}=require('./core.cjs');
const {fill}=require('./surface.cjs');
// Fine pores are clustered along long, shallow folds in the hide.
module.exports=function hide({color,depth=12,seed=128,folds=9}) {
  const roll=random(seed);
  let body=fill(color);
  for(let i=0;i<folds;i++) {
    const x=128*(i%3+roll())/3,y=128*(Math.floor(i/3)+roll())/Math.ceil(folds/3);
    const length=16+roll()*22;
    const fold=polygon([[-length,-8],[-4,-2],[1,-4],[length,8],[4,3],[-6,3]],shade(color,-depth),0.75)+
      polygon([[-length,-8],[-6,3],[4,3],[-8,5]],shade(color,depth),0.62);
    body+=wrap(x,y,group('rotate('+(roll()*62-34)+')',fold),46);
    for(let j=0;j<4;j++) {
      const a=roll()*3+1.1;
      const pore=polygon([[-a,0],[-0.6,-a*0.6],[a,-1],[a*0.6,a*0.6],[0,a]],shade(color,-depth*1.5))+
        polygon([[0,a],[a*0.6,a*0.6],[a,-1],[a*0.89,a]],shade(color,depth));
      body+=wrap(x+roll()*24-12,y+roll()*25-11,pore,7);
    }
  }
  return body;
};

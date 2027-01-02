'use strict';
function indicators(k,on,x,y) {
  const red=on?'491b25':'ff3423',green=on?'5af049':'16372d';
  return k.move(x,y,k.panel(0,0,8,3.26,'383641',0.38)+k.bauble(1.66,1.58,1.19,red,!on)+
    k.bauble(6.34,1.58,1.19,green,on)+k.panel(3.56,0.48,0.88,2.3,'24222a',0.21));
}
function array(k,on) {
  const {move,panel,repeat,bolt,r}=k;
  const bank=panel(0,0,3.91,8.24,'464754',0.43)+repeat(3,i=>panel(0.56,0.76+i*2.24,2.79,1.92,'24232a',0.25)+
    r(0.94,1.16+i*2.24,1.13,1.01,on?'73f8b1':'858598')+bolt(2.8,1.6+i*2.24,0.31,'929495'));
  return k.pen('M3.7 4V12.8H12.31V4','20212b',1.4)+panel(2,11.54,12,2.37,'42424d',0.34)+
    panel(5,12.09,6,1.21,on?'2ab799':'686574',0.25)+move(1.94,2.34,bank)+move(10.15,2.34,bank)+
    indicators(k,on,4,1.58);
}
function furnace(k,on) {
  const {panel,repeat,p,move,bolt}=k;
  const grate=panel(1,4,14,10.13,'625964',0.64)+panel(1.91,4.79,12.18,8.33,'aaa099',0.61)+
    repeat(3,i=>move(3.04,5.62+2.41*i,panel(0,0,9.92,2.06,'38242b',0.37,-22)+
      (on?panel(0.35,0.26,9.21,1.51,'fa5210',0.24)+
        p([[0.55,1.31],[2.39,0.49],[4.02,0.88],[6.44,0.41],[8.52,1.12],[5.03,1.57],[1.52,1.52]],
          i?'ffaf25':'fff991'):'')))+
    repeat(4,i=>bolt(i%2?14.02:1.98,i<2?5.09:13.03,0.58,'887268'));
  return indicators(k,on,4,1.41)+grate;
}
module.exports=[['multi_processing_array',array],['pyrolyse_oven',furnace]].flatMap(([name,draw])=>
  [false,true].map(on=>({
    key:'block/machines/'+name+'/overlay_front'+(on?'_active':''),alpha:'cutout',composition:true,
    draw(ctx) {
      const k=ctx.use('seasonal')(ctx);
      return k.atlas(draw(k,on));
    }
  })));

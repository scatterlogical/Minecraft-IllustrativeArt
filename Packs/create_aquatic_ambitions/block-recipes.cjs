'use strict';
const playback=require('./playback.json');
function alloy(k) {
  const {fill,panel,repeat,spin,bolt}=k;
  return fill('205748')+panel(0,0,16,16,'519780',0.87)+panel(1.12,1.12,13.76,13.76,'9ad1b9',0.58)+
    panel(2.03,2.03,11.94,11.94,'4e9284',0.67,-35)+k.gleam(3,3,10,10)+
    repeat(4,i=>spin(90*i,8,8,bolt(1.94,1.94,0.79,'84bdaa')));
}
function pedestal(k) {
  const {panel,r,bolt,repeat,move,scale}=k;
  const green='326853';
  const plate=(x,y,w,h,c)=>r(x,y,w,h,'173d33')+panel(x,y,w,h,c,0.29);
  const rail=plate(1,6,14,1,green)+plate(1,14,14,1,green)+plate(2,7,1,7,'418467')+
    plate(13,7,1,7,'418467')+repeat(4,i=>plate([2,5,10,13][i],5,1,1,green))+
    repeat(4,i=>move(i%2?12:2,i<2?7:13,plate(0,0,2,1,green)+bolt(0.93,0.47,0.42,'a5d8b3')))+
    repeat(2,i=>plate(1+13*i,8,1,1,green)+plate(1+13*i,12,1,1,'92bda1'));
  return rail+
    plate(15,12,1,5,'91c5a3')+repeat(4,i=>plate([2,5,10,13][i],15,1,1,green))+plate(2,16,12,2,green)+
    plate(1,18,14,3,'224d42')+move(18,2,scale(0.75,0.75,alloy(k)))+
    plate(18,16,12,4,green)+plate(19,17,10,2,'67b797')+
    plate(18,20,12,12,'bb673f')+panel(19,21,10,10,'783c32',0.63,-25)+panel(20,22,8,8,'421f27',0.55)+
    plate(30,20,1,1,green)+plate(31,19,1,2,green)+plate(31,23,1,9,green);
}
function wind(k,vertical,i) {
  // Each 64-wide frame has a single sampled belt. Two glints trail a tapering crest.
  const t=i-(vertical?3:1);
  if(t<0||t>=(vertical?8:9))return '';
  const center=(vertical?37:56)-t*(vertical?4.1:6.44);
  const width=0.75+Math.sin((t+0.12)*Math.PI/(vertical?7.24:8.24))*(vertical?12:14);
  const streak=k.p([[-1,0],[-0.6,-0.82],[0.32,-0.47],[1,0.24],[0.02,0.09],[-0.76,0.84]],'71bdcd')+
    k.p([[-0.97,0],[-0.56,-0.54],[0.67,0.08],[-0.62,0.22]],'dcffff')+
    k.p([[-0.4,2.65],[0.35,1.72],[0.74,1.89],[0.4,2.41]],'98e1ed');
  return k.move(center,23+Math.sin(t*0.93),k.scale(width,1,streak));
}
module.exports=['fake_active_conduit','mechanical_conduit','prismarine_alloy_block','wind','wind_vertical'].map(name=>{
  const key='block/'+name;
  const alpha=name.startsWith('fake')?'blank':name.startsWith('prismarine')?'opaque':'cutout';
  return {key,composition:true,alpha,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(alpha==='blank')return k.atlas(k.r(0,0,16,16,'000000',0));
    if(alpha==='opaque')return k.atlas(alloy(k));
    if(name==='mechanical_conduit')return k.atlas(pedestal(k),32);
    const vertical=name.endsWith('vertical');
    const body=k.repeat(11,i=>k.move(0,64*i,wind(k,vertical,i)));
    return {body:k.scale(8,8,body),w:512,h:5632,mcmeta:{animation:playback[key]},
      blankCells:vertical?[0,1,2]:[0,10]};
  }};
});

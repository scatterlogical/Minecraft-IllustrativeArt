const {bevel,turn,polygon,rectangle,shade}=require('./core.cjs');
const {regular}=require('./surface.cjs');
const {disk,bolt,strap,corners}=require('./hardware.cjs');
module.exports=function control({instrument='gauge',color='605750',trim='b7955a',signal='d63822',
  depth=35,level=0.67,active=true,marks=10}={}) {
  let body=bevel(0,0,128,128,0,6,color,depth)+corners(trim,6,12);
  const lit=active?signal:shade(signal,-109);
  if(instrument==='lamp') {
    for(let i=0;i<4;i++) body+=turn(i*90,bevel(10,10,54,54,6,6,trim,-depth)+
      bevel(17,17,40,40,4,6,lit,depth)+polygon([[17,17],[48,17],[17,48]],'fffbbe',active?0.57:0.09));
    return body+bolt(64,64,9,color);
  }
  if(instrument==='switch') {
    body+=bevel(29,10,70,108,12,7,trim,depth)+bevel(39,20,50,88,6,7,shade(color,-34),-depth);
    return body+turn(active?0:180,strap(45,27,38,61,lit,depth)+
      bevel(42,25,44,32,5,6,trim,depth)+rectangle(49,38,30,5,color));
  }
  const button=instrument==='button'||instrument==='indicator';
  const sides=button?5:14;
  body+=disk(64,64,59,trim,sides,depth,6,Math.PI)+disk(64,64,51,shade(color,-24),sides,-depth,7,Math.PI);
  if(button) {
    const r=instrument==='indicator'?27:40;
    return body+disk(64,64,r,lit,5,depth*1.4,8,Math.PI)+
      polygon(regular(60,59,r*0.47,5,Math.PI),active?'fffab6':'f9d9b6',active?0.42:0.1);
  }
  const gauge=instrument==='gauge';
  body+=disk(64,64,44,gauge?'d7c69f':shade(color,-13),14,-depth,3);
  for(let i=0;i<=marks;i++) {
    const major=i%2===0;
    body+=turn(-126+i*252/marks,rectangle(62,24,major?4:3,major?10:6,
      i>marks*0.76?signal:gauge?'493631':'e8d6a5'));
  }
  const angle=level*252-126;
  if(gauge) body+=turn(angle,polygon([[64,26],[69,64],[67,80],[61,80],[59,64]],signal))+
    bolt(64,64,10,color)+polygon([[25,58],[56,24],[83,27],[29,80]],'ffffff',0.14);
  else body+=disk(64,64,29,trim,10,depth,5)+turn(angle,bevel(55,35,18,54,5,4,color,depth)+
    rectangle(62,36,4,14,lit));
  return body;
};

'use strict';
const slots=require('./uv.json');
function hoop(k) {
  const {repeat,p,spin,bolt}=k;
  const point=(i,r)=>[11+r*Math.cos(Math.PI*i/8),11+r*Math.sin(Math.PI*i/8)];
  const band=(i,a,b)=>[point(i-0.5,a),point(i+0.5,a),point(i+0.5,b),point(i-0.5,b)];
  return repeat(16,i=>spin(i*22.5,11,11,
    p(band(0,11.12,8.78),i%2?'794528':'875632')+p(band(0,9.21,8.78),'492919')+
    p(band(0,11.12,10.75),'b37742')+p([point(-0.5,9.13),point(-0.5,10.88),point(-0.37,10.8)],'462124')+
    (i%2?'':bolt(20.91,11,0.61,'ca8c46'))));
}
function tread(k,back) {
  const {r,move,panel}=k;
  const x=back?[0,2,6]:[0,3,7];
  return x.map((a,i)=>{
    const width=(back?[1,3,2]:[2,3,1])[i];
    return move(a,0,r(0,0,width,14,'784826')+panel(0,0,width,14,'955d31',0.2)+
      k.p([[0.2,2],[width*0.55,1],[width*0.37,11],[0.19,9]],'b77f4e'));
  }).join('')+r(0,0,8,1,'734426')+r(0,13,8,1,'60381f');
}
function animal(k,bone,side,w,h) {
  const {r,p,disk,move,scale}=k;
  if(bone.startsWith('leg'))return r(0,0,w,h,'aa5825')+r(0,h*0.62,w,h*0.38,'5e321f');
  if(bone.startsWith('ear'))return r(0,0,w,h,'dfa041')+
    p([[0,0],[w,0],[w,0.7*h],[0.46*w,h*0.45],[0,0.57*h]],'54b5e4')+r(0,0,w,h*0.16,'92e8f5');
  if(bone==='head'&&w===1)return r(0,0,1,1,'673024')+r(0.15,0.1,0.5,0.24,'f09b49');
  const fur=r(0,0,w,h,'db8e34')+p([[0,0],[w,0],[w,h*0.66],[0.57*w,h*0.4],[0.36*w,h*0.59],
    [0,h*0.45]],'ffc965')+p([[0,h*0.73],[0.3*w,h*0.93],[w,h*0.69],[w,h],[0,h]],'ae5326');
  if(bone==='head'&&side==='north') {
    const eye=disk(1.02,1.89,0.83,'7b371c',7)+disk(1.04,1.83,0.67,'281c30',7)+
      disk(0.87,1.52,0.24,'fff9de',6);
    return fur+eye+move(5,0,scale(-1,1,eye))+p([[1.05,3],[2.5,2],[3.95,3],[2.5,3.77]],'ffdf91')+
      k.bauble(2.5,0.74,0.57,'3bcedc');
  }
  if(bone==='tail')return fur+
    p([[0,0.38],[1.38,0.74],[2.76,0.51],[3.51,0.99],[5,0.42],[5,1.46],[3.05,2.31],[0,1.51]],'97421d')+
    p([[0,2.72],[1.36,3.18],[2.87,2.54],[3.82,2.99],[5,2.81],[5,3.67],[2.78,4.45],[0,3.55]],'803519');
  return fur;
}
function draw(k,[bone,side,x,y,w,h]) {
  if(bone==='wheel') {
    if(w===22)return y?'':hoop(k);
    if(w===8)return tread(k,y===14);
    return k.r(0,0,w,h,'764323')+k.r(0,0,w*0.38,h,'ba8047');
  }
  if(bone.startsWith('axis')||bone.startsWith('connectors')) {
    const metal=k.r(0,0,w,h,'645b5a')+k.bevel(0,0,w,h,0,Math.min(0.36,h/4),'928986',28);
    return metal+(w===6?k.bolt(3,3,1.81,'bc8039'):k.gleam(0.2,0.1,w*0.84,h*0.56,0.21));
  }
  return animal(k,bone,side,w,h);
}
module.exports=[{
  key:'block/starbuncle_wheel',alpha:'cutout',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(slots.map(slot=>k.move(slot[2],slot[3],draw(k,slot))).join(''),64);
  }
}];

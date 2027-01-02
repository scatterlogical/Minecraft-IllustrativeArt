'use strict';
const copper='c86d46';
function tank(k,green,cap) {
  const {r,panel,spin,repeat,disk,bolt}=k;
  const metal=green?'4d9c7a':copper;
  const band=(x,y,w,h)=>r(x,y,w,h,'83471c')+panel(x+0.08,y+0.06,w-0.16,h-0.12,'efb836',0.28);
  const corners=repeat(4,i=>spin(90*i,8,8,bolt(1.94,1.94,1.13,green?'a0df9b':'e68759')));
  const skin=k.fill('733a2b')+panel(0,0,16,16,copper,0.64)+k.gleam(1,1,14,14);
  if(cap)return skin+panel(1,1,14,14,metal,0.63,-27)+disk(8,8,5.43,green?'174343':'823727',8,22.5)+
    disk(8,8,4.68,green?'306755':'a14c34',8,22.5)+repeat(4,i=>spin(i*90,8,8,band(4,0,2,16)))+corners;
  return skin+repeat(4,i=>spin(i*90,8,8,panel(0,0,16,4,metal,0.4)+band(4,0,2,4)+band(10,0,2,4)))+
    panel(3.54,3.54,8.92,8.92,copper,0.41,-21)+corners;
}
function grate(k) {
  const {r,panel,repeat}=k;
  return r(2,3,12,1,'514b48')+r(2,13,12,1,'292628')+
    repeat(4,i=>panel(2,3+i*3,12,1,'696466',0.19))+
    repeat(2,i=>panel(6+i*3,3,1,10,'524f54',0.19))+
    repeat(2,i=>r(2+i*10,3,2,11,'403e42')+panel(2+i*10,3,2,11,'767072',0.35));
}
function hatch(k) {
  const {r,panel,bolt,repeat}=k;
  const strip=(x,y,w,h)=>r(x,y,w,h,'783c2b')+panel(x,y,w,h,copper,0.38);
  const door=strip(2,2,14,16)+panel(3,3,12,14,'dd7c52',0.64)+panel(4.2,5.1,9.6,9.8,'773023',0.69,-29)+
    panel(5,6,8,8,'3f191c',0.46,-19)+k.gleam(5.51,6.6,6.96,6.41,0.21)+
    repeat(4,i=>bolt(i%2?13.5:4.5,i<2?4.13:15.76,0.69,'ffb069'));
  const triangle=repeat(11,i=>r(19+i,19+i,11-i,1,'a45036'));
  return door+strip(2,0,14,2)+strip(0,2,2,16)+strip(18,3,2,14)+strip(21,4,2,12)+
    strip(3,19,12,11.25)+panel(4.76,20,8.48,8.89,'aa4e33',0.49,-21)+bolt(9,23,1.42,'ed9465')+
    triangle+k.p([[20,19.11],[29.84,19.11],[29.84,28.95]],'e28451')+
    k.p([[22.8,20.2],[28.79,20.2],[28.79,26.25]],'b65539');
}
const entries=[];
function add(key,alpha,size,draw) {
  entries.push({key:'block/'+key,alpha,composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k),size);
  }});
}
add('fluid_hatch','cutout',32,hatch);
add('fluid_hatch_open','cutout',16,grate);
for(const green of [false,true])for(const cap of [false,true]) {
  add((green?'levitite_':'')+'fragile_fluid_tank'+(cap?'_top':''),'opaque',16,k=>tank(k,green,cap));
}
module.exports=entries;

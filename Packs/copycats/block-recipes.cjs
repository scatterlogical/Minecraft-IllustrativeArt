'use strict';
const pewter='959e8c';
function frame(k,color,size=16) {
  const {panel,bolt,spin,repeat,r,shade}=k;
  const middle=size/2;
  const pair=body=>body+spin(90,middle,middle,body);
  const brace=spin(45,middle,middle,panel(-1,middle-1,size+2,2,color,0.37));
  const rails=repeat(4,i=>spin(90*i,middle,middle,r(0,0,size,2,shade(color,-45))+
    panel(0,0,size,2,color,0.36)+bolt(1,1,0.78,shade(color,28))));
  return pair(brace)+rails+bolt(middle,middle,1.3,color);
}
function wedge(k,factor) {
  const side=512;
  const strips=Array.from({length:side/factor},(_,i)=>{
    const w=(i+1)*factor-Math.floor(factor/2);
    return [side-w,side-side/factor+i,w,1];
  });
  return k.crop(k.scale(32,32,frame(k,pewter)),...strips);
}
function wheel(k) {
  const {panel,repeat,r,bolt}=k;
  return r(20,0,2,14,'50564a')+r(24,0,8,14,'50564a')+r(20,19,3,3,'50564a')+
    frame(k,pewter,20)+r(0,20,20,9,'515855')+panel(0,20,20,3,pewter)+
    repeat(2,i=>panel(0,23+i*3,6,3,pewter)+bolt(3,24.5+i*3,0.91,'727969'))+
    panel(6,23,24,6,'798071')+panel(20,19,3,3,pewter)+
    repeat(5,i=>panel(i?22+2*i:20,0,2,14,pewter,0.29));
}
function windowPane({r,panel,gleam,p}) {
  return panel(3,9,10,1,'bbdae7')+panel(3,14,10,1,'8eb6bf')+r(2,10,1,4,'88aebc')+r(13,10,1,4,'a4cfd4')+
    gleam(4,9,1.7,1)+p([[3.4,13.73],[5.17,11.29],[6,11.1],[4.32,13.44]],'edfaff',0.71)+
    p([[6,12.32],[7.12,10.7],[7.71,10.6],[6.57,12.31]],'bee0ef',0.76)+
    r(3,5,1,1,'ae564a')+r(6,5,2,1,'ae564a')+r(8,4,1,1,'ae564a')+r(10,2,1,1,'ae564a');
}
// Diagnostic UV coordinates, one pair of hexadecimal digits per original texel.
function coordinates({repeat,r}) {
  const segments=[0x3f,6,91,79,102,109,125,7,127,111,119,124,57,94,121,113];
  const bars=[[1,0,3,1],[4,1,1,3],[4,5,1,3],[1,8,3,1],[0,5,1,3],[0,1,1,3],[1,4,3,1]];
  const digit=(x,y,v,c)=>repeat(7,i=>{
    const [a,b,w,h]=bars[i];
    return segments[v]&(1<<i)?r(x+a,y+b,w,h,c):'';
  });
  return repeat(256,i=>{
    const u=i%16,v=i>>4,x=u*16,y=v*16,ink=u+v>16?'161728':'f6f9f9';
    const color=[u*17,v*17,(15-v)*17].map(n=>n.toString(16).padStart(2,'0')).join('');
    return r(x,y,16,16,color)+digit(x+2,y+3,u,ink)+digit(x+9,y+3,v,ink);
  });
}
const entries=[];
function add(name,draw,size=16) {
  entries.push({key:'block/'+name,alpha:draw===coordinates?'opaque':'cutout',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(k.scale(16/size,16/size,draw(k)));
  }});
}
[pewter,'d69a58','ec805c'].forEach((c,i)=>add('copycat_base_'+i,k=>frame(k,c)));
add('copycat_slope',k=>wedge(k,1),512);
add('copycat_slope_layer',k=>wedge(k,4),512);
add('large_cogwheel',wheel,32);
add('glass_fluid_pipe',windowPane);
add('identifiable_texture',coordinates,256);
module.exports=entries;

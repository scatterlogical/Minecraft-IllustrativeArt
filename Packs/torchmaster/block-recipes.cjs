'use strict';
function light(k,x,y,w,h) {
  const {r,panel,place,p}=k;
  return r(x,y,w,h,'d66626')+panel(x,y,w,h,'ffad28',0.38,46)+place(x,y,w,h,
    p([[1,11],[3,4],[8,1],[12,3],[15,9],[10,15],[4,14]],'ffdf62')+
    p([[4,9],[8,4],[12,7],[10,12],[6,11]],'fffacd'));
}
function lantern(k) {
  const {r,fill,panel,pen,repeat,move,bolt}=k;
  return fill('27252d')+panel(0,0,8,12,'46434b',0.41)+light(k,1,1.54,6,8.92)+
    pen('M0.6 3.1L7.4 9.1 M0.6 9.1L7.4 3.1','403843',0.56)+
    pen('M0.6 2.91L7.4 8.91 M0.6 8.91L7.4 2.91','776269',0.15)+
    repeat(2,i=>move(0,i*10.59,panel(0,0,8,1.41,'58515a',0.22)+bolt(4,0.66,0.48,'cd893f')))+
    panel(8,0,8,8,'534953',0.47)+light(k,10,2,4,4)+
    panel(10,10,4,4,'61525a',0.36)+bolt(12,12,1.09,'ae794e')+
    repeat(4,i=>panel(i*2,12,2,4,'49414b',0.27))+
    repeat(2,i=>panel(8+i*4,8,4,1,'645862',0.2)+panel(8+i*4,15,4,1,'645862',0.2));
}
function torch(k) {
  const {r,p,panel,bolt}=k;
  return r(6,0,4,16,'513422')+panel(6,2,4,14,'835834',0.38)+
    p([[6.62,4],[7.4,6.7],[7.2,8],[7.84,12.1],[6.83,10]],'a47744')+
    p([[8,7],[9.53,5.6],[9,10],[9.32,14],[8.45,13],[8.7,9.6]],'644027')+
    light(k,6,0,4,3.3)+panel(6,3.3,4,2.67,'564750',0.27)+
    panel(6,3.31,4,0.76,'db9341',0.14)+bolt(8,4.96,0.68,'edaf4a')+panel(6,12.72,4,1.17,'ce8838',0.22);
}
module.exports=Object.entries({feral_flare_lantern:lantern,megatorch:torch,megatorch_top:k=>light(k,6,6,4,4)})
  .map(([name,draw])=>({
    key:'block/'+name,alpha:name==='feral_flare_lantern'?'opaque':'cutout',composition:true,
    draw(ctx) {
      const k=ctx.use('seasonal')(ctx);
      return k.atlas(draw(k));
    }
  }));

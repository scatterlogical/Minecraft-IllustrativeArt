'use strict';
const gutters={
  black:'212127',blue:'383e98',brown:'714729',cyan:'208f95',gray:'494d52',green:'587526',light_blue:'3faace',
  light_gray:'91908a',lime:'7bbc23',magenta:'bb52ae',orange:'e47815',pink:'eb97b9',purple:'7b36ae',
  red:'aa302b',white:'d3d7d6',yellow:'e9c52c',base:'a2abc1'
};
const roof={base:'94482a',black:'2c282c',gray:'555158',light_gray:'858286',white:'cecbc5'};
function metal(k,c) {
  const {fill,r,shade,gleam,move,repeat,p}=k;
  return fill(c)+r(0,0,16,0.43,shade(c,33))+r(0,0.74,16,0.26,shade(c,-34))+
    repeat(2,i=>move(0,1+i*4,r(0,0,16,4,shade(c,i?-17:1))+gleam(1.14,0,5,4,0.14)+
      p([[0,2.93],[5,3.12],[7,2.83],[7.51,3.07],[16,2.93],[16,4],[0,4]],shade(c,-27))+
      r(7.13,0,1.74,4,shade(c,-38))+r(7.29,0,1.29,4,shade(c,15))+r(7.36,0,0.19,4,shade(c,42))))+
    r(0,9,16,1.63,shade(c,-23))+r(0,10.55,16,0.45,shade(c,24))+
    r(0,11,16,0.28,shade(c,-33))+gleam(1.2,11.38,6,4.62,0.12)+r(0,15.61,16,0.39,shade(c,-23));
}
function grass(k) {
  const roll=k.random(73);
  return [8,12,16].map((y,i)=>k.repeat(14,j=>{
    const x=0.61+1.1*j+0.54*(roll()-0.5),h=(i?3:6)*(0.34+0.65*roll()),tip=x+(roll()-0.5)*2.7;
    return k.p([[x-0.43,y],[x-0.29,y-h*0.48],[tip,y-h],[x+0.37,y]],k.shade('618339',roll()*45-23))+
      k.p([[x-0.43,y],[tip,y-h],[x,y]],'95af5a',0.67);
  })).join('');
}
function thatch(k) {
  const {repeat,p,shade,random,scale,fill}=k;
  return fill('93641c')+scale(0.125,0.125,repeat(5,row=>repeat(17,i=>{
    const j=(7-row)%4;
    const roll=random(317+j*53+i*131);
    const x=i*7.54+roll()*3,y=(3-row)*32+roll()*6,tip=31+roll()*14,lean=roll()*9-4;
    const c=shade('d19f38',roll()*54-27);
    const reed=p([[-6,-2],[5,-2],[lean+4,tip-6],[lean,tip],[lean-5,tip-4]],shade(c,-39))+
      p([[-6,-2],[4,-2],[lean+3,tip-9],[lean-1,tip-4],[lean-5,tip-10]],c)+
      p([[-5,0],[-2,5],[lean-1,tip-5],[lean-4,tip-12]],shade(c,29));
    return k.move(x,y,reed)+k.move(x-128,y,reed)+k.move(x+128,y,reed);
  })));
}
function culms(k) {
  const {repeat,r,move,shade,fill,p,random}=k,roll=random(531);
  const count=4,w=16/count;
  return fill('3f5b14')+repeat(count,i=>{
    const c=shade('76942b',roll()*45-25),y=1+roll()*13;
    return move(i*w,0,r(0,0,w*0.94,16,c)+r(w*0.68,0,w*0.26,16,shade(c,-22))+
      p([[0,0],[w*0.26,0],[w*0.41,y],[w*0.24,16],[0,16]],shade(c,16))+
      p([[0,y],[w*0.39,y-0.21],[w,y+0.11],[w,y+0.46],[w*0.37,y+0.22],[0,y+0.53]],shade(c,45))+
      p([[0,y+0.53],[w*0.37,y+0.22],[w,y+0.46],[w*0.55,y+0.54],[0,y+1.01]],shade(c,-38)));
  });
}
function outlet(k,i) {
  const {move,p,repeat,tau,r}=k;
  const ripple=0.21*Math.cos(tau*i/16);
  const water=k.crop(k.tile('fluid',{flow:true,phase:i/16,color:'354cd3',glow:'7faffc',bubbles:0}),[0,0,9,16]);
  const spray=repeat(4,j=>{
    const t=(i/16+j/4)%1;
    return move(9.52+1.77*j,14.1-14*t*(1-t),p([[-0.39,0],[0,-0.73],[0.36,0.19],[0,0.47]],'82bafb'));
  });
  return k.compose({body:water+r(9,14,7,2,'3558d6')+
    p([[9,14.3],[10,13.4+ripple],[11.6,14.2],[13,13.61-ripple],[16,14],[16,14.57],[9,14.57]],'5a90ee')+
    spray,opacity:190/255});
}
function sheet(name,draw,alpha='opaque') {
  return {key:'block/'+name,alpha,composition:true,draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k));
  }};
}
module.exports=[
  ...Object.entries(gutters).map(([name,c])=>sheet(name==='base'?'gutter':name+'_gutter',k=>metal(k,c))),
  ...Object.entries(roof).map(([name,color])=>sheet(name+'_roof',k=>k.tile('masonry',{
    rows:4,columns:2,color,mortar:k.shade(color,-40),corner:3,joint:1.35,edge:4,depth:21,seed:73
  }))),
  sheet('grass',grass,'cutout'),sheet('grass_block_top',k=>k.tile('cover',{top:true,color:'59733a'})),
  sheet('bamboo_block',culms),sheet('thatch',thatch),
  ...['water_still','water_still_second'].map((key,i)=>({
    key:'block/'+key,composition:true,alpha:'translucent',draw:ctx=>ctx.use('basin-water')(ctx,i===1)
  })),
  {key:'block/water_gutter',alpha:'translucent',composition:true,draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    return k.animate(16,{frametime:2},i=>outlet(k,i));
  }}
];

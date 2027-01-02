'use strict';
const masks=require('./masks.json');
const entries=[];
const iron='413f49',black='1c1920',wood='754935',brass='be8a54';
function add(name,draw,n=16,scale=8) {
  const mask=masks[name];
  entries.push({key:'block/'+name,composition:true,alpha:mask?'cutout':'opaque',draw(ctx) {
    const k=ctx.use('seasonal')(ctx),art=draw(k);
    return {w:n*scale,h:n*scale,body:k.scale(scale,scale,mask?k.crop(art,...mask):art)};
  }});
}
function table(k,side,active) {
  const {tile,r,panel,bolt,disk,repeat,gleam}=k;
  const timber=tile('timber',{seed:14,color:wood,boards:4,grain:2,groove:3,chipping:0.71});
  if(side==='bottom')return timber+repeat(4,i=>k.spin(i*90,8,8,panel(0,0,16,2,'4e301f')+bolt(1,1,0.8,iron)));
  if(side==='top')return k.fill(black)+panel(0,0,16,16,iron,0.59)+gleam(1,1,8,14,0.065)+
    disk(8,8,6.38,'27242f',10)+disk(8,8,5.69,'514957',10)+disk(8,8,5.06,black,10)+
    repeat(7,i=>k.spin(i*360/7,8,8,k.p([[3.54,7],[4.13,5.49],[6.1,3.99],[9.9,6.3],[6.1,6.51]],
      i%2?'46414c':'37333c')))+disk(8,8,2.64,active?'0c0912':'2a2731',9)+
    (active?'':bolt(8,8,1.71,iron))+repeat(4,i=>k.spin(i*90,8,8,bolt(1.23,1.23,0.75,'6d6572')));
  const casework=timber+repeat(2,i=>panel(14.58*i,0,1.42,16,iron))+panel(0,0,16,3,iron)+
    repeat(2,i=>bolt(1.21+i*13.58,1.27,0.79,'746b78'));
  if(side==='side')return casework+['28938a','b73d88','cc873b'].map((c,i)=>{
    const x=3.55+i*4.4;
    return panel(x-1.6,3.52,3.2,5.21,black)+k.bauble(x,5.6,1.68,c)+
      r(x-0.4,7,0.8,4.67,c)+disk(x,11.77,0.64,c,6);
  }).join('')+panel(1.41,8.2,13.18,1.19,'4d3024');
  return casework+panel(6,2.3,4,3.37,black)+k.bauble(8,3.98,1.37,active?'ff4021':'681d20',active)+
    panel(2.12,6.61,11.76,3.57,'4b3028')+panel(2.66,7.12,10.68,2.1,black)+
    (active?r(3.42,8.34,9.16,2.11,'e9ddbc')+r(4,8.34,8,1.63,'716357'):'')+
    panel(5.5,12.41,5,1.27,brass);
}
for(const side of ['front','side','bottom','top']) {
  add('lightroom_'+side,k=>table(k,side,false));
  if(['top','front'].includes(side))add('lightroom_'+side+'_printing',k=>table(k,side,true));
}
function surround(k,width,back,glass) {
  const {r,panel,gleam,repeat,spin,move}=k;
  const half=width/2,c=glass?'a1d1dc':'895531';
  const rails=repeat(4,i=>spin(90*i,half,half,panel(0,0,width,2,c,0.38)+gleam(2,0.41,width*0.59,1,0.23)));
  const board=glass?r(0,0,width,width,'daeff2'):k.place(0,0,width,width,k.tile('timber',{
    boards:4,seed:31,color:back?'5b402c':'745035',groove:1,grain:2
  }));
  return r(0,0,64,64,glass?'719faa':'52371f')+board+rails+
    (width===48?'':move(width,0,board+rails))+
    repeat(8,i=>r(0,width+i,width,1,k.shade(c,i%2?-27:0)));
}
for(const glass of [true,false])for(const [part,w] of Object.entries({small:16,medium:32,large:48,large_back:48})) {
  const name=(glass?'glass_':'')+'photograph_frame_'+part;
  add(name,k=>surround(k,w,part.endsWith('back'),glass),w===16?32:64,4);
}
add('camera_stand',({panel,r,repeat,bolt})=>r(0,0,32,32,'483023')+
  repeat(4,i=>panel(2*i,0,2,20,i%2?'865b33':'9e7540',0.26))+panel(0,18,8,4,steelTone)+
  panel(8,0,10,10,brass)+bolt(11,3,1.72,iron)+panel(18,0,8,12,iron)+bolt(22,4,2.23,steelTone),32,4);
const steelTone='787880';
add('flash',k=>k.r(0,0,32,32,'38323b')+k.panel(11,19,10,11,'867986')+
  k.repeat(3,i=>k.panel(11,22+i*2,10,1.8,'c6b9b1'))+k.bauble(16,12,11.4,'ffbc68',true)+
  k.star(16,12,7.3,'ffffed'),32,4);
module.exports=entries;

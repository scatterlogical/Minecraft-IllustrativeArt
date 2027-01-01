'use strict';
// Source islands are 16 UV units wide irrespective of the number of painted texels.
function atlas(ctx,key,crystals) {
  const {rectangle,polygon,move,turn,bevel,shade}=ctx.use('core');
  const {bolt,disk,tube,strap}=ctx.use('hardware');
  const {prism}=ctx.use('pilot/flux');
  const {slots,scale,back,window}=ctx.use('composition/workcase');
  const {compose}=ctx.use('surface');
  const metal='565b66',steel='888894',base='292931',rubber='14141d',white='ece5d9',plank='855430';
  const block=(x,y,w,h,c,d=3)=>bevel(x*8,y*8,w*8,h*8,0,d,c,25);
  const post=(u,v,w,h)=>tube(u*8,v*8,w*8,h*8,plank,33);
  if(key==='canola_press') {
    return rectangle(0,0,128,128,base)+post(1,0,2,16)+post(13,0,2,16)+
      slots(2,i=>block(3,1+9*i,10,6,steel,5)+strap(24,30+72*i,80,11,'a4a0a0',26))+
      block(3,7,10,3,'252128')+slots(4,i=>bolt(12+i%2*104,12+Math.floor(i/2)*104,6,metal));
  }
  if(key==='canola_top')return back(metal)+block(0,0,12,12,'8d8a8e',6)+
    slots(4,i=>bolt(12+72*(i%2),12+72*Math.floor(i/2),6,steel))+
    block(13,0,3,16,steel)+bolt(116,12,8,metal)+strap(106,27,20,14,plank,25);
  if(key==='models/fermentation_barrel') {
    const wood=ctx.tile('oak',{boards:4,color:'885632',grain:2});
    const side=scale(0,0,24,28,turn(90,wood))+strap(0,2,24,5,steel,26)+strap(0,22,24,5,steel,26);
    return rectangle(0,0,128,128,'6b4021')+slots(8,i=>move(i%4*24,Math.floor(i/4)*28,side))+
      scale(0,56,24,24,wood)+scale(24,56,24,24,wood)+bolt(16,64,3,'c0a056');
  }
  if(key==='models/coffee_machine') {
    const cup='e6e1dc';
    let art=rectangle(0,0,128,128,base)+block(0,0,7,7,metal)+block(7,0,6,4.5,metal)+
      block(0,7,3.5,4,metal)+block(3.5,7,3.5,4,metal)+block(7,7,3,4,metal)+block(0,11,5,3,metal)+
      block(13,0,3,6,steel)+block(13,6,3,4.5,'28262b')+block(0,14,5,2,'18151a');
    art+=tube(32,61,5,23,'515aca',21)+disk(73,64,3,'a2de64',6)+disk(100,16,3,'fcce55',5)+
      block(10,5.5,2.5,1.5,cup,1)+block(10,11,2.5,2.5,'482617')+block(12.5,11,2.5,2.5,cup)+
      block(10,13.5,5,2.5,cup,2)+slots(4,i=>tube(64+i*4,88,4,32,steel,26));
      slots(2,i=>block(10+i*2.5,13.5,2.5,2.5,cup,1.6))+slots(4,i=>tube(64+i*4,88,4,32,steel,26))+
      block(2.5,11,1.5,3,metal,1.5)+strap(21,94,10,5,'5887e0',17)+tube(120,48,8,44,steel,24)+
      disk(124,96,3,'c87451',6)+strap(31,70,21,9,'9ca4ab',21);
    return art;
  }
  if(key==='models/laser_relay') {
    let body=rectangle(0,0,128,128,base);
    // The post supplies the channel colour. The thin base strip encodes the tier.
    for(const [x,y,c,count]of [[4,4,'4b79df',1],[4,16,'299b5a',1],[40,16,'299b5a',2],
      [4,28,'d33338',1],[40,28,'d33338',2],[72,28,'d33338',3]]) {
      body+=bevel(x,y,32,8,0,1.5,metal,26)+slots(count,i=>strap(x+3+i*9,y+1,7,6,c,32));
    }
    body+=block(3,6.5,4,4,rubber)+slots(3,i=>block(5+2*i,4.5,2,2,'737783',1.6))+
      slots(3,i=>tube(8*i,52,8,28,['dc343b','339952','3257bf'][i],33))+
      prism(40,68,9,'ce3235',6)+slots(4,i=>bolt(8+24*(i%2),50+Math.floor(i/2)*28,3,steel));
    return body;
  }
  if(key==='models/model_phantom_booster') {
    return rectangle(0,0,128,128,rubber)+tube(0,0,32,104,'71575d',35)+tube(8,26,13,42,'daac80',36)+
      slots(4,i=>strap(32,8+16*i,48,9,metal,29))+block(10,0,6,6,base)+prism(103,24,19,'485868',6)+
      block(6,13,6,3,metal)+strap(49,113,46,7,'45c0b5',22)+disk(47,91,13,'9d2a38',6);
  }
  if(key.endsWith('_crystal')) {
    const c=crystals[key.slice(7,-8)];
    if(!c)throw Error(key);
    let body=rectangle(0,0,128,128,c);
    for(const [x,y,w,h]of [[0,0,40,40],[40,0,24,24],[64,0,24,24],[96,0,16,48],[112,0,16,48],
      [0,40,16,24],[16,40,16,16],[40,24,16,16],[40,40,16,16],[96,48,16,16],[112,48,16,16]]) {
      const band=polygon([[0,0],[w*0.17,h*0.17],[w*0.26,h],[0,h]],shade(c,55))+
        polygon([[w,0],[w,h],[w*0.26,h],[w*0.7,h*0.6]],shade(c,-36))+
        polygon([[0,0],[w,0],[w*0.67,h*0.11],[w*0.17,h*0.17]],shade(c,80));
      body+=move(x,y,band);
    }
    return body;
  }
  throw Error('Missing model art '+key);
}
module.exports=atlas;

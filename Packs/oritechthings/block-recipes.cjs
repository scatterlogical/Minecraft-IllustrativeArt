'use strict';
const masks=require('./masks.json');
const mounts=require('./mounts.json');
// Stock cuboids with zero rotations elided. Only the unbound underside sampler is added.
function bindings(name) {
  const id='addon_block_'+name,texture='oritechthings:block/'+id;
  const result={};
  for(const [key,indices] of Object.entries(mounts.models)) {
    if(key!==id&&!key.startsWith(id+'_tier_'))continue;
    const elements=indices.map(index=>{
      const [from,to,slot]=mounts.shapes[index];
      return {from,to,faces:mounts.faces[slot]};
    });
    result[key]={textures:{0:texture,1:texture,particle:texture},elements};
  }
  return result;
}
function drawing(k,name) {
  const {panel,repeat,r,disk,bolt,gleam,pen,shade}=k;
  const black='202633',gun='495265',iron='788294',copper='c66b35',cyan='6be7f1';
  const slab=(x,y,w,h,c,lip=0.46)=>r(x,y,w,h,shade(c,-47))+panel(x,y,w,h,c,lip);
  const cell=(x,y,c)=>slab(x,y,8,8,shade(c,-72))+disk(x+4,y+4,3.76,c,6,48,1)+
    disk(x+4,y+4,2.2,shade(c,39),5)+gleam(x+2,y+1.55,2.38,2.84,0.62);
  const housing=(x,y,w,h)=>slab(x,y,w,h,gun,0.67)+slab(x+1,y+1,w-2,h-2,black)+
    repeat(4,i=>bolt(x+(i%2?w-1:1),y+(i>1?h-1:1),0.7,iron));
  const rail=(x,y,w,h,c)=>slab(x,y,w,h,c)+gleam(x+w*0.28,y,w*0.26,h,0.15);
  if(name==='acceptor') {
    return r(0,0,96,64,black)+repeat(2,i=>housing(16,i*18,16,16)+housing(32,i*18,16,16)+
      repeat(4,j=>rail(j*16,i*18+16,16,2,gun)))+
      housing(60,18,12,12)+disk(66,24,5,'9c3032',8)+disk(66,24,3.6,black,6)+
      repeat(2,i=>slab(2+i*9,2,i?4:6,12,copper)+rail(3+i*9,4,1.7,7,'ee5528')+
        slab(10+i*10,50,10,10,'9e3d25')+slab(40+i*10,52,10,10,gun))+
      repeat(4,i=>rail(10*i,60,10,2,'85a6aa')+rail(30+10*i,62,10,2,iron))+
      cell(86,2,'d83026');
  }
  const base=housing(0,0,14,14)+slab(0,14,14,14,black)+disk(7,21,5,gun,8)+bolt(7,21,3,iron);
  if(name==='processing') {
    return r(0,0,56,46,gun)+housing(0,26,10,10)+housing(30,22,10,10)+
      slab(10,26,8,12,'555e70')+slab(18,31,8,12,'596677')+housing(26,32,12,8)+
      slab(8,0,12,8,copper)+disk(15,4,3.24,'eea15b',7)+slab(20,0,12,8,copper)+
      repeat(2,i=>rail(8+20*i,8,12,6,'ac5330')+repeat(3,j=>slab(10+i*20+2*j,10,1,3,'f4ae53'))+
        rail(19,17+i*3,10,2,iron)+rail(30,17+i*3,10,2,black))+
      rail(9,24,8,2,black)+slab(11,24,4,2,'4c71d3')+slab(0,10,8,6,copper)+repeat(3,i=>slab(1+i*2.2,11,1.4,4,'617bec'))+
      slab(20,9,8,6,copper)+rail(22,9,4,2,'ffd282')+cell(48,6,'214ddf');
  }
  if(name==='capacitor') {
    return r(0,0,64,48,gun)+base+rail(14,0,8,8,cyan)+slab(14,8,8,8,iron)+
      repeat(2,i=>rail(22+i*2,22-i*10,8,5,cyan)+rail(22+i*2,27-i*10,8,5,'559bad')+
        slab(14+i*8,16-i*16,10,6,copper)+slab(14+i*8,22-i*16,8,6,copper))+
      repeat(3,i=>slab(23+i*3,1,1.6,4,'773525')+rail(30,6+i*2,14,2,gun))+
      rail(0,28,14,2,gun)+rail(0,30,14,2,gun)+slab(22,6,8,6,copper)+pen('M26 7L24.8 9.5H27L26 11.7',black,0.9)+
      rail(20,28,2,10,copper)+cell(56,0,'e422af');
  }
  if(name==='efficiency') {
    return r(0,0,42,48,gun)+base+rail(14,0,8,10,'cdcf32')+rail(14,10,8,10,'dfc935')+
      slab(14,26,10,5,'4eea99')+slab(26,18,10,5,'ff9a91')+slab(0,28,8,5,black)+slab(2,29,4,1,'ed6342')+
      repeat(2,i=>slab(22,6+i*6,12,6,'bdc830')+rail(4+i*2,33,2,12,'dede39')+
        rail(24,28+i*2,14,2,gun)+rail(12+2*i,33,2,6,copper))+
      slab(26,23,8,5,copper)+slab(27,24,6,3,black)+rail(27,25,6,1,cyan)+
      repeat(3,i=>rail(23+3*i,7,1.45,10,'e7ed52'))+cell(34,0,'ddc721');
  }
  const portal=name==='cross_dimensional';
  const coil=portal?disk(18.5,25,2.43,'47c179',8)+disk(18.5,25,1.65,'133d38',6)+
    pen('M17 25L18 24L19.5 24.6L19 25.7','a7ffd8',0.51):'';
  return r(0,0,51,34,copper)+base+repeat(3,i=>rail(21,2*i,14,2,gun))+
    rail(14,20,14,2,gun)+slab(14,0,7,7,copper)+bolt(17.5,3.5,2,'faad4d')+
    rail(24,6,10,2,gun)+rail(26,8,8,2,copper)+rail(24,8,2,10,copper)+
    rail(24,18,8,2,black)+rail(23,22,10,2,gun)+
    rail(25,24,8,2,gun)+rail(25,24,2,2,cyan)+rail(29,24,2,2,iron)+slab(16,21,5,8,black)+coil+
    rail(29,12,2,4,portal?'46addc':'56c943')+
    repeat(4,i=>slab(2+i*4,29,2,2,'72d73f'))+
    cell(35,0,name==='efficient_speed'?'2757e3':'48d946')+
    (name==='efficient_speed'?cell(43,0,'e9d733'):'');
}
module.exports=Object.entries(masks).map(([name,boxes])=>({
  key:'block/addon_block_'+name,alpha:'cutout',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return {...k.atlas(k.crop(drawing(k,name),...boxes),name==='acceptor'?128:64),models:bindings(name)};
  }
}));

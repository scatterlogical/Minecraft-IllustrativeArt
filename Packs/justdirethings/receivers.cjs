'use strict';

// The animated faces occupy a second texture and use mirrored UVs on opposite vanes.
function lenses(ctx,xp,frame) {
  const {bevel,shade}=ctx.use('core');
  const {tube}=ctx.use('hardware');
  const metal='454248',accent=xp?'8dd54f':'cd2028',hot=xp?'caff76':'ff5234';
  let body='';
  const width=xp?48:32,height=xp?64:48;
  const count=xp?6:5;
  for(const x of [0,width])for(const y of [0,height]) {
    const size=xp?32:28,offset=x+(width-size)/2;
    body+=bevel(x,y,width,height,0,3,metal,21)+bevel(offset,y+(height-44)/2,size,44,3,3,'29232f',-17);
    for(let j=0;j<count;j++) {
      const h=36/count,distance=(j-frame+count)%count;
      const color=distance===0?hot:shade(accent,distance===count-1?-15:-78);
      body+=bevel(offset+5,y+(height-36)/2+j*h,size-10,h-1,1,1,color,20);
    }
    if(xp)body+=tube(x,y,6,height,metal,21)+tube(x+width-6,y,6,height,metal,21);
  }
  return body;
}

module.exports=function receiver(ctx,key,frame) {
  const {bevel,rectangle,polygon}=ctx.use('core');
  const {tube,strap,disk,bolt}=ctx.use('hardware');
  const xp=key.startsWith('experience'),items=key==='itemcollector';
  const accent=xp?'8fdb47':items?'4fd3c0':'e33028';
  const metal='4b484b',cast=items?'92aeac':'bc7457';
  if(key.endsWith('_animation'))return lenses(ctx,xp,frame);
  let body=rectangle(0,24,32,24,metal)+bevel(0,0,24,24,0,2,metal,18)+disk(12,12,10,'302e31',8,-18)+bolt(12,12,6,cast);
  for(let i=0;i<2;i++)body+=strap(0,24+i*12,32,12,metal,22);
  body+=bevel(0,48,32,32,0,3,'2c2a2c',20)+disk(16,64,11,'201c24',7,-20)+disk(16,64,7,metal,6);
  body+=bevel(48,0,40,40,0,4,cast,24)+bevel(52,4,32,32,3,2,metal,-25)+disk(68,20,12,'353234',9);
  if(xp) {
    body+=rectangle(32,32,16,24,metal)+bevel(32,16,16,16,0,2,metal,20)+disk(40,24,6,cast,7)+disk(40,24,4,accent,6);
    for(let i=0;i<3;i++)body+=strap(32,32+i*8,16,8,metal,22);
    body+=bevel(52,40,32,32,0,3,cast,23)+disk(68,56,12,metal,10);
  } else {
    for(let i=0;i<3;i++)body+=bevel(40,i*8,8,8,0,1,metal,21);
    body+=bolt(44,20,3,accent);
  }
  if(items) {
    for(let x=24;x<40;x+=4)body+=tube(x,0,4,16,cast,23);
    for(const x of [48,64])for(const y of [40,60]) {
      body+=bevel(x,y,16,20,0,2,metal,24)+tube(x+4,y+2,8,16,accent,34)+
        polygon([[x+5,y+15],[x+5,y+5],[x+9,y+2],[x+8,y+11]],'cdfffd',0.59);
    }
    for(const x of [88,104])for(const y of [0,28])body+=bevel(x,y,16,28,0,2,metal,26)+strap(x,y+12,16,5,cast,17);
  } else {
    for(const x of [0,24,48,72])body+=bevel(x,80,24,28,0,2,metal,24)+
      strap(x,87,24,6,cast,18)+bolt(x+12,99,3,'7d7571');
  }
  return body;
};

'use strict';
const plum='38213f',amethyst='ab78ea',gold='edb937',cream='ffe48f';
function motor({r,panel,bolt,gleam,disk,crop,bauble}) {
  const body=r(0,0,16,16,plum)+panel(0,0,10,10,'734385')+panel(1,1,8,8,gold)+
    panel(1.64,1.64,6.72,6.72,plum)+disk(5,5,3.12,'21192d',8)+disk(5,5,2.85,'613978',8)+
    bauble(5,5,2.04,amethyst)+bauble(13,3,2.91,amethyst)+panel(10,6,6,4,'54315c')+
    r(10,7.46,6,0.69,'945baf')+panel(0,10,14,3,'986481')+gleam(3.6,10.4,4,2.1,0.21)+
    bolt(15,11,0.99,gold)+panel(0,14,16,2,'54315c');
  return crop(body,[0,0,16,12],[0,12,14,1],[0,14,16,2]);
}
function cannon({r,panel,bolt,disk,gleam,star,crop}) {
  const glass=r(0,0,32,32,'48485e')+panel(0,8,8,8,'695589')+disk(4,12,3.06,'352942',9)+
    disk(4,12,2.4,'221a37',9)+disk(4,12,1.63,'753d99',8)+star(4,12,1.24,'d8aaff')+
    panel(13,0,7,9,'716290')+r(13,1,7,0.69,gold)+gleam(13.3,2,5,6,0.19)+
    panel(17,12,9,10,'635385')+r(17,13,9,0.81,gold)+bolt(21.5,17.69,2.74,plum)+
    star(21.5,17.69,1.89,'e2c3ff')+panel(0,28,15,4,'665477')+r(0,29,15,0.49,'9989b1')+
    panel(15,28,4,4,'453756')+bolt(17,30,1.58,gold)+panel(23,24,8,7,'403853');
  const rim=(x,y,w,h)=>[[x,y,w,1],[x,y+1,1,h-2],[x+w-1,y+1,1,h-2],[x,y+h-1,w,1]];
  const edges=crop(glass,...rim(0,0,12,3),...rim(1,3,10,5),[0,3,1,1],[11,3,1,1],[0,7,1,1],[11,7,1,1],
    ...rim(13,0,7,9),...rim(0,8,8,8),...rim(17,12,9,10),...rim(0,28,19,4),[15,29,1,2]);
  return '<g opacity="0.2">'+glass+'</g><g opacity="0.5">'+edges+'</g>';
}
function relay({r,bauble,panel,bolt,repeat,crop}) {
  const body=r(0,0,32,32,'743f62')+repeat(3,i=>bauble(i*6+3.5,3.75,3.57,amethyst)+
    bauble(i*6+3.5,11.39,3.53,'9662ca'))+panel(0,16,22,6,gold)+
    repeat(3,i=>bolt(i*7+3.49,19,1.65,cream))+repeat(4,i=>panel(18,i*4,4,4,gold));
  return crop(body,[0,0,23,2],[0,2,22,16],[0,18,23,1],[0,19,22,3],[0,22,3,2],[6,22,10,2],[16,22,2,1],[21,22,1,1]);
}
function shaft({r,bolt,panel,crop},arcane) {
  const bars=r(6,0,4,16,arcane?'694493':gold)+r(6.19,0,0.34,16,arcane?'bd87ea':cream)+
    r(9.57,0,0.43,16,arcane?'442765':'bf7423')+r(6,6.89,4,0.74,arcane?'915bc1':'cf7911');
  if(!arcane)return bars;
  const tip=r(12,12,4,4,plum)+panel(12,12,4,4,'72419a')+bolt(14,14,1.39,amethyst);
  return crop(bars,[6,0,4,1],[6,1,1,14],[9,1,1,14],[6,15,4,1])+
    crop(tip,[12,12,4,1],[12,13,1,2],[15,13,1,2],[12,15,4,1])+
    '<g opacity="0.32941">'+crop(tip,[13,13,2,2])+'</g>';
}
module.exports=Object.entries({source_motor:motor,arcane_cannon:cannon,precise_relay:relay,
  arcane_axis:k=>shaft(k,true),ars_nouveau_axis:k=>shaft(k,false)}).map(([name,draw])=>({
  key:'block/'+name,alpha:draw===cannon||name==='arcane_axis'?'translucent':'cutout',
  composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k),draw===cannon||draw===relay?32:16);
  }
}));

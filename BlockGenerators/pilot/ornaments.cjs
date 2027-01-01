'use strict';
const {polygon,shade,rectangle,turn,bevel,move,facets}=require('../core.cjs');
const {regular,compose,fill}=require('../surface.cjs');
const {bolt,disk,tube}=require('../hardware.cjs');
const {cut,folds}=require('./drapery.cjs');
const {tint,stitched}=require('./upholstery.cjs');

function strands(color,part) {
  const rail=part.startsWith('top');
  const fringe=part==='bottom'||part==='top_end';
  let body=rail?bevel(0,0,128,16,0,3,'8c693d')+bolt(9,8,5,'b4975e')+bolt(119,8,5,'b4975e'):'';
  const start=rail?16:0;
  for(let i=0;i<4;i++) {
    const x=i*32+16,y=start+(i%2?80:32);
    const bead=(x,y)=>facets(regular(x,y,16,6),regular(x-1,y-2,10,6),color,49,shade(color,9))+
      polygon([[x-8,y-4],[x-2,y-9],[x-4,y-1],[x-9,y+1]],shade(color,68));
    const tail=rail||i%2?y:112;
    const end=fringe?tail:128;
    body+=polygon([[x-8,start],[x,start],[x+6,y-12],[x+2,y+3],[x,end],[x-8,end],[x-5,y+3]],
      tint(color,0.76))+polygon([[x-6,start],[x-3,start],[x+1,y-9]],shade(color,52))+bead(x,y);
    if(!rail&&i%2===0)body+=bead(x,112);
  }
  return body;
}

// The candle model selects a 6 x 16 strip for its sides and a separate 6 x 6 wax cap.
function candle(color,lit) {
  let body=tube(0,0,48,128,color,28)+rectangle(48,80,48,48,shade(color,7));
  const wax=lit?shade(color,43):shade(color,19);
  body+=polygon([[0,0],[48,0],[48,12],[43,21],[39,18],[34,30],[30,28],[26,16],[18,19],
    [16,44],[11,48],[8,39],[9,24],[0,17]],wax);
  body+=polygon([[5,6],[42,5],[28,11],[13,10],[11,28]],shade(wax,30))+
    disk(72,104,20,wax,9,-20)+disk(72,104,10,lit?'ffbb4a':shade(color,-15),7,-14)+
    polygon([[69,109],[72,97],[76,98],[75,108]],lit?'fff3b8':'3f2c26');
  return body;
}

function paper(color,top) {
  const frame='795037';
  const shadeColor=tint(color,0.86);
  let body=rectangle(0,0,96,96,shadeColor)+
    polygon([[8,19],[86,14],[69,50],[22,59]],shade(shadeColor,22));
  if(top)return body+bevel(0,0,96,96,0,6,shadeColor)+bevel(8,8,80,80,2,5,frame)+
    bevel(13,13,70,70,4,5,shade(shadeColor,19))+disk(48,48,11,frame);
  for(let i=1;i<6;i++)body+=rectangle(0,16*i,96,3,shade(shadeColor,-18));
  return body+bevel(0,0,96,7,0,2,frame)+bevel(0,89,96,7,0,2,frame);
}

function amphora(color,part) {
  const clay=tint(color,0.58);
  if(part==='top')return rectangle(0,0,64,64,clay)+bevel(8,8,48,48,3,5,shade(clay,-14),-30)+
    rectangle(16,16,32,32,shade(clay,-39));
  let body=rectangle(0,0,96,96,clay)+polygon([[6,0],[28,0],[23,27],[16,72],[10,45]],shade(clay,13))+
    polygon([[76,0],[96,0],[96,96],[70,96],[83,80]],shade(clay,-14));
  for(const y of [8,77])body+=rectangle(0,y,96,9,shade(clay,-22))+rectangle(0,y+1,96,3,shade(clay,30));
  if(part==='front')body+=disk(48,48,22,shade(clay,-23),8,-16)+
    polygon([[32,57],[36,38],[56,35],[64,50],[53,62],[44,52],[53,44],[50,51],[54,55],
      [59,49],[54,40],[39,42]],shade(clay,42));
  return body;
}

function plate(color) {
  const glaze=tint(color,0.8);
  return bevel(0,0,112,112,0,5,glaze)+disk(56,56,49,shade(glaze,19),12,20)+
    disk(56,56,36,glaze,12,-22)+polygon([[20,44],[24,33],[43,20],[29,35]],shade(glaze,48));
}

function honey(color,part) {
  // Each pass is rendered on the honey model. Do not stack partially opaque cell outlines.
  const opacity={bottom:192,side:222,top:223}[part]/255;
  let body=fill(shade(color,-20));
  for(let j=-1;j<=5;j++)for(let i=-1;i<=5;i++) {
    const x=(i+0.5*(j&1))*32,y=j*32;
    const tone=shade(color,((i+4+3*(j+4))%4)*5-8);
    const cell=[[-15,-9],[0,-20],[15,-9],[15,9],[0,20],[-15,9]];
    body+=move(x,y,facets(cell,cell.map(([u,v])=>[u*0.75,v*0.81]),tone,19));
  }
  if(part!=='bottom')body+=rectangle(0,0,128,6,shade(color,19))+
    polygon([[0,4],[74,5],[63,18],[51,16],[40,32],[32,13]],shade(color,24));
  if(part==='top')body+=polygon([[62,36],[92,17],[113,29],[106,68],[84,77],[68,59]],'fffad2',0.31);
  return compose({body,opacity});
}

function present(color,part) {
  const ribbon=shade(color,72),shadow=tint(color,0.48);
  const top=part==='top';
  if(part==='inside')return bevel(16,16,96,96,0,13,tint(color,0.67),-28)+bevel(31,31,66,66,4,6,shadow,-14);
  let body=bevel(8,8,112,112,0,5,color)+polygon([[12,78],[84,11],[115,11],[45,112],[12,114]],shade(color,15));
  for(const a of [0,90])body+=turn(a,bevel(54,8,20,112,0,3,ribbon));
  if(part==='side'||part==='trapped') {
    body+=bevel(8,8,112,32,0,4,shade(color,12))+bevel(54,8,20,32,0,3,ribbon)+rectangle(16,40,96,6,shadow);
    if(part==='trapped')body+=polygon([[48,45],[80,45],[80,61],[64,70],[48,61]],'7e2738')+bolt(64,56,6,'eccf56');
    return cut(body,[[1,1,14,4],[2,5,12,10]]);
  }
  if(top) {
    for(const a of [0,180])body+=turn(a,
      polygon([[63,62],[38,29],[17,36],[20,64],[35,72],[54,64],[34,60],[29,42],[41,43]],ribbon)+
      polygon([[63,62],[38,29],[17,36],[37,35]],shade(ribbon,24)));
    body+=disk(64,64,13,ribbon,6);
  }
  return body;
}

function sack(color,part) {
  const burlap=tint(color,0.76);
  if(part==='bottom')return bevel(16,16,96,96,0,6,burlap)+stitched(color,23,99,82);
  if(part==='open')return bevel(24,24,80,80,0,8,tint(color,0.42),-25)+
    bevel(24,104,80,16,0,3,burlap);
  if(part==='closed')return bevel(0,0,48,48,0,6,burlap)+bevel(48,0,48,48,0,6,tint(color,0.63),-29);
  if(part==='front')return cut(folds(burlap,[82,69,96,96,110],5,16)+
    bevel(48,24,32,8,1,2,'c19e6b')+stitched(color,18,115,92),[[5,0,6,3],[6,3,4,1],[2,4,12,12]]);
  return bevel(16,16,96,96,0,9,burlap)+disk(64,64,34,tint(color,0.63),7,-24)+disk(64,64,22,burlap,6,25);
}
module.exports={strands,candle,paper,amphora,plate,honey,present,sack};

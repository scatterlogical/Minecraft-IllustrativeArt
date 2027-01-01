'use strict';
const {shade,rectangle,polygon,bevel,move,turn,group}=require('../core.cjs');
const {disk,bolt}=require('../hardware.cjs');
const {cut,folds}=require('./drapery.cjs');
const textile=require('../textile.cjs');

const oak='966335';
function tint(color,factor) {
  return color.replace(/../g,pair=>Math.round(parseInt(pair,16)*factor).toString(16).padStart(2,'0'));
}
function stitched(color,x,y,length) {
  let seam=rectangle(x,y,length,3,shade(color,-30));
  for(let i=x+3;i<x+length-4;i+=11)seam+=polygon([[i,y],[i+6,y],[i+5,y+2],[i-1,y+2]],shade(color,38));
  return seam;
}
function tuft(color,x,y) {
  const wrinkle=polygon([[1,-1],[18,-15],[6,-2],[7,1]],shade(color,-24))+
    polygon([[3,3],[23,19],[5,7],[0,6]],shade(color,17))+
    polygon([[-1,3],[-17,12],[-13,7],[-5,2]],shade(color,-29))+
    polygon([[-4,0],[-17,-17],[-5,-9],[0,-2]],shade(color,16));
  return move(x,y,wrinkle)+disk(x,y,6,shade(color,-13),6,-24)+bolt(x,y,3.8,shade(color,23));
}
function cushion(color,sides='trbl',buttons=1) {
  let body=textile({fabric:'wool',color,depth:7});
  for(let i=0;i<4;i++)if(sides.includes('trbl'[i])) {
    const lip=rectangle(0,0,128,7,shade(color,i<1||i===3?20:-23))+
      polygon([[5,7],[24,7],[15,11],[12,19]],shade(color,-14));
    body+=turn(i*90,lip+stitched(color,7,7,114));
  }
  if(buttons===1)return body+tuft(color,64,64);
  if(buttons===4)for(const x of [34,94])for(const y of [34,94])body+=tuft(color,x,y);
  return body;
}

function lamp(color,part) {
  const shadePanel=folds(color,[128,128,128,128],4,17);
  if(part==='side')return cut(shadePanel+stitched(color,0,5,128)+stitched(color,0,47,128)+
    rectangle(0,54,128,10,oak),[[0,0,16,7],[0,7,4,1],[6,7,4,1],[11,7,4,1]]);
  const cross=bevel(0,33,80,14,2,3,oak)+bevel(33,0,14,80,2,3,oak);
  return cut(shadePanel+cross+bolt(40,40,8,'c99d54'),
    [[0,0,10,2],[0,2,2,2],[4,2,2,2],[8,2,2,2],[0,4,10,2],[0,6,2,2],[4,6,2,2],[8,6,2,2],[0,8,10,2]]);
}

function sofa(color,part) {
  if(part==='back'||part==='seat_back') {
    const padding=folds(color,[128,124,129,128],3,15);
    return cut(padding+stitched(color,0,3,128)+stitched(color,0,50,128)+
      (part==='seat_back'?tuft(color,64,20):rectangle(0,30,128,10,shade(color,-16)))+
      bevel(96,72,32,32,3,4,shade(color,-9)),[[0,0,16,5],[0,5,1,1],[0,6,16,3],[0,9,9,3],[12,9,4,4]]);
  }
  if(part==='seat_back_1')return cut(cushion(color,'tl',4)+bevel(0,104,72,24,2,3,color),[[0,0,16,12],[0,13,9,3]]);
  if(part==='seat_back_2')return cut(cushion(color,'tr',4),[[0,0,16,14]]);
  if(part==='seat_side'||part==='seat_front') {
    const front=part==='seat_front';
    const height=front?128:64;
    let body=rectangle(0,0,128,height,color);
    for(let y=0;y<height;y+=32)body+=bevel(0,y+2,128,28,3,4,color)+stitched(color,0,y+25,128);
    return body+bevel(0,height-17,128,17,1,3,oak);
  }
  const sides={seat_corner:'br',seat_edge:'tl',seat_inner:'',seat_middle:'t',seat_single:'tlr'}[part];
  if(sides===undefined)throw Error('Unknown sofa panel '+part);
  let body=cushion(color,sides,part==='seat_corner'?1:4);
  for(let i=0;i<4;i++)if(sides.includes('trbl'[i])&&part!=='seat_corner') {
    body+=turn(i*90,bevel(0,0,128,18,2,3,'99693b')+polygon([[0,4],[45,6],[87,3],[46,9]],'b47b41'));
  }
  return body;
}

function stool(color,part) {
  if(part==='side') {
    return cut(folds(color,[128,129,127,128],4,16)+stitched(color,0,29,128)+
      bevel(0,96,80,16,2,2,oak)+bevel(0,112,112,16,2,2,color),[[0,0,16,5],[0,12,10,2],[0,14,14,2]]);
  }
  if(part==='tall')return cut(group('scale(.75 .75)',cushion(color,'trbl'))+
    bevel(0,96,96,32,1,5,shade(color,-12))+stitched(color,0,112,96),[[0,0,12,16]]);
  return cushion(color,'trbl',4);
}

function seat(color,side) {
  if(!side)return cushion(color,'trbl',4);
  // Create's seat model consumes only the bottom eight units of the side sheet.
  return rectangle(0,64,128,32,color)+stitched(color,0,69,128)+
    polygon([[0,84],[30,91],[66,83],[91,92],[128,83],[128,96],[0,96]],shade(color,-17))+
    rectangle(0,96,128,32,'82766a')+bevel(12,96,104,32,2,4,oak)+
    bevel(20,101,88,17,2,3,'cea36b')+bolt(6,111,5,'a6a39c')+bolt(122,111,5,'a6a39c');
}

function sail(color) {
  const sailcloth=textile({fabric:'wool',color,depth:6});
  let body=sailcloth+polygon([[0,2],[40,25],[77,49],[21,23],[37,34]],shade(color,-16))+
    polygon([[128,125],[49,90],[89,98],[81,88]],shade(color,-19));
  for(let i=0;i<4;i++) {
    let seam=stitched(color,0,4,128);
    for(const x of [14,46,78,110])seam+=bevel(x,0,10,17,2,2,'caad7e');
    body+=turn(90*i,seam);
  }
  return body;
}

// The cushion is a 64 x 64 box unwrap. The lid and underside occupy the central pair of 16-unit squares.
function pillow(color) {
  const dye=tint(color,0.84);
  let body=rectangle(0,32,128,16,dye)+stitched(dye,0,38,128);
  body+=move(32,0,group('scale(.25)',cushion(dye,'trbl',1)));
  body+=move(64,0,group('scale(.25)',cushion(dye,'trbl',0)));
  return cut(body,[[4,0,8,4],[0,4,16,2]]);
}
function hammock(color) {
  const cloth=folds(tint(color,0.8),[128,126,130,128],5,16);
  return cloth+stitched(color,0,6,128)+stitched(color,0,118,128);
}

module.exports={tint,stitched,tuft,cushion,lamp,sofa,stool,seat,sail,pillow,hammock};

// Bottle glass, cork and a calf for the small jar's packed inventory model.
'use strict';
const {polygon,octagon,rectangle,move,group,shade,bevel}=require('../core.cjs');
const {fill,compose}=require('../surface.cjs');
const {outline,disk}=require('../hardware.cjs');
const {gleam,inset,within}=require('./flux.cjs');
const timber=require('../timber.cjs');

function pane(w,h,lid=false) {
  const thickness=lid?7:5;
  const inner=octagon(thickness,thickness,w-2*thickness,h-2*thickness,w*0.18);
  const shape=outline([[0,0],[w,0],[w,h],[0,h]])+' '+outline(inner);
  const frame=compose({body:rectangle(0,0,w,h,'abc5ce')+bevel(0,0,w,h,6,3,'d8f0f7',31),mask:shape});
  if(lid)return frame+rectangle(2,h-3,w-4,3,'bdd6df');
  return frame+gleam(9,22,13)+gleam(w-23,h-13,11);
}

function cork(w,h,top=false) {
  const wood=timber({color:'b3894d',boards:3,seed:7,depth:13});
  const body=top?inset(0,0,w,h,wood):rectangle(0,0,w,h,'a97943');
  return rectangle(0,0,w,h,'82532c')+body+(top?
    polygon([[1,1],[w-1,1],[w-3,3],[3,4],[2,h-2]],'e2bb7c'):
    polygon([[0,0],[w,0],[w,2],[w*0.64,2],[w*0.47,h*0.55],[w*0.37,2],[0,2]],'e6b877'));
}

// Packed in model-space eighths, the same 6x7 body and 4x1 neck appear in both jar models.
function jar(item=false) {
  const glass=pane(48,56)+move(48,0,pane(48,48,true))+move(48,48,group('rotate(180 24 24)',pane(48,48)))+
    move(0,56,pane(32,32,true));
  const cap=within(move(32,56,cork(16,16,true))+move(32,72,cork(16,16)),
    [[32,56,16,32]]);
  const lip=rectangle(0,0,32,8,'d8f0f7')+rectangle(0,1,32,2,'ffffff')+rectangle(0,6,32,2,'8eaaba');
  return glass+cap+move(item?120:0,item?0:88,lip)+move(32,item?112:88,cork(16,8));
}

function milk() {
  return fill('fcf9e9')+polygon([[0,104],[29,97],[66,101],[92,92],[104,96],[128,88],[128,128],[0,128]],
    'ebe6dd')+polygon([[37,48],[59,42],[80,45],[67,48],[79,53],[52,54]],'ffffff')+
    polygon([[50,91],[62,87],[77,89],[73,91],[60,90]],'fffffd');
}

const hide='4a372b';
function coat(x,y,w,h,tone=hide,spot=true) {
  const p=(a,b)=>[x+w*a,y+h*b];
  const body=rectangle(x,y,w,h,tone)+
    polygon([p(0,0.4),p(0.16,0.24),p(0.13,0.34),p(0.69,0),p(1,0),p(0.32,0.41),p(0.23,0.37),p(0,0.6)],
      shade(tone,12))+
    polygon([p(0,1),p(0,0.62),p(0.35,0.85),p(0.28,0.73),p(0.47,0.81),p(0.61,0.63),p(0.67,0.75),
      p(0.94,0.54),p(1,0.56),p(1,1)],shade(tone,-12));
  if(!spot)return body;
  return body+polygon([p(1,0.09),p(0.81,0.16),p(0.77,0.13),p(0.57,0.26),p(0.63,0.32),p(0.52,0.43),
    p(0.74,0.38),p(0.79,0.49),p(1,0.33)],'ac9a83');
}

function calf() {
  let face=coat(0,0,24,24,hide,false)+
    polygon([[8,0],[17,0],[15,6],[13,5],[11,10],[9,7],[10,4]],'eadbc2');
  for(const x of [5,19]) {
    face+=disk(x,10,4,'271f1c',6,18,1)+disk(x,9.5,3,'fbe9c3',6,29,0.7)+
      disk(x+(x<12?0.6:-0.6),10,1.9,'171417',7,11,0.4)+rectangle(x-0.5,8.2,1,1,'ffffff');
  }
  return face+bevel(4,14,16,10,3,2,'9d6f63',21)+
    polygon([[6,17],[10,17],[9,21],[7,20]],'34231d')+polygon([[15,17],[18,17],[17,21],[14,20]],'34231d');
}

function ear() {
  return polygon([[6,5],[11,2],[15,2],[11,12],[3,15]],'ad7470')+
    polygon([[8,5],[13,4],[8,11],[5,11]],'e8a09a');
}

function looseCow() {
  // Retained compatibility sprite. The placed cow renderer delegates to the game's entity renderer.
  const body=coat(0,0,128,128)+move(24,24,group('scale(1.333333)',calf()))+
    move(6,24,ear())+move(76,24,group('scale(-1 1)',ear()))+
    coat(0,80,64,48,hide,false)+coat(72,56,56,72);
  return within(body,[[24,0,64,24],[92,0,8,4],[88,4,16,12],[112,16,16,8],[0,24,128,32],
    [16,64,32,16],[0,80,64,48],[72,56,56,72]]);
}

function cowJar() {
  let body=jar(true)+move(0,88,calf())+coat(24,88,24,24,hide,false)+coat(48,96,18,24)+
    coat(72,96,24,18)+coat(96,64,18,24,hide,false)+coat(96,88,24,18)+
    move(48,96,ear())+move(114,64,group('scale(-1 1)',ear()));
  // Separate head, rump, belly, hoof ends and lateral leg strips in the 256-unit item model.
  for(const [x,y,w,h] of [[96,0,18,26],[96,32,18,26],[0,112,26,12],[96,112,26,12],
    [120,8,18,12],[120,24,18,12]])body+=coat(x,y,w,h);
  for(const [x,y] of [[0,128],[8,128],[16,128],[24,128],[32,120],[40,120],[48,120],[56,120],
    [64,120],[72,120],[80,120],[88,120],[120,40],[120,56],[120,72],[120,88],
    [128,40],[128,56],[128,72],[128,88]]) {
    body+=coat(x,y,6,12,hide,false)+rectangle(x,y+8,6,4,'211f23');
  }
  for(const [x,y] of [[96,128],[104,128],[112,128],[120,128],[128,128],[120,104],[128,104],
    [128,112],[128,120],[32,136]])body+=rectangle(x,y,6,6,'241f20');
  for(const [x,y] of [[40,136],[48,136],[56,136],[64,136],[72,136],[136,40],[136,56],[136,72]]) {
    body+=rectangle(x,y,3,9,'c7b095')+rectangle(x,y+7,3,2,'958271');
  }
  for(const [x,y] of [[80,136],[88,136],[96,136],[136,88]])body+=rectangle(x,y,3,3,'ded2ad');
  return body;
}

module.exports={jar,cowJar,looseCow,pane,milk};

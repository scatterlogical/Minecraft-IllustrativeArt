// Enamelled appliances and brushed steel. Coordinates are pixels at 128x per block.
'use strict';
const {shade,bevel,rectangle,polygon,move,group}=require('../core.cjs');
const {disk,bolt,strap,tube}=require('../hardware.cjs');
const {fill,compose}=require('../surface.cjs');
const {within,gleam}=require('./flux.cjs');
const {casting}=require('./cookware.cjs');

const alloy='aaaeb0',rim='666673',dark='302d35';

function glaze(x,y,w,h,color,lip=4,depth=24) {
  const p=(u,v)=>[x+w*u,y+h*v];
  return rectangle(x,y,w,h,shade(color,-32))+bevel(x,y,w,h,lip*1.5,lip,color,depth)+
    polygon([p(0.08,0.61),p(0.62,0.08),p(0.79,0.08),p(0.56,0.27),p(0.55,0.35),p(0.07,0.79)],'fffff6',0.079)+
    polygon([p(0.64,0.82),p(0.92,0.51),p(0.92,0.61),p(0.67,0.85),p(0.52,0.93)],'201b22',0.052);
}

function checker(color) {
  let tiles=fill('514c51');
  for(const x of [0,64])for(const y of [0,64]) {
    const tone=x===y?color:'d8d6d1';
    const nick=y===0?38:14;
    tiles+=move(x,y,glaze(2,2,60,60,tone,2,13)+
      polygon([[nick,61],[nick+7,55],[nick+11,59],[nick+17,61]],shade(tone,-16))+
      polygon([[nick+6,56],[nick+9,54],[nick+11,59]],shade(tone,17)));
  }
  return tiles;
}

// The entire side doubles as the face of the moving door, including the two-part tall fridge.
// No projecting hardware or decoration should be baked into the door.
function fridge(face,color) {
  if(face==='side')return glaze(8,0,112,128,color,5)+
    polygon([[15,63],[70,7],[88,7],[63,34],[54,36],[14,75]],'eff9fc',0.065)+
    polygon([[64,121],[82,117],[80,115],[91,114],[98,121]],shade(color,-11));
  if(face==='back') {
    let panel=glaze(24,8,80,112,shade(color,-12))+bevel(32,34,64,49,6,4,shade(color,-30),-22);
    for(const y of [40,49,58,67])panel+=strap(37,y,54,7,rim,29);
    return panel+disk(88,95,8,dark,7,-32,3)+disk(88,95,4,'14131a',7,31,1.5)+bolt(37,96,4,alloy);
  }
  if(face==='inside') {
    const cold=shade(color,17);
    return glaze(24,24,80,72,cold,3)+strap(24,24,80,8,'bed5d7',19)+
      polygon([[30,83],[68,39],[84,39],[50,77],[44,78],[34,90]],'e2fafa',0.23);
  }
  if(face==='top') {
    const seal=shade(color,-45);
    // The same narrow strip also feeds the gasket, the handle and the large unit's drawer pulls.
    return glaze(8,24,112,96,color)+rectangle(8,8,112,16,seal)+
      tube(24,8,8,16,alloy,49)+tube(36,8,8,16,alloy,49)+tube(84,8,8,16,alloy,49)+
      casting(8,8,16,16,alloy)+casting(104,8,16,16,alloy);
  }
  throw Error('Unmapped fridge part '+face);
}

function burner(x,y) {
  let body=disk(x,y,22,rim,10,-37,4)+disk(x,y,18,dark,10,27,3)+disk(x,y,9,'544f57',8,34,3);
  for(let i=0;i<4;i++) {
    const grate=polygon([[-3,-20],[3,-20],[2,-9],[-2,-8]],'232126')+
      polygon([[-2,-20],[3,-20],[2,-11],[-1,-10]],'524f55')+rectangle(-2,-20,4,2,'7d797e');
    body+=move(x,y,group('rotate('+90*i+')',grate));
  }
  return body;
}

function ovenFront(color,lit) {
  // Off and lit models sample different lateral slices. Keep V1-5 identical where both can see the knobs.
  const edge=0,w=128;
  let face=glaze(edge,8,w,24,color,3);
  const shell=glaze(edge,32,w,96,color)+rectangle(edge,32,w,6,shade(color,-59))+
    strap(8,40,112,8,'a0a1a6',38)+bevel(19,51,90,66,9,5,shade(color,-39),-30);
  face+=within(shell,[[24,56,80,56]],true);
  for(const x of [28,52,76,100]) {
    face+=disk(x,21,9,dark,8,22,2)+disk(x,20,7,alloy,8,32,2)+rectangle(x-1,14,2,5,dark);
  }
  let pane=rectangle(24,56,80,56,lit?'713912':'27252b')+
    bevel(24,56,80,56,5,4,lit?'bd5913':'36343b',-31);
  if(lit)pane+=polygon([[28,62],[81,60],[99,68],[96,107],[38,108],[28,90]],'f39427')+
    polygon([[40,83],[58,66],[89,64],[83,89],[69,105],[47,100]],'ffc244');
  pane+=polygon([[29,94],[68,60],[86,60],[52,89],[45,92],[30,107]],'ffffef',0.14)+
    rectangle(28,97,72,3,lit?'925426':'24222b')+gleam(31,78,15)+gleam(81,103,14);
  const body=face+compose({body:pane,opacity:lit?1:248/255});
  return lit?within(body,[[8,8,112,120]]):body;
}

function oven(face,color,lit=false) {
  if(face==='front')return ovenFront(color,lit);
  if(face==='side')return glaze(0,0,128,128,color)+rectangle(0,32,128,7,shade(color,-57))+
    strap(0,0,128,8,shade(color,-13),19)+bevel(14,49,100,65,10,4,shade(color,-9),-15);
  if(face==='bottom') {
    let base=glaze(0,0,128,128,shade(color,-23))+rectangle(0,120,128,8,dark);
    for(const x of [28,100])for(const y of [28,100])base+=disk(x,y,9,rim,7,-26,2)+bolt(x,y,6,alloy);
    return base;
  }
  if(face==='top') {
    let body=glaze(0,0,128,128,color)+glaze(8,8,112,112,shade(color,-9));
    // The 14-wide top samples UV 1..15. Its Z origin is 0.5. The tools stand over four rings.
    for(const x of [36,92])for(const y of [42,94])body+=burner(x,y);
    return body;
  }
  throw Error('Unmapped range part '+face);
}

function rack() {
  let bars='';
  for(let x=8;x<112;x+=16)bars+=tube(x,8,8,96,'817f88',37);
  return bars+casting(8,8,112,8,rim)+casting(8,96,112,8,alloy);
}

function pulls() {
  let body=fill(rim)+rectangle(0,0,128,4,'dfe1de')+rectangle(0,124,128,4,'504e55');
  for(const y of [40,80])body+=strap(52,y,24,8,alloy,46);
  return body+tube(92,48,8,16,alloy,42);
}

function sink() {
  // Faucet, basin, partition and walls overlap. Carry the same quiet metal across shared regions.
  return fill('93999e')+rectangle(0,0,128,16,'b7baba')+rectangle(0,118,128,10,'798188')+
    polygon([[0,73],[70,0],[93,0],[46,47],[49,50],[0,97]],'fffffa',0.17)+
    polygon([[23,128],[128,24],[128,32],[85,77],[78,80],[34,128]],'e1edee',0.26)+
    polygon([[70,128],[128,71],[128,114],[108,123],[107,128]],'3e414e',0.14);
}

function toaster(part) {
  if(part==='feet') {
    let soles=fill('18161a');
    for(const x of [28,92])for(const y of [44,76])soles+=bevel(x,y,8,8,2,1.5,'353138',24);
    return soles;
  }
  if(part==='bottom') {
    const chrome=glaze(8,16,112,96,alloy)+glaze(24,32,80,64,rim)+casting(36,56,56,16,'49464c');
    return within(chrome,[[16,16,96,8],[8,24,112,80],[16,104,96,8]]);
  }
  if(part==='lever') {
    const slots=glaze(24,56,80,72,alloy)+bevel(53,77,22,46,5,3,rim,-31)+casting(56,84,16,36,dark);
    return within(slots,[[32,56,64,8],[24,64,80,56],[32,120,64,8]]);
  }
  if(part!=='front'&&part!=='whole')throw Error('Unmapped toaster part '+part);
  const chrome=glaze(8,48,112,80,alloy)+strap(14,56,100,7,'c8c6c4',25)+
    strap(14,115,100,5,rim,18)+polygon([[27,89],[53,64],[66,64],[28,102]],'fffdee',0.16);
  const sides=part==='whole'?[[8,56,112,64],[32,120,16,8],[80,120,16,8]]:[[8,56,112,72]];
  return within(chrome,[[16,48,96,8],...sides]);
}

module.exports={glaze,checker,fridge,oven,rack,pulls,sink,toaster};

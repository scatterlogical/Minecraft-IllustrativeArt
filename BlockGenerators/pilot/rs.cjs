// Refined Storage 2.0.9 disk and storage block family. The drive inserts have a separate LED.
'use strict';
const terminal=require('../composition/terminal.cjs');
const core=require('../core.cjs');
const flux=require('./flux.cjs');
const hardware=require('../hardware.cjs');

function chemical(count,color) {
  const {storage,steel,rim}=terminal;
  const {disk,bolt}=hardware;
  const {bevel,polygon,shade,turn}=core;
  const {radial}=flux;
  const shell=storage(count,false,color);
  // The tier lamps occupy the lower edge. Keep the retaining clips to the other three sides.
  const clips=[45,75].map(x=>bevel(x,17,8,11,2,2,shade(color,6),18)).join('');
  const tabs=clips+turn(90,clips)+turn(270,clips);
  const seat=disk(64,64,33,rim,8,-26,4,0.39)+bevel(40,40,48,48,6,4,steel,25);
  const cap=polygon([[44,68],[72,44],[83,44],[49,80]],'fbfdff',0.14)+radial(bolt(49,49,4,rim));
  return shell+tabs+seat+cap;
}

// Front U=3..6, 2..3, 7..8. Rear U=9..14. The right underside samples the line at U=7.
function insert(tint=terminal.rim) {
  const {rectangle,polygon}=core;
  const {servicePlate,dark}=terminal;
  const {within}=flux;
  const body=rectangle(16,0,96,16,dark)+servicePlate(16,0,48,16,tint)+servicePlate(64,0,48,16,tint)+
    polygon([[25,12],[35,3],[45,3],[33,12]],'b8c0d5',0.27)+
    rectangle(24,16,40,16,dark)+servicePlate(24,16,40,8,'777484')+servicePlate(24,24,40,8,'413f49');
  return within(body,[[16,0,96,8],[16,8,32,8],[56,8,56,8],[24,16,40,16]]);
}

// The lower lamps count numeric tiers. An unlit black ring is unlimited, with violet trim for creative.
function storage(type,count,color,creative=false) {
  if(type==='chemical')return chemical(count,color);
  let body=terminal.storage(count,type==='fluid',color);
  if(type==='item'||type==='fluid')return body;
  const {polygon}=core;
  const {disk}=hardware;
  const {frame,prism}=flux;
  if(creative)body+=frame(15,8,'d856e1');
  body+=disk(64,64,32,terminal.dark,8,-21,5,0.39);
  if(type==='source')return body+prism(64,64,25,'a041c4',5);
  if(type==='energy') {
    return body+disk(64,64,26,'a62d40',8,32,4,0.39)+
      polygon([[63,43],[76,42],[65,60],[78,60],[55,87],[61,68],[49,68]],'ffdd91')+
      polygon([[63,43],[72,42],[60,64],[49,68]],'fff3ce');
  }
  if(type==='soul') {
    return body+disk(64,64,26,'25516a',8,35,4,0.39)+
      polygon([[63,44],[72,53],[71,64],[78,60],[77,74],[69,82],[56,80],[49,70],[54,55],[58,63]],'42a8bb')+
      polygon([[63,58],[70,69],[66,80],[57,78],[56,68],[61,71]],'a7f4ef');
  }
  throw Error('Unknown storage '+type);
}

// Tiers and network colours occupy separate UV windows, including on the three-layer autocrafter.
const channels={black:'494450',blue:'4272d6',brown:'95512f',cyan:'22c5d8',gray:'737181',green:'52822f',
  light_blue:'76caf2',light_gray:'bdc3c3',lime:'9ed947',magenta:'e161cf',orange:'f49c35',pink:'e493ae',
  purple:'a253db',red:'dc4736',white:'e1e8ed',yellow:'f9da54',inactive:'201e28'};

function lamps(areas,color) {
  return areas.map(([x,y,w,h])=>core.rectangle(x,y,w,h,core.shade(color,-32))+
    terminal.phosphor(x,y,w,h,color)).join('');
}

function crafter(top,areas,dark=false) {
  const {bevel,rectangle}=core;
  const {disk}=hardware;
  const trim=dark?'34314d':terminal.rim;
  const inside=dark?'1e1d32':'4c4953';
  let body=terminal.cover(dark?'2d2e43':'73717d');
  if(top) {
    const corner=bevel(11,11,28,28,5,3,dark?'afc6d7':trim);
    body+=flux.radial(corner)+disk(64,64,47,trim,8,32,5,0.39)+disk(64,64,41,terminal.dark,8,-33,5,0.39);
    const jaw=rectangle(56,25,16,26,inside)+bevel(50,38,28,11,3,2,trim,-24);
    body+=flux.radial(jaw)+disk(64,64,17,'565264',8,-16,3,0.39);
  } else {
    const edge=bevel(6,36,12,87,2,2,'191827',-27);
    if(dark)body+=edge+core.move(104,0,edge);
    body+=terminal.lip(22,15,84,30,inside)+bevel(44,28,40,16,3,3,terminal.ink,-17);
    body+=bevel(18,51,92,63,7,5,inside,-22)+bevel(46,55,36,55,5,4,trim);
    if(dark)body+=disk(64,72,16,terminal.ink,8,26,3,0.39)+terminal.slots(53,93,22,2,6);
    else body+=terminal.slots(52,63,24,3,13);
  }
  return flux.within(body,areas,true);
}

module.exports={chemical,insert,storage,channels,lamps,crafter};

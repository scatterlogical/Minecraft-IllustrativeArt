'use strict';
// Rail vehicle components, expressed in 128x block coordinates.
const {rectangle,polygon,shade,turn,group,move,bevel}=require('../core.cjs');
const {bolt,disk,tube,strap}=require('../hardware.cjs');
const timber=require('../timber.cjs');
const {layouts}=require('../extension/layouts.cjs');
const brass='c69143',copper='b96142',steel='858788',iron='454950',black='282733';
const dyes={
  white:'d7d6ca',orange:'c76b31',magenta:'ac529c',light_blue:'5999bf',yellow:'d0a13a',lime:'759936',
  pink:'c87788',gray:'595b62',light_gray:'9a9897',cyan:'398186',purple:'76418e',blue:'40569d',
  brown:'765039',green:'516638',red:'913643',black:'37343d',netherite:'49434b'
};

function compose() {
  let counter=0;
  function clip(x,y,w,h,body) {
    const id='rolling'+counter++;
    return '<defs><clipPath id="'+id+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+
      '"/></clipPath></defs><g clip-path="url(#'+id+')">'+body+'</g>';
  }
  const fit=(x,y,w,h,body)=>move(x,y,group('scale('+w/128+' '+h/128+')',clip(0,0,128,128,body)));
  function board(x,y,w,h,color,grain=3,seed=13) {
    const face=timber({color,seed,boards:1,grain,groove:10,chipping:0.8,depth:24});
    return fit(x,y,w,h,face);
  }
  return {clip,fit,board};
}

// A cold-rolled sheet with a diagonal reflection that repeats over the tile edges.
function rolled(color) {
  let body=rectangle(0,0,128,128,color);
  for(const x of [-128,0,128]) {
    body+=polygon([[x,128],[x+128,0],[x+158,0],[x+30,128]],'fff2c8',0.055);
    body+=polygon([[x+38,128],[x+166,0],[x+174,0],[x+46,128]],'fff9d3',0.038);
    body+=polygon([[x+84,128],[x+212,0],[x+233,0],[x+105,128]],'150d1e',0.05);
  }
  return body;
}

function surround(mask,color,width=12,stud=true) {
  let body='';
  for(let i=0;i<4;i++) {
    const open=mask&(1<<i),adjacent=mask&(1<<((i+1)%4));
    const light=i===0?1:i===1?-0.7:i===2?-1:0.7;
    let edge='';
    if(!open) {
      edge=rectangle(0,0,128,width+2,shade(color,-47))+
        rectangle(0,0,128,width,color)+rectangle(0,0,128,2,shade(color,26*light))+
        rectangle(0,width-3,128,3,shade(color,-26*light));
      if(stud) edge+=bolt(64,width/2,width*0.32,shade(color,12));
    }
    if(!open&&!adjacent || open&&adjacent&&!(mask&(16<<i))) {
      const tone=shade(color,light*8);
      edge+=polygon([[128,0],[128,width+6],[128-width,width],[122-width,0]],tone);
      if(stud) edge+=bolt(128-width*0.56,width*0.56,width*0.38,shade(tone,16));
    }
    body+=turn(i*90,edge);
  }
  return body;
}

function connected(sheet,layout,draw) {
  const layoutsByKind={
    omni:layouts.Create,
    rectangle:[4,4,[4,6,14,12,5,7,15,13,1,3,11,9,0,2,10,8].map(m=>m|240)],
    boiler:[2,2,[0,10,2,8]],horizontal:[2,2,[0,2,8,10]],vertical:[2,2,[0,1,4,5]]
  };
  const [w,h,masks]=layoutsByKind[layout];
  return sheet(Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>{
    const mask=masks[y*w+x];
    return mask===undefined?'':draw(mask);
  })));
}

function tank(mask,color,inner,top) {
  const field=inner?'38373a':'41444a';
  let body=rolled(field);
  if(!inner&&!top) {
    if(!(mask&8))body+=rectangle(0,0,20,128,shade(field,-16));
    if(!(mask&2))body+=rectangle(108,0,20,128,shade(field,-10));
  }
  body+=surround(mask,color,inner?23:top?19:16);
  return body;
}

function bearing(x,y,r,color=brass) {
  return disk(x,y,r,color,8,36,r*0.14,Math.PI/8)+disk(x,y,r*0.75,'211e24',8,-42,r*0.24,Math.PI/8)+
    polygon([[x-r*0.38,y-r*0.22],[x+r*0.12,y-r*0.55],[x+r*0.44,y-r*0.23],[x,y-r*0.37]],'a6acb0',0.23);
}

function cylinder(x,y,w,h,color,ends=3) {
  const lip=Math.min(9,h*0.18);
  let body=tube(x,y,w,h,color,36);
  if(ends&1) body+=tube(x,y,w,lip,shade(color,18),43)+rectangle(x,y+lip,w,2,'171320',0.48);
  if(ends&2) body+=tube(x,y+h-lip,w,lip,shade(color,-9),30)+rectangle(x,y+h-3,w,3,'171320',0.5);
  return body;
}

function girder(x,y,w,h,color,trim=brass) {
  const edge=Math.min(w*0.12,h*0.18,10);
  let body=rectangle(x,y,w,h,shade(color,-24))+bevel(x,y,w,h,edge,edge*0.6,color,22);
  for(const v of [y,y+h-edge])body+=strap(x,v,w,edge,trim,30);
  if(w>34&&h>22)for(const u of [x+edge+3,x+w-edge-3])body+=bolt(u,y+h/2,Math.min(6,edge*0.7),steel);
  return body;
}

module.exports={brass,copper,steel,iron,black,dyes,compose,rolled,surround,connected,tank,bearing,cylinder,girder};

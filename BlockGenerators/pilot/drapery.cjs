'use strict';
const {polygon,shade,rectangle,group,move}=require('../core.cjs');
const {compose}=require('../surface.cjs');

// The middle stops leave enough headroom for a broad illuminated plane on light fabrics.
const dyes={
  amber:'bc6a17',aquamarine:'277b7a',bubblegum:'da65ac',cherenkov:'098cbf',conifer:'a1bb52',
  fluorescent:'ded9a2',honey:'e39d36',icy_blue:'88cfe2',lavender:'bc83da',maroon:'922128',
  mint:'82cda1',navy:'273477',peach:'c29671',persimmon:'bf4925',rose:'db3256',
  spring_green:'ade48a',ultramarine:'5653d3',wine:'752452'
};
const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
const mask=rects=>rects.map(([x,y,w,h])=>box(8*x,8*y,8*w,8*h)).join('');
const cut=(body,areas)=>compose({body,mask:mask(areas)});
const mirror=body=>group('translate(128 0) scale(-1 1)',body);

// Pleats can gather towards either edge. The outside profile follows the width of the hanging cloth.
function folds(color,widths,count=4,depth=27) {
  const last=widths.length-1;
  const stops=widths.map((w,i)=>[w,128*i/last]);
  const boundary=(n,offset)=>stops.map(([w,y],j)=>{
    const s=(n+offset)/count;
    const bow=Math.sin((j+n*3)*2.2)*Math.sin(Math.PI*j/last);
    return [s*w+bow*w*0.049/count,y];
  });
  const arc=(n,left,right,light)=>polygon(boundary(n,left).concat(boundary(n,right).reverse()),shade(color,light));
  let body=rectangle(0,0,128,128,shade(color,-depth));
  for(let n=0;n<count;n++) {
    const mid=n%2?-0.23:0.04;
    const ridge=boundary(n,0.24),swell=boundary(n,0.51);
    body+=arc(n,0.04,0.98,mid*depth)+arc(n,0.68,0.98,-depth*0.48)+arc(n,0.14,0.39,depth*0.61);
    body+=polygon([ridge[0],swell[1],ridge[2],boundary(n,0.09)[1]],shade(color,depth*0.9));
    body+=polygon([boundary(n,0.36)[last],boundary(n,0.59)[last-1],boundary(n,0.46)[last-2],
      boundary(n,0.69)[last]],shade(color,-depth*0.33));
  }
  return body;
}

function hem(color,y,width) {
  let body=rectangle(0,y,width,9,shade(color,-24))+rectangle(0,y+2,width,3,shade(color,30));
  for(let x=6;x<width;x+=14)body+=polygon([[x,y+5],[x+5,y+4],[x+3,y+7],[x-1,y+7]],'f4d7ab',0.63);
  return body;
}

function hanging(color,state) {
  if(state==='closed_top')return folds(color,[128,130,126,128,128])+hem(color,2,128);
  if(state==='closed_bottom')return cut(folds(color,[128,126,130,128])+hem(color,101,128),
    [[0,0,16,14],[0,14,3,1],[4,14,4,1],[9,14,3,1],[13,14,3,1]]);
  if(state==='middle')return cut(folds(color,[128,126,131,128])+hem(color,18,128),
    [[0,0,16,4],[1,4,6,1],[9,4,6,1],[2,5,4,1],[10,5,4,1]]);
  // Both models sample the same single panel. Mirroring belongs to the model.
  // Retain the silhouette at the mod's cell centres and run the folds through the join.
  if(state==='open_top')return compose({
    body:folds(color,[128,128,125,115,102,83,60])+hem(color,2,128),
    mask:'M0 0H128V29L124 40L120 52L114 60L111 68L105 77L102 85L86 102L75 114L60 126V128H0Z'
  });
  if(state==='open_bottom')return compose({
    body:folds(color,[60,41,48,43,49,48])+hem(color,101,48)+hem(color,13,48),
    mask:'M0 0H60V2L46 13L41 20L48 28L47 43L40 52L42 61L47 67L49 94L48 120H0Z'
  });
  throw Error('Unknown hanging curtain '+state);
}

const openings={
  bottom:[[0,0,4,6],[0,6,3,6],[0,12,2,3],[0,15,1,1]],
  compact:[[0,0,6,3],[0,3,5,5],[0,8,4,4],[0,12,3,1],[0,13,2,2],[0,15,1,1]],
  middle:[[0,0,4,16]],
  top:[[0,0,7,4],[0,4,6,3],[0,7,5,1],[0,8,4,8]]
};
const profiles={bottom:[32,32,28,24,15,8],compact:[48,45,40,33,25,6],
  middle:[32,32,32,32],top:[56,53,39,32,32,32]};

function furnish(color,state) {
  const cloth=shade(color,-36);
  if(state==='closed')return folds(cloth,[128,126,130,128],5);
  if(state==='closed_bottom')return cut(folds(cloth,[128,126,130,128],5)+hem(cloth,107,128),
    [[0,0,16,15],[1,15,1,1],[4,15,1,1],[7,15,2,1],[11,15,1,1],[14,15,1,1]]);
  const [,side,part]=state.split('_');
  const panel=cut(folds(cloth,profiles[part],2)+
    (part==='middle'||part==='compact'?hem(cloth,60,40):''),openings[part]);
  return side==='right'?mirror(panel):panel;
}

// Item model UVs are measured in a 64-unit atlas. A row of narrowing islands wraps the gathered edge.
function item(color) {
  const pieces=[];
  const place=(x,y,w,h,body)=>pieces.push(move(2*x,2*y,group('scale('+w/64+' '+h/64+')',body)));
  let mask='';
  const uv=(x,y,w,h)=>{mask+=box(x*2,y*2,w*2,h*2);};
  uv(1,0,16,1);
  for(const x of [32,36,42,51,57])uv(x,0,1,1);
  uv(0,1,34,5);
  uv(35,1,14,3);
  uv(43,4,1,1);
  uv(37,5,12,1);
  uv(50,1,14,8);
  uv(57,9,6,1);
  uv(52,10,12,1);
  for(let n=0;n<9;n++) {
    const y=n<3?7+n*3:16+2*(n-3);
    uv(0,y,32-n*2,n<3?2:1);
    uv(30-2*n,y-1,1,1);
  }
  for(let n=0;n<2;n++) {
    uv(0,28+2*n,14-n*2,1);
    uv(12-2*n,27+2*n,1,1);
  }
  uv(6,31,1,1);
  uv(12,31,1,1);
  uv(0,32,14,3);
  uv(10,35,1,1);
  uv(0,36,12,1);
  uv(6,37,1,1);
  uv(12,37,1,1);
  uv(0,38,14,8);
  uv(6,46,5,1);
  uv(0,47,12,1);
  uv(31,15,16,1);
  uv(30,16,34,30);
  for(const [x,w] of [[31,3],[35,2],[38,5],[44,3],[48,3],[52,5],[58,2],[61,3]])uv(x,46,w,1);
  uv(1,49,17,1);
  for(let n=0;n<4;n++) {
    uv(n*2,n===0?50:53+n*3,34-n*2,n===0?5:2);
    if(n>0)uv(17+n,52+n*3,1,1);
  }
  for(let n=0;n<8;n++) {
    uv(38+n*2,49+n*2,26-n*2,1);
    uv(51+n,48+n*2,1,1);
  }
  // The large flat piece gets four folds. Narrow folded gussets have their own seam direction.
  place(0,0,64,64,folds(color,[128,124,132,128],7));
  place(30,15,34,32,folds(color,[128,125,129,128])+hem(color,114,128));
  place(0,0,34,32,folds(color,[128,117,93,76,54,40],4));
  place(0,32,14,16,folds(color,[128,117,125,128],2)+hem(color,22,128));
  place(0,49,34,15,folds(color,[128,126,120,111],4));
  place(34,0,30,11,folds(color,[128,115,121,128],3));
  return compose({body:pieces.join(''),mask});
}

module.exports={dyes,cut,mask,mirror,folds,hem,item,hanging,furnish};

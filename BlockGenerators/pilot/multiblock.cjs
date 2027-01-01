// Mekanism uses CTM's four quadrant-source tiles for normal connections and
// 12 by 4 OptiFine sheets for the boiler and evaporator proxies.
'use strict';
const {rectangle,polygon,bevel,shade,move,turn}=require('../core.cjs');
const {disk,bolt}=require('../hardware.cjs');
const {radial,within}=require('./flux.cjs');
const connected=require('../connected.cjs');
function connectedTile(props,mask) {
  const directions=[1,2,4,8];
  return connected({...props,joins:directions.map(bit=>!!(mask&bit)),
    diagonals:directions.map(bit=>!!(mask&(bit<<4)))});
}

const partial=[255,5,10,15];
const full=[
  0,2,10,8,6,12,7,14,31,47,207,159,
  4,38,110,76,3,9,11,13,143,79,111,63,
  5,55,255,205,39,78,23,46,223,191,95,175,
  1,19,155,137,27,141,139,77,239,127,15,255
];
const iron='797681',aluminium='a19d9e',steel='514e59',carbon='2f2c37',dark='151621';
const copper='ad5835',teal='3defac',blue='37d2ea',red='ee4d5b',amber='edb257';

function bank(c,draw,masks=partial) {
  const cols=masks===partial?2:12;
  const rows=[];
  for(let i=0;i<masks.length;i+=cols)rows.push(masks.slice(i,i+cols).map(mask=>draw(c,mask)));
  return c.sheet(rows);
}

function metadata(ns,key,neighbors=[],inside=false,layer='SOLID',proxy=false) {
  const ctm={ctm_version:1,type:'CTM',layer,textures:[ns+':ctm/'+key]};
  if(neighbors.length)ctm.extra={connect_to:neighbors.map(block=>({block:ns+':'+block}))};
  if(inside)ctm.extra.connect_inside=true;
  if(proxy)ctm.proxy=ns+':ctm/'+key+'_full';
  return {ctm};
}

function proxy(ns,key,neighbors) {
  const ctm={ctm_version:1,type:'ctm:optifine_full'};
  const extra={connect_to:neighbors.map(block=>({block:ns+':'+block}))};
  // The boiler's source stores extra alongside ctm. Evaporators keep extra inside ctm.
  return key==='boiler_casing'?{ctm,extra}:{ctm:{...ctm,extra}};
}

function plate(color,mask=0,trim=shade(color,-26),width=8,rivets=true) {
  return connectedTile({surface:'plate',color,trim,accent:color,width,depth:26},mask)+
    (rivets?radial(bolt(15,15,4.8,shade(color,-27))):'');
}

function glazing(mask=0,frame=steel) {
  return rectangle(0,0,128,128,'a7b8c7',0.17)+
    polygon([[14,42],[39,14],[52,14],[18,55]],'c9e7f0',0.36)+
    polygon([[67,115],[113,67],[107,87],[82,113]],'d9f4ff',0.31)+
    (mask===15?radial(rectangle(0,0,8,8,frame)):connectedTile({surface:'window',trim:frame,accent:iron,width:8},mask));
}

function frame(x,y,w,h,color=iron,depth=24) {
  return bevel(x,y,w,h,6,4,shade(color,-34),depth)+
    bevel(x+4,y+4,w-8,h-8,4,3,color,depth)+
    polygon([[x+8,y+8],[x+w*0.64,y+7],[x+8,y+h*0.52]],'fff9ec',0.075);
}

function vents(x,y,w,h,count=5,color=steel) {
  let body=bevel(x,y,w,h,5,4,shade(color,-44),-29);
  const pitch=(h-8)/count;
  for(let i=0;i<count;i++) {
    const top=y+4+pitch*i;
    body+=polygon([[x+4,top],[x+w-9,top],[x+w-4,top+pitch*0.66],[x+10,top+pitch*0.66]],color)+
      polygon([[x+4,top],[x+w-8,top],[x+w-6,top+2],[x+7,top+2]],shade(color,25));
  }
  return body;
}

function bands(x,y,w,h,lit=amber) {
  let body=rectangle(x,y,w,h,dark);
  for(let u=x-h;u<x+w;u+=128/6)body+=polygon([[u,y+h],[u+9,y+h],[u+h+9,y],[u+h,y]],lit);
  return within(body,[[x,y,w,h]]);
}

function connector(x,y,r,color=steel,indicator=null,output=false) {
  let body=disk(x,y,r,color,8,27,r*0.15,Math.PI/8)+disk(x,y,r*0.75,dark,8,-22,r*0.11,Math.PI/8);
  if(indicator) {
    const led=rectangle(-3,-r+1,6,r*0.22,indicator)+polygon([[-3,-r+1],[3,-r+1],[1,-r*0.8]],'ffffff',0.43);
    for(const a of [0,90,180,270])body+=move(x-64,y-64,turn(a,move(64,64,led)));
  }
  if(output)body+=disk(x,y,r*0.54,carbon,8,27,r*0.12)+disk(x,y,r*0.33,shade(carbon,15),6,-24);
  return body;
}

function panel(x,y,w,h,cols,rows) {
  let body=bevel(x,y,w,h,2,2,steel,24)+rectangle(x+3,y+3,w-6,h-6,'466888');
  const a=(w-6)/cols,b=(h-6)/rows;
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++) {
    const left=x+3+a*i,top=y+3+b*j;
    body+=bevel(left+0.5,top+0.5,a-1,b-1,1,1,'183556',-13)+
      polygon([[left+2,top+b-2],[left+a-3,top+1],[left+a-1,top+2],[left+a*0.5,top+b-2]],'81a6ce',0.16);
  }
  return body;
}

module.exports={partial,full,bank,metadata,proxy,plate,glazing,frame,vents,bands,connector,panel,
  iron,aluminium,steel,carbon,dark,copper,teal,blue,red,amber};

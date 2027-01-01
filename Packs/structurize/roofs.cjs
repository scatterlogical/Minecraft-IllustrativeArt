'use strict';
const clays={clay:'864535',black_clay:'2a2424',blue_clay:'29325e',brown_clay:'483124',cyan_clay:'245367',
  gray_clay:'42403f',green_clay:'384327',light_blue_clay:'485c80',light_gray_clay:'656765',lime_clay:'32752d',
  magenta_clay:'793874',orange_clay:'96542e',pink_clay:'995967',purple_clay:'573372',red_clay:'772e28',
  white_clay:'999592',yellow_clay:'857122'};
const slate={slate:'595559',blue_slate:'323449',green_slate:'176b5d',moss_slate:'50534d',purple_slate:'655261'};
const stone={blackstone:'302939',gilded_blackstone:'302939'};

// Preserve the three distinct component sheets and their returns. The opaque thatch
// and slate variants do not use the stepped clay/blackstone cutout.
const slots=['','M0 0H128V128H0Z','M0 0H96V24H0Z M0 32H32V40H128V128H0Z',
  'M0 0H128V32H96V40H0Z M0 48H128V72H112V96H128V128H0Z'];

function flange(ctx,color,part,stone) {
  const {polygon,rectangle,shade,move}=ctx.use('core');
  let surface=rectangle(0,0,128,128,shade(color,-34));
  if(stone) {
    surface+=ctx.use('rock')({color,seed:19,count:21,depth:20,gap:0.12,
      openPlanes:false,roughness:0.29,bevel:0.38,chipping:0,coreLight:10});
  }
  const roll=(x,y,w,h,base)=>{
    let body=stone?'':rectangle(0,0,w,h,base);
    const d=stone?0.44:1;
    const bend=w*0.08*Math.sin(x*0.13+y);
    const cut=h*(0.31+0.25*Math.sin(8*x));
    body+=polygon([[0,0],[w*0.24,0],[w*0.19+bend,h*0.43],[w*0.23,h],[0,h]],shade(base,-18),d)+
      polygon([[w*0.76,0],[w,0],[w,h],[w*0.89,h],[w*0.84+bend,cut]],shade(base,-31),d)+
      polygon([[w*0.26,0],[w*0.53,0],[w*0.4+bend,h*0.31],[w*0.47,h],[w*0.31,h],[w*0.24,h*0.51]],
        shade(base,15),d);
    if(h>50)body+=polygon([[w,cut-16],[w*0.66+bend,cut+3],[w*0.71,cut-6],[w*0.56,cut+4],
      [w,cut-4]],shade(base,-26),d)+polygon([[w,cut-4],[w*0.56,cut+4],[w*0.71,cut+6]],shade(base,22),d);
    return move(x,y,body);
  };
  const lip=(y,h)=>{
    if(h<12)return rectangle(0,y,128,h,shade(color,-26));
    const x=64+36*Math.sin(y*1.2);
    const side=rectangle(0,y,128,h,shade(color,-8),stone?0.36:1)+
      polygon([[0,y],[128,y],[128,y+4],[77,y+4],[48,y+7],[56,y+3],[0,y+4]],shade(color,24),0.89)+
      polygon([[0,y+h],[0,y+h-4],[x-6,y+h-4],[x,y+h-11],[x+15,y+h-5],[128,y+h-4],[128,y+h]],
        shade(color,-31),0.92);
    return side;
  };
  if(part===3) {
    surface+=lip(0,40)+lip(48,24)+lip(72,24)+lip(96,32);
  } else {
    const y=part===1?32:40;
    for(let i=0;i<4;i++)surface+=roll(i*32,y,32,128-y,shade(color,i%2?3:-5));
    if(part===1) {
      for(let i=0;i<4;i++)surface+=roll(i*32,0,32,32,shade(color,-18));
      surface+=rectangle(0,27,128,5,shade(color,-39),0.84);
    } else surface+=lip(0,24)+lip(32,8);
  }
  return surface;
}

function roof(ctx,style,part) {
  const {rectangle,shade,move}=ctx.use('core');
  const {compose}=ctx.use('surface');
  if(style==='thatched') {
    const straw=ctx.use('timber')({bark:true,color:'c5a32b',angle:90,grain:0,boards:13,bend:0.27,seed:97,depth:19});
    const tie=y=>rectangle(0,y,128,9,'765121')+rectangle(0,y,128,3,'b17a28');
    return straw+tie(26)+tie(92);
  }
  if(Object.hasOwn(slate,style)) {
    const color=slate[style];
    const rows=part===3?4:2;
    const shingles=ctx.use('masonry')({rows,columns:part===3?1:3,stagger:0.5,color,
      mortar:shade(color,-41),edge:5,joint:2,corner:4,weather:style==='moss_slate'?0.48:0,
      bend:0.86,chipping:0.63,depth:22,seed:part===2?55:53});
    return part===1?move(0,-30,shingles+move(0,128,shingles)):shingles;
  }
  const isStone=Object.hasOwn(stone,style),color=isStone?stone[style]:clays[style];
  let material=flange(ctx,color,part,isStone);
  if(style==='gilded_blackstone') {
    const {carving}=ctx.use('ribbon');
    const fissure=carving(19,0.84).ribbon;
    for(const line of [[[5,58,0.3],[34,40],[52,51],[79,41],[92,20,0.35]],
      [[52,51,0.5],[65,78],[55,93],[34,104,0.11]],[[123,82,0.12],[107,85],[111,107],[97,119,0.22]]]) {
      const {band}=fissure(line,6);
      material+=band(-1.3,1.3,'643317')+band(-1,0.64,'eea923')+band(-0.72,-0.12,'fff0a0');
    }
  }
  return part===1?material:compose({body:material,mask:slots[part]});
}

module.exports=function roofs(add) {
  for(const style of [...Object.keys(clays),...Object.keys(slate),...Object.keys(stone),'thatched']) {
    for(const part of [1,2,3]) {
      const alpha=part===1||Object.hasOwn(slate,style)||style==='thatched'?'opaque':'cutout';
      const draw=ctx=>roof(ctx,style,part);
      add('shingle/'+style+'_shingle_'+part,draw,alpha);
      if(style==='clay')add('shingle_slab/clay_shingle_'+part,draw,alpha);
    }
  }
};

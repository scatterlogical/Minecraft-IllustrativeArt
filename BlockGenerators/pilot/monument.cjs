// Box-model islands in source UV units. Painting is in block units (a 16 unit face is 128px).
'use strict';
const {polygon,rectangle,bevel,move,group,shade,spiral,turn,facets}=require('../core.cjs');
const {compose}=require('../surface.cjs');
const {disk,bolt}=require('../hardware.cjs');
const {prism}=require('./flux.cjs');
const {profile}=require('../spur.cjs');

function atlas(width=128,height=width) {
  let body='';
  function place(x,y,w,h,art) {
    if(!art)return;
    const mask='M'+8*x+' '+8*y+'h'+8*w+'v'+8*h+'h-'+8*w+'Z';
    body+=compose({mask,body:move(x*8,y*8,art)});
  }
  function box(u,v,w,h,d,paint) {
    const areas=[[u+d,v,w,d],[u+d+w,v,w,d],[u,v+d,d,h],[u+d,v+d,w,h],[u+d+w,v+d,d,h],[u+2*d+w,v+d,w,h]];
    for(const [side,[x,y,a,b]] of areas.entries()) {
      if(a&&b)place(x,y,a,b,paint(8*a,8*b,side));
    }
  }
  function finish() {
    const clips=new Set(body.match(/<defs>.*?<\/defs>/g));
    return {w:width*8,h:height*8,body:[...clips].join('')+body.replace(/<defs>.*?<\/defs>/g,'')};
  }
  return {box,place,finish};
}

function slab(w,h,color,depth=22,edge=5) {
  const lip=Math.min(w/5,h/5,edge);
  return rectangle(0,0,w,h,shade(color,-depth))+bevel(0,0,w,h,lip,lip,color,depth)+
    polygon([[lip,h-lip],[w*0.23,h-lip],[w*0.29,h-1.8*lip],[w*0.33,h-lip],
      [w*0.47,h-lip],[w*0.61,h]],shade(color,-depth),0.65);
}

const bar=color=>(w,h)=>slab(w,h,color);
function banded(color,trim,gem) {
  return (w,h,side)=>{
    let body=slab(w,h,color);
    const m=Math.min(w,h);
    if(side<2) {
      const e=m*0.11;
      body+=bevel(e,e,w-2*e,h-2*e,2*e,e*0.46,trim,-23);
      if(gem&&side===0)body+=prism(w/2,h/2,m*0.32,gem,7);
    } else {
      body+=rectangle(0,0,w,h*0.14,trim)+rectangle(0,h*0.78,w,h*0.16,shade(trim,-28));
      for(const x of [0.13,0.87])body+=bolt(w*x,h*0.46,m*0.14,trim);
      if(gem)body+=prism(w*0.5,h*0.48,m*0.36,gem,5);
    }
    return body;
  };
}
function hanging(w,h,base,hem,center) {
  const p=(points,tone)=>polygon(points.map(([a,b])=>[a*w,b*h]),tone);
  return p([[0,0],[1,0],[1,0.7],[0.46,1],[0,0.68]],hem)+
    p([[0.08,0.06],[0.92,0.06],[0.9,0.65],[0.47,0.92],[0.09,0.63]],base)+
    p([[0.11,0.06],[0.35,0.07],[0.19,0.58],[0.09,0.63]],shade(base,-35))+
    p([[0.61,0.06],[0.87,0.06],[0.87,0.4],[0.73,0.28]],shade(base,29))+
    prism(w*0.5,h*0.44,Math.min(w,h)*0.23,center,5);
}

function fire(t) {
  const a=t*Math.PI*2/7;
  const lean=24*Math.cos(a),curl=17*Math.sin(2*a-0.53);
  const tip=54+lean,bend=61+curl;
  const color=t===7?'f07515':'e76514';
  return polygon([[44,128],[18,112],[9,84],[23,90],[20,67],[41,74],[bend-12,47],[tip,0],
    [bend+15,27],[bend+20,57],[103,39],[99,72],[112,64],[114,98],[95,124],[75,128]],'a43b15')+
    polygon([[38,119],[18,96],[34,99],[36,79],[52,82],[bend,41],[tip+5,16],[bend+16,46],[73,71],
      [94,59],[88,86],[105,77],[99,105],[83,127],[54,128]],color)+
    polygon([[37,120],[28,104],[46,107],[50,93],[57,100],[bend+3,55],[76,79],[71,102],
      [89,88],[84,117],[71,128],[53,128]],'ffb622')+
    polygon([[45,122],[52,111],[62,115],[66+curl*0.19,88],[77,105],[68,124],[62,128]],'fff09b');
}

// The two pinions share their atlas. Their centre lines differ by 0.06924 of a tooth after
// accounting for the ratio. Allow 0.04 of a tooth either way and keep the involute flanks.
function anvilWheel(large) {
  const teeth=large?24:12,span=large?80:48;
  const pitch=Math.hypot(7,2.5)*8*teeth/36;
  const gear=profile(teeth);
  const factor=pitch/gear.pitch;
  const allowance=gear.half-(0.25-0.02)*2*Math.PI/teeth;
  const tooth=gear.tooth.map(([x,y])=>{
    const distance=Math.hypot(x-64,64-y);
    const angle=Math.atan2(x-64,64-y);
    const narrow=Math.sign(angle)*Math.max(0,Math.abs(angle)-allowance);
    return [64+distance*Math.sin(narrow),64-distance*Math.cos(narrow)];
  });
  const color=large?'697987':'a2b8c2';
  const lip=tooth.map(([x,y])=>[64+(x-64)*0.60,y+0.23*(64-y-gear.root)]);
  const tip=facets(tooth,lip,color,33);
  // Half-pitch indexing of the large gear keeps tooth axes away from the four fixed UV boundaries.
  let wheel='';
  for(let i=0;i<teeth;i++)wheel+=turn((360*i+(large?180:0))/teeth,tip);
  wheel+=disk(64,64,gear.root+0.4,color,teeth*3,33,3)+disk(64,64,gear.root-6,'454f57',teeth*2,-29);
  return move(span/2,span/2,group('scale('+factor+')',move(-64,-64,wheel)));
}
function rosette(w,h,color) {
  const r=Math.min(w,h)/2;
  return slab(w,h,color)+disk(w/2,h/2,r*0.86,color,6,-29)+
    spiral(w/2,h/2,r*0.64,r*0.64,1.94,6,shade(color,28));
}

module.exports={atlas,slab,bar,banded,hanging,fire,anvilWheel,rosette};

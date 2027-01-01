'use strict';
// Rectangles are model face samples. Work inside each sample so a slat cannot inherit a leg's grain direction.
const {polygon,bevel,group,move,shade,rectangle}=require('../core.cjs');
const {compose}=require('../surface.cjs');
const {strap,bolt}=require('../hardware.cjs');

function scale(body,w,h) {
  return group('scale('+w/128+' '+h/128+')',body);
}

function pack(regions,paint,backing) {
  let body=backing||'';
  for(const [u,v,r,b]of regions) {
    const x=u*8,y=v*8,w=(r-u)*8,h=(b-v)*8;
    if(!w||!h)continue;
    const art=paint(w,h,x,y);
    if(!art)throw Error('Unpainted model region '+[u,v,r,b]);
    body+=move(x,y,art);
  }
  return body;
}

function spar(w,h,color,flip=false) {
  const width=flip?h:w,height=flip?w:h;
  const d=Math.min(height*0.125,1.6);
  const wood=rectangle(0,0,width,height,color)+rectangle(0,0,width,d,shade(color,16))+
    polygon([[0,height],[0,height-d],[width*0.23,height-d],[width*0.46,height-d*2.8],
      [width*0.55,height-d],[width,height-d],[width,height]],shade(color,-24))+
    polygon([[width*0.19,height*0.33],[width*0.47,height*0.22],[width*0.83,height*0.31],
      [width*0.42,height*0.42]],shade(color,-11));
  return flip?move(w,0,group('rotate(90)',wood)):wood;
}

function joinery(regions,color,style) {
  return pack(regions,(w,h,x,y)=>{
    const face=shade(color,Math.floor(x+y)%11-5);
    if(style==='iron'||style==='ice') {
      const edge=Math.min(w/5,h/5,2);
      return bevel(0,0,w,h,0,edge,face,25)+polygon([[0,h*0.68],[w*0.65,0],[w,0],[0,h]],'ffffff',0.1);
    }
    return spar(w,h,face,h>w*1.2);
  },rectangle(0,0,128,128,shade(color,-11)));
}

function cushion(regions,color,sheet) {
  const light=shade(color,26);
  return pack(regions,(w,h)=>{
    const edge=Math.min(w/7,h/7,3);
    let body=bevel(0,0,w,h,0,edge,color,18);
    if(Math.min(w,h)<5)return body;
    body+=polygon([[w*0.15,h],[w*0.45,h*0.6],[w*0.34,h]],shade(color,-19));
    if(sheet) {
      body+=rectangle(0,h*0.15,w,edge,light)+rectangle(0,h*0.27,w,edge*0.43,light);
    } else if(w>13&&h>12) {
      const u=w/2,v=h/2;
      body+=polygon([[u-5,v-2],[u-1,v-1],[u+4,v-4],[u+1,v+1],[u-3,v+4]],shade(color,-25))+
        polygon([[u-2,v],[u,v-2],[u+2,v],[u,v+2]],light);
    }
    return body;
  },rectangle(0,0,128,128,color));
}

function counter(regions,color,style) {
  const drawer=style===1;
  const face=(w,h)=>{
    let body=spar(w,h,color,true);
    if(drawer) {
      for(const y of [1,h/2+0.5])body+=bevel(1,y,w-2,h/2-1.5,1,1,color,22)+strap(w*0.35,y+h*0.2,w*0.3,2,'908378',24);
    } else {
      for(const x of [1,w/2+0.5])body+=bevel(x,1,w/2-1.5,h-2,1,1,color,21);
      for(const x of [w/2-3,w/2+3])body+=bolt(x,h*0.47,1.3,style===2?'887972':'caab66');
    }
    return body;
  };
  return pack(regions,(w,h,x,y)=>x===32&&y===104?face(w,h):spar(w,h,color,h<w),rectangle(0,0,128,128,color));
}

function binding(regions,color) {
  return pack(regions,(w,h,x,y)=>{
    if(w>=32&&h<=16)return rectangle(0,0,w,h,'e6d3a8')+rectangle(0,h*0.65,w,1,'b0926b');
    if(w<14||h<12)return rectangle(0,0,w,h,shade(color,12));
    let body=bevel(0,0,w,h,0,1.4,color,22);
    if(w>20)body+=bevel(4,4,w-8,h-8,3,1,'c5a267')+bevel(5,5,w-10,h-10,3,1,color,-13);
    if(x===0||y>85)body+=rectangle(0,4,w,2,'d7b572')+rectangle(0,h-6,w,2,'d7b572');
    return body;
  },rectangle(0,0,128,128,color));
}

function glazed(ctx,regions,color,kind) {
  const accent=shade(color,56);
  const enamel=ctx.use('ceramic')({color,glaze:accent,pattern:kind==='bowl'?'petal':'curl',depth:14});
  return pack(regions,(w,h,x,y)=>{
    const edge=Math.min(w/5,h/5,2);
    if(kind==='jar') {
      const lid=w<=20||y>=76;
      return bevel(0,0,w,h,0,edge,lid?'a06041':'9e274d',24)+
        polygon([[w*0.16,2],[w*0.4,1],[w*0.21,h*0.75]],'fff7dc',0.46);
    }
    if(Math.abs(w-h)<1&&w>20)return scale(enamel,w,h);
    let body=bevel(0,0,w,h,0,edge,color,29);
    if(h>8)body+=rectangle(0,h*0.21,w,2,accent)+rectangle(0,h*0.35,w,1,shade(color,-23));
    return body;
  },rectangle(0,0,128,128,color));
}
module.exports={pack,scale,spar,joinery,cushion,binding,counter,glazed};

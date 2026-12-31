'use strict';
function random(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
}
function shade(color, amount) {
  return color.replace(/[0-9a-f]{2}/gi, pair =>
    Math.min(255, Math.max(0, Math.round(parseInt(pair, 16) + amount))).toString(16).padStart(2, '0'));
}
const number = value => +value.toFixed(3);
const polygon = (points, color, alpha = 1) =>
  '<polygon points="' + points.map(point => point.map(number).join(',')).join(' ') +
  '" fill="#' + color + '" opacity="' + alpha + '"/>';
const rectangle = (x,y,w,h,color,alpha) => polygon([[x,y],[x+w,y],[x+w,y+h],[x,y+h]], color, alpha);
const group = (transform, body) => '<g transform="' + transform + '">' + body + '</g>';
const move = (x,y,body) => group('translate(' + number(x) + ' ' + number(y) + ')',body);
const turn = (angle,body) => group('rotate(' + number(angle) + ' 64 64)',body);
const offsets = [-128,0,128];
// Preserve drawing order across the torus by wrapping each object before painting the next.
function wrap(x,y,body,radius=128) {
  let result = '';
  for (const dx of offsets) for (const dy of offsets) {
    if (Math.abs(x+dx-64)<64+radius && Math.abs(y+dy-64)<64+radius) result+=move(x+dx,y+dy,body);
  }
  return result;
}
function octagon(x,y,w,h,r) {
  r=Math.min(r,w/2,h/2);
  return [[x+r,y],[x+w-r,y],[x+w,y+r],[x+w,y+h-r],[x+w-r,y+h],[x+r,y+h],[x,y+h-r],[x,y+r]];
}
function facets(outline,inside,base,depth,face=base) {
  let body=polygon(outline,base);
  outline.forEach(([x,y],index)=>{
    const next=(index+1)%outline.length;
    const [u,v]=outline[next];
    const light=(u-x-0.65*(v-y))/(Math.hypot(u-x,v-y)||1);
    body+=polygon([[x,y],[u,v],inside[next],inside[index]],shade(base,depth*light));
  });
  return body+polygon(inside,face);
}
function bevel(x,y,w,h,r,edge,color,depth=30) {
  return facets(octagon(x,y,w,h,r),octagon(x+edge,y+edge,w-2*edge,h-2*edge,
    Math.max(0,r-edge*0.5)),color,depth);
}
function svg(body,size=128) {
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+
    '" viewBox="0 0 128 128">'+body+'</svg>';
}
module.exports={random,shade,polygon,rectangle,group,move,turn,wrap,octagon,facets,bevel,svg,offsets};

// Vary the outer and inner paths together to keep the spiral an unbroken ribbon.
function spiral(x,y,width,height,turns,steps,color,phase=0) {
  const outer=[],inner=[];
  for(let i=0;i<=steps*turns;i++) {
    const t=i/(steps*turns);
    const angle=phase+i*2*Math.PI/steps+0.09*Math.sin(i*1.7);
    const radius=(0.04+t*0.96)*(1+0.055*Math.sin(i*0.81));
    for(const [path,r] of [[outer,radius],[inner,Math.max(0,radius-(0.23+t*0.23)/turns)]]) {
      path.push([x+Math.cos(angle)*width*r,y+Math.sin(angle)*height*r]);
    }
  }
  return polygon(outer.concat(inner.reverse()),color);
}
module.exports.spiral=spiral;

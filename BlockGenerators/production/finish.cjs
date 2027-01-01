'use strict';
const {shade,polygon,rectangle,group,random}=require('../core.cjs');

// Build material bands on a face, within the UV island. Never expand the input silhouette.
function grain(kind,color,seed,depth) {
  const roll=random(seed);
  const light=shade(color,depth),shadow=shade(color,-depth);
  if(kind==='join') {
    let body='';
    for(let i=0;i<3;i++) {
      const y=17+40*i+roll()*11;
      const x=15+roll()*60;
      body+=polygon([[0,y],[x,y-2],[x+19,y-7],[x+8,y+1],[128,y],[128,y+1],[x-3,y+3],[0,y+1]],shadow);
      body+=polygon([[0,y+1],[x-5,y+4],[x-28,y+5]],light);
    }
    return body;
  }
  if(kind==='garden')return polygon([[0,93],[58,42],[46,76],[118,9],[73,78],[0,104]],light,0.64)+
    polygon([[0,112],[56,83],[37,108],[114,66],[54,111],[0,116]],shadow,0.57);
  if(kind==='stone'||kind==='masonry')return polygon([[0,81],[23,89],[56,68],[37,91],[25,96]],shadow)+
    polygon([[57,58],[83,28],[118,44],[89,38],[76,44]],light);
  if(kind==='cloth')return polygon([[0,62],[28,73],[63,45],[94,52],[128,27],[96,61],[64,56],[29,82]],shadow);
  const w=kind==='pane'?37:17+roll()*15;
  return polygon([[0,106],[106,0],[128,0],[128,w-22],[w,128],[0,128]],light,0.68)+
    polygon([[w+9,128],[128,w+9],[128,w+16],[w+16,128]],light,0.47)+
    polygon([[0,0],[46,0],[0,46]],shadow,0.45);
}

// Merge adjacent rectangular runs before lighting their boundary. Internal edges would form a pixel grid.
function relief(boxes,w,h,color,kind,seed) {
  const scale=128/Math.max(w,h);
  const light=shade(color,kind==='shine'?45:27),dark=shade(color,-30);
  const depth=Math.min(0.46,3.5/scale);
  const paths=['',''];
  const cells=new Set();
  for(let i=0;i<boxes.length;i+=4) {
    const [x,y,a,b]=boxes.slice(i,i+4);
    if(a*b>65536) continue;
    for(let j=y;j<y+b;j++)for(let k=x;k<x+a;k++) cells.add(j*(w+2)+k);
  }
  let body='';
  for(let i=0;i<boxes.length;i+=4) {
    const [x,y,a,b]=boxes.slice(i,i+4);
    if(a>=4&&b>=4) {
      const matrix='translate('+x+' '+y+') scale('+a/128+' '+b/128+')';
      body+=group(matrix,grain(kind,color,seed+x*5+y,18));
    }
    if(kind==='pane'||kind==='garden'||a*b>65536)continue;
    const d=Math.min(depth,a/3,b/3);
    const edge=(x,y,u,v,dx,dy,side)=>{
      const pts=[[x,y],[u,v],[u+dx,v+dy],[x+dx,y+dy]];
      paths[side]+='M'+pts.map(p=>p.map(q=>+q.toFixed(3)).join(' ')).join('L')+'Z';
    };
    const has=(x,y)=>cells.has(y*(w+2)+x);
    for(let k=x;k<x+a;k++){
      if(!has(k,y-1))edge(k,y,k+1,y,0,d,0);
      if(!has(k,y+b))edge(k,y+b,k+1,y+b,0,-d,1);
    }
    for(let j=y;j<y+b;j++){
      if(!has(x-1,j))edge(x,j,x,j+1,d,0,0);
      if(!has(x+a,j))edge(x+a,j,x+a,j+1,-d,0,1);
    }
  }
  return body+paths.map((d,i)=>d?'<path fill="#'+(i?dark:light)+'" d="'+d+'"/>':'').join('');
}

function pose(groups,id,w,h,pigment,kind,seed) {
  let silhouette='',body='';
  for(const [code,alpha,boxes] of groups) {
    const color=pigment(code).slice(1);
    let d='';
    for(let i=0;i<boxes.length;i+=4) {
      const [x,y,a,b]=boxes.slice(i,i+4);
      d+='M'+x+' '+y+'h'+a+'v'+b+'h-'+a+'Z';
    }
    silhouette+=d;
    body+='<g opacity="'+alpha/100+'"><path shape-rendering="crispEdges" fill="#'+color+'" d="'+d+'"/>'+
      relief(boxes,w,h,color,kind,seed)+'</g>';
  }
  return '<clipPath id="mask'+id+'"><path d="'+silhouette+'"/></clipPath><g id="pose'+id+'">'+body+'</g>';
}

// Authored motifs and unusual UV maps keep their contours. Facet stops follow each part's own bounds.
function lacquer(body,kind,depth=12) {
  const pigments=new Map();
  const angle={join:0.17,stone:0.55,garden:0.65,cloth:0.32,pane:1}[kind]??0.85;
  const output=body.replace(/fill="#([a-fA-F0-9]{6})"/g,(all,color)=>{
    if(['000000','ffffff'].includes(color.toLowerCase()))return all;
    const id='glaze'+color;
    if(!pigments.has(color)){
      const stops=[[0,1],[0.24,1],[0.24,0],[0.64,0],[0.64,-0.6],[0.88,-0.6],[0.88,-1]];
      const bands=stops.map(([at,k])=>'<stop offset="'+at+'" stop-color="#'+shade(color,depth*k)+'"/>').join('');
      pigments.set(color,'<linearGradient id="'+id+'" x2="'+angle+'" y2="1">'+bands+'</linearGradient>');
    }
    return 'fill="url(#'+id+')"';
  });
  return pigments.size?'<defs>'+[...pigments.values()].join('')+'</defs>'+output:body;
}
function contour(boxes,w,h,color) {
  if(boxes.length>600||w*h>16000)return '';
  const body=relief(boxes,w,h,color,'alloy',29);
  return '<g opacity="0.32">'+body+'</g>';
}
module.exports={pose,lacquer,contour};

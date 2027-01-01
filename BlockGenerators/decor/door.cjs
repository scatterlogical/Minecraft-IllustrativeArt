'use strict';
const {bevel,polygon,shade,rectangle,group,move,turn}=require('../core.cjs');
const {strap,disk,bolt}=require('../hardware.cjs');
const {compose}=require('../surface.cjs');
const timber=require('../timber.cjs');
const {fit}=require('./components.cjs');
const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const iron='55505a',bronze='a77a40';
const doorColors={oak:'795837',spruce:'543722',birch:'c7a372',jungle:'986343',dark_oak:'44261e',
  acacia:'a64d31',cherry:'ca8984',mangrove:'803433',warped:'196965',crimson:'77324b',bamboo:'c8a44e'};
function opening(style,region,color) {
  // The rectangle is the outer limit for the cut. The density is a coarsely rounded aperture fraction.
  // No source texels or source colours are used in the tracery.
  const [left,top,right,bottom,open]=region;
  const x=left*8,y=top*8,w=8*(right-left),h=8*(bottom-top);
  const trim=style.startsWith('golden')?bronze:style.startsWith('iron')?iron:color;
  const material=shade(trim,-12);
  const strip=(u,v,a,b)=>bevel(u,v,a,b,1,Math.min(a/3,b/3,2),material,23);
  const bars=(n,p,horizontal=false)=>{
    const width=Math.min(.7,p)*((horizontal?h:w)/n);
    return repeat(n,j=>{
      const t=(j+.5)/n;
      return horizontal?strip(0,t*h-width/2,w,width):strip(t*w-width/2,0,width,h);
    });
  };
  const join=1-Math.sqrt(Math.max(.06,open/10));
  const mesh=(nx,ny=nx)=>bars(nx,join)+bars(ny,join,true);
  const edge='M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
  const frame=bevel(x-3,y-3,w+6,h+6,1,2,trim,-30);
  let detail='';
  if(open>=9&&/glass|window/.test(style)) {
    detail=polygon([[3,h*.51],[w*.3,5],[w*.4,5],[3,h*.73]],'d5eff3')+
      polygon([[w*.7,h-3],[w-2,h*.75],[w-2,h*.85]],'e7f5fc');
  } else if(open>=9) {
    detail='';
  } else if(style==='slotted')detail=bars(2,1-open/10,true);
  else if(style==='airy')detail=bars(2,.32);
  else if(style==='cobweb'||style==='woven'||style==='distorted') {
    const thickness=style==='woven'?11:5;
    detail=fit(0,0,w,h,repeat(style==='cobweb'?8:4,i=>turn(i*(style==='cobweb'?45:90)+45,
      bevel(64-thickness,-42,2*thickness,108,1,2,style==='cobweb'?'cdc7c0':material))));
    if(style==='woven')detail+=mesh(2);
    if(style==='cobweb')detail+=mesh(1);
  } else if(/screen|mesh|checkered|classic|woven|iron_barred|golden_barred/.test(style)) {
    detail=mesh(style==='screen'||style==='meshed'?4:2,style==='checkered'?2:3);
  } else if(/suspicious|fancy|windowed|leafy|overgrown|vined/.test(style)) {
    detail=style==='tile_windowed'?bars(4,1-open/10,true):mesh(1,1);
  } else if(open<=1)detail=mesh(2);
  else detail=bars(w<30?1:style==='gated'?2:3,1-open/10);
  return {edge,frame,detail:move(x,y,detail)};
}
function hinges(color,h,trap) {
  const hinge=x=>move(x,0,bevel(0,0,14,18,2,2,color,26)+bolt(7,9,3.7,shade(color,20)));
  return trap?hinge(17)+hinge(97):move(-1,16,hinge(0))+move(-1,h-34,hinge(0));
}
function bookcase(color) {
  const colors=['97643e','6a7b45','944336','343c60','e7c971','466d71'];
  return rectangle(0,0,128,128,'281c1e')+repeat(2,j=>move(0,62*j,repeat(8,i=>{
    const h=28+(i*13+j*5)%18;
    return move(9+i*14,55-h,bevel(0,0,12,h,2,2,colors[(i+3*j)%6],22)+
      rectangle(.5,5,11,2,'edc778')+rectangle(.5,h-6,11,2,'edc778'));
  })+strap(0,55,128,11,color,25)));
}
function styleFace(style,color,h) {
  const barColor=shade(color,8);
  const grain=(boards,angle=90)=>fit(0,0,128,h,timber({color,boards,angle,depth:17,grain:1,seed:13}));
  const panel=(x,y,w,v)=>bevel(x,y,w,v,3,5,color,-19)+bevel(x+5,y+5,w-10,v-10,3,4,barColor,20);
  const brace=(angle,c)=>group('rotate('+angle+' 64 '+h/2+')',bevel(56,0,16,h,2,3,c,22));
  switch(style) {
    case 'secret': return bookcase(color)+move(0,128,bookcase(color));
    case 'solid': return grain(4,0);
    case 'sliding': return grain(5)+repeat(2,i=>move(14+i*51,14,
      rectangle(0,0,48,h-28,'e5cda9')+repeat(4,j=>strap(0,39+j*49,48,8,color,23))));
    case 'paper': case 'screened':
      return rectangle(0,0,128,h,'e9d6b6')+repeat(3,j=>bevel(29+31*j,0,7,h,1,2,color,24))+
        repeat(h/32-1,j=>strap(0,30+32*j,128,7,color,24));
    case 'dual_paneled': return grain(4)+repeat(4,j=>panel(15+j%2*49,15+114*Math.floor(j/2),49,112));
    case 'paneled': return grain(4)+panel(15,15,98,102)+panel(15,130,98,111);
    case 'fortified': return grain(4)+brace(-20,iron)+brace(20,iron)+
      strap(0,117,128,22,iron,24)+bolt(64,128,7,iron);
    case 'reinforced': return grain(6)+repeat(3,i=>bevel(22+i*38,0,10,h,2,3,iron,24));
    case 'heavy': return grain(5)+
      repeat(3,j=>strap(0,19+(h/2-28)*j,128,18,iron,25)+
        bolt(22,28+(h/2-28)*j,5,iron)+bolt(107,28+(h/2-28)*j,5,iron));
    case 'boarded': return grain(6)+brace(-22,barColor)+repeat(2,i=>strap(0,44+146*i,128,20,color,25));
    case 'twisted': case 'shack': return grain(h/32,0)+brace(h===128?43:22,color);
    case 'supported': return grain(4)+brace(22,color)+brace(-22,color)+bolt(64,128,6,iron);
    case 'pressed': return grain(2)+repeat(4,i=>panel(15,15+i*56,98,54));
    case 'tiled': return grain(4)+repeat(8,j=>panel(15+j%2*49,15+56*Math.floor(j/2),48,56));
    case 'cut': return grain(6)+brace(21,barColor);
    case 'modern': return grain(8,0)+bevel(21,0,10,256,2,2,iron);
    case 'beach': return grain(8,0)+bevel(19,0,8,h,2,2,barColor)+bevel(101,0,8,h,2,2,barColor);
    case 'screen': return grain(5)+strap(0,117,128,19,color,23)+panel(15,139,98,103);
    case 'glass': return grain(6)+bevel(58,0,12,h,2,2,barColor);
    case 'windowed': case 'classic_windowed':
      return grain(4)+panel(15,15,98,98)+(h>128?panel(15,142,98,98):'');
    case 'tile_windowed': return grain(4)+bevel(61,0,14,h,1,3,barColor);
    case 'gated': return grain(5)+repeat(2,i=>strap(0,48+i*146,128,11,iron,24));
    case 'warped': case 'mangrove': case 'barred': case 'slotted': case 'iron_barred':
    case 'pointless': case 'checkered': case 'meshed': case 'golden_barred': case 'airy':
    case 'fancy': case 'suspicious': case 'cobweb': case 'classic': case 'woven': case 'distorted':
    case 'leafy': case 'vined': case 'overgrown': case 'warted':
      return grain(4);
    default: throw Error('Unknown door style '+style);
  }
}
module.exports=function door(species,style,trap,bottom,region) {
  const h=trap?128:256;
  const color=doorColors[species];
  if(!color)throw Error('Unknown timber '+species);
  const metal=/heavy|fortified|reinforced/.test(style);
  const band=metal?iron:color;
  const y=bottom?128:0;
  let art=rectangle(0,0,128,h,shade(color,-31))+styleFace(style,color,h);
  if(style==='secret')return move(0,-y,art);
  art+=strap(0,0,128,15,band,25)+strap(0,h-15,128,15,band,25);
  for(const x of [0,113])art+=bevel(x,0,15,h,1,3,band,24);
  art=move(0,-y,art);
  if(region?.length) {
    const {edge,frame,detail}=opening(style,region,color);
    art=compose({body:art+frame,mask:edge,reverse:true})+detail;
  }
  if(['leafy','vined','overgrown','warted'].includes(style)) {
    if(style==='vined')art+=polygon([[95,0],[102,0],[94,35],[100,53],[81,85],[94,53],[89,35]],'37522a');
    art+=repeat(style==='overgrown'?15:9,i=>{
      const x=12+i*7,y=72-34*Math.sin(i*.4)-i*3;
      if(style==='vined')return disk(92+6*Math.sin(i),6+8*i,6-i%3,i%2?'4b713a':'749246',5,28,2,.4*i);
      return disk(x,y,8-i%3,style==='warted'?'a32629':i%2?'4b713a':'749246',5,28,2,.4*i);
    });
  }
  art+=move(0,-y,hinges(metal?'84818a':'584537',h,trap));
  if(bottom||trap)art+=move(105,trap?109:18,disk(0,1,9,'302529',6)+bolt(-1,0,6,bronze));
  // Three spruce halves have only slight non-zero alpha variation. They never expose a hole in cutout mode.
  if(region&&!region.length)art='<g opacity="0.993">'+art+'</g>';
  return art;
};

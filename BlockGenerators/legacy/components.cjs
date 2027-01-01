'use strict';

// Keep the original model coordinates, separating the projection from the drawing primitives.
const {bevel,group,move,rectangle,shade,turn,facets}=require('../core.cjs');
const {bolt,disk}=require('../hardware.cjs');
const panel=require('../panel.cjs');
const timber=require('../timber.cjs');
const mineral=require('../ore.cjs');
const rock=require('../rock.cjs');
const material=require('../materials.cjs');
const spur=require('../spur.cjs');
const masonry=require('../masonry.cjs');

const fit=(x,y,w,h,body)=>move(x,y,group('scale('+w/128+' '+h/128+')',body));
const center=(x,y,r,body)=>fit(x-r,y-r,2*r,2*r,body);
const paletteCache=new WeakMap();
function ramp(colors) {
  if(!Array.isArray(colors)||colors.length!==6) return colors;
  if(paletteCache.has(colors)) return paletteCache.get(colors);
  const result=colors.map((color,i)=>{
    if(!/^[0-9a-f]{6}$/i.test(color)) return color;
    const tone=shade(colors[3],[-78,-46,-25,0,32,65][i]);
    const contrast=i===0||i===5?0.20:0.44;
    return color.replace(/../g,(c,index)=>{
      const value=parseInt(c,16)+(parseInt(tone.slice(index,index+2),16)-parseInt(c,16))*contrast;
      return Math.round(value).toString(16).padStart(2,'0');
    });
  });
  paletteCache.set(colors,result);
  return result;
}
function plate(m,x=0,y=0,w=128,h=128,b=5,reverse=false) {
  const lip=Math.min(Math.abs(w)*0.22,Math.abs(h)*0.22,b);
  const color=reverse?ramp(m)[2]:m[3];
  if(w<2||h<2) return rectangle(x,y,w,h,color);
  const corner=w===128&&h===128?0:lip;
  return bevel(x,y,w,h,corner,lip,color,reverse?-29:32);
}
const sheet=m=>panel({color:m[3],rim:13,corner:6,studs:0,shine:0.095,depth:28});
const boards=(m,count=4)=>timber({color:m[3],boards:count,grain:2,groove:3,depth:23});
// Inkscape can let nested SVG viewport content spill into adjacent model regions.
const clip=body=>'<g clip-path="url(#legacySquare)">'+body+'</g>';
function board(m,x,y,w,h,i=0) {
  // Single planks may be diagonal and scaled. Clip their grain to the board before transforming.
  const art=timber({color:m[3],seed:35+i%5,boards:1,grain:2,groove:10,depth:23});
  const clipped=clip(art);
  return fit(x,y,w,h,clipped);
}
function bricks(m,columns=2,rows=4,stagger=0.5) {
  return masonry({color:m[3],mortar:shade(m[3],-42),rows,columns,stagger,
    depth:22,corner:3,edge:3.2,joint:2,variation:14,seed:37});
}
function ore(name,color,hostName) {
  const deep=name.startsWith('deepslate_');
  const base=material(deep?'deepslate':'stone');
  const special={end:'d9cf97',nether:'79363a',blackstone:'383345'};
  const host=hostName?rock({color:special[hostName],depth:23}):rock(base.options);
  return mineral({color,host,glint:shade(color,81),aspect:1.1,count:8,seed:91});
}
const raw=m=>rock({color:m[3],depth:35,aggregate:true,count:17,gap:0.042,variation:21,openPlanes:false});
function gear(m,teeth=10,tilt=0) {
  const {tooth,root}=spur.profile(teeth);
  const inner=tooth.map(([x,y])=>[64+(x-64)*0.52,y+(64-y-root)*0.25]);
  const part=facets(tooth,inner,m[3],40);
  let body='';
  for(let i=0;i<teeth;i++) body+=turn(360*i/teeth,part);
  body+=disk(64,64,root+1.4,m[3],teeth*2,34,5)+disk(64,64,root-7,m[2],teeth,-24,4);
  for(let i=0;i<5;i++) body+=turn(i*72,bevel(59,64-root+6,10,root-8,1,2,m[3]));
  body+=disk(64,64,19,m[3],10,31,4)+disk(64,64,10,m[0],6,-31);
  return turn(tilt,body);
}
function meshed(m,x,y,distance,phase,second=m,third=false) {
  const {wheels,scale}=spur.mesh(8,phase,distance);
  const driver=center(x+wheels[0].x-64,y,64*scale,gear(m,8,wheels[0].tilt));
  const follower=gear(second,8,wheels[1].tilt);
  // A quarter turn is two full tooth pitches on the driver.
  const lower=third?center(x+wheels[0].x-64,y+distance,64*scale,turn(90,follower)):'';
  return driver+center(x+wheels[1].x-64,y,64*scale,follower)+lower;
}
function fittings(kit) {
  const pin=(x,y,size=1)=>bolt(x,y,size*6,kit.brass[3]);
  const paint=(colors,paths)=>kit.paint(ramp(colors),paths);
  const circle=(m=kit.brass,x=64,y=64,r=40)=>disk(x,y,r,m[3],10,38);
  const standard={
    plate,board,boards,pin,
    panel:(m=kit.steel)=>sheet(m),
    gear:(m,x,y,s=1)=>center(x,y,s*44,gear(m,8)),
    cog:(m=kit.brass,n=9,r=60)=>center(64,64,r,gear(m,n)),
    disc:circle,
    bolts:(m=kit.brass,d=15,r=6)=>[0,90,180,270].map(a=>turn(a,bolt(d,d,r,m[3]))).join(''),
    nut:(m,x=64,y=64,d=22)=>bolt(x,y,d*0.43,m[3],6)
  };
  return {...kit,paint,pin,production:{standard,clip,bricks,raw,sheet,gear,meshed,ore,timber,boards,fit,plate}};
}
module.exports={fittings,fit,ore,raw,sheet,bricks,plate,board,gear,meshed};

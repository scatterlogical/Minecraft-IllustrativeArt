'use strict';
const heights={acorn:2,bastion:3,cathedral:3,curved:3,double_curved:3,expanded_mesh:3,fortress:3,
  gothic:3,guardian:2,mesh:2,ornate:2,panelled:2,twilight:3,vintage:3};
function grille(k,type,part) {
  const {r,repeat,move,bolt}=k;
  const {rod,rail,point,forged,mesh,curl,c,light}=k.use('wrought')(k);
  const top=part==='top',bottom=part==='bottom';
  const bars=(xs,y=0,w=0.93)=>xs.map(x=>rod(x-w/2,y,w,16-y)).join('');
  const four=[2,6,10,14],three=[2,8,14];
  if(type==='mesh'||type==='expanded_mesh')return mesh(type==='mesh'?4:8,type==='mesh'?0.59:0.78)+
    (top?rail(0.31):bottom?rail(14.72):'');
  if(type==='panelled') {
    const panel=r(0,0,16,16,'30303b')+repeat(4,i=>rod(i*4+0.14,0,3.72,16));
    if(bottom)return panel+rail(14.7);
    const contour='M0 4.5L3.2 2.5 8 1.41 12.8 2.5 16 4.5V16H0Z';
    return k.crop(panel,contour)+forged('M0 4.5L3.2 2.5 8 1.41 12.8 2.5 16 4.5',1.03);
  }
  if(type==='ornate') {
    const trim=curl(0.46,7.32)+curl(15.54,7.32,-1);
    return rod(7.52,0,0.96,16)+rod(0,0,0.85,16)+rod(15.15,0,0.85,16)+rail(7.48)+
      trim+k.spin(180,8,8,trim)+bolt(8,8,0.82,c)+rail(top?0:15.1,16,0.9);
  }
  if(type==='curved'||type==='double_curved') {
    const arch=type==='curved'?'M0 5L3 2.51 8 1 13 2.51 16 5':'M0 5L2 2 5 1.14 8 4 11 1.14 14 2 16 5';
    const posts=bars(type==='curved'?four:[1,4.8,8,11.2,15]);
    return (top?k.crop(posts,arch+'V16H0Z')+forged(arch,1.16):posts)+rail(top?9:bottom?12:7.5);
  }
  if(type==='twilight')return bars(three)+rail(top?2:9.5,6,0.89,2)+rail(top?9.5:2,6,0.89,8)+
    (part==='middle'?rail(13.9,6,0.89,8):'');
  const xs=['guardian','fortress','acorn'].includes(type)?three:four;
  const heights=xs.map((x,i)=>type==='acorn'||type==='vintage'||type==='gothic'?i%2*1.17:0.11);
  let body=top?xs.map((x,i)=>bars([x],heights[i]+3.52)+point(x,heights[i],type)).join(''):bars(xs);
  body+=rail(top?5.12:bottom?12.79:8.22);
  if(type==='cathedral'||type==='gothic') {
    const start=top?5.9:0;
    body+=repeat(3,i=>move(2+i*4,start,forged('M0 6L0.45 2.62 2 0 3.55 2.62 4 6',0.62)));
    if(type==='gothic')body+=rail(13.81)+repeat(4,i=>bolt(2+4*i,14.27,0.63,light));
  }
  if(type==='bastion')body+=rail(top?8.32:bottom?2.14:6.22)+
    repeat(4,i=>bolt(2+4*i,top?5.6:bottom?13.27:8.7,0.55,c));
  if(type==='vintage')body+=rail(top?10.48:2.17)+repeat(3,i=>move(4+i*4,top?8.29:5.52,
    forged('M0 -2.5L1.77 0 0 2.5 -1.77 0Z',0.61)));
  if(type==='acorn')body+=rail(top?13.8:4.1);
  if(type==='guardian')body+=repeat(3,i=>bolt(three[i],top?5.6:13.29,0.86,light));
  if(type==='fortress')body+=rail(top?7.2:bottom?2.5:6.16,16,1.41);
  return body;
}
function other(k,key) {
  const {repeat,move}=k;
  const iron=key.startsWith('iron')||key==='wire_fence';
  const {rod,rail,mesh,forged,point}=k.use('wrought')(k,iron?'595961':'393945');
  if(key==='railings_texture')return k.fill('373743')+repeat(8,i=>rod(2*i,0,2,16))+rail(0)+rail(15);
  if(key==='wire_fence')return repeat(12,i=>k.spin(i*30,8,8,
    forged('M6.32 1.71L8 1.23 9.74 1.71',0.73)+rod(7.7,0.32,0.6,2.54)));
  if(key==='iron_mesh'||key==='metal_mesh')return mesh(key==='iron_mesh'?4:8);
  if(key==='iron_bar_gate')return repeat(2,i=>move(7*i,0,rod(1,2,1,14)+rod(5,2,1,14)+rail(2,7)+rail(12,7)));
  if(key.startsWith('iron_bar'))return repeat(4,i=>rod(1.5+4*i,key==='iron_bar'?2:0,1,16))+
    rail(key==='iron_bar'?2:14.95);
  if(key.includes('majestic')) {
    const top=key.endsWith('top');
    return repeat(3,i=>{
      const y=3.2+2.75*i;
      return rod(2.1+i*5,top?y:0,0.96,16)+(top?point(2.58+i*5,y-3):'');
    })+forged('M0 3.84H4.8V6.59H10.05V9.34H16',1.05)+
      (top?'':rail(14.55));
  }
  if(key==='mesh_metal_fence_gate')return mesh(4,0.59)+rail(0,16,1.37);
  if(key==='bastion_gate_bottom')return grille(k,'bastion','bottom')+rail(4.53);
  const gate=key.startsWith('panelled');
  const line='M0 1.58L6.2 2.13 11 4.75 16 5.13';
  const body=gate?k.fill('33333c')+repeat(4,i=>rod(4*i,0,3.6,16)):repeat(4,i=>rod(1+4*i,0,1,16));
  return k.crop(body,line+'V16H0Z')+forged(line,1.13)+rail(12.4);
}
const leaves={acacia:['broad','73982f'],oak:['oak','60902c'],dark_oak:['oak','537723'],
  jungle:['broad','6a9a29'],mangrove:['spear','5c8425'],birch:['broad','7c9647'],spruce:['star','395e42']};
function recipe(key,draw,alpha='cutout') {
  return {key:'block/'+key,alpha,composition:true,draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k));
  }};
}
const extras=['bastion_gate_bottom','curved_metal_fence_gate','iron_bar','iron_bar_bottom','iron_bar_gate',
  'iron_mesh','majestic_metal_fence_gate_bottom','majestic_metal_fence_gate_top','mesh_metal_fence_gate',
  'metal_mesh','panelled_metal_fence_gate','railings_texture','wire_fence'];
module.exports=[
  ...Object.entries(heights).flatMap(([type,count])=>
    (count===3?['top','middle','bottom']:['top','bottom']).map(part=>recipe(type+'_fence_'+part,
      k=>grille(k,type,part),type==='panelled'&&part==='bottom'?'opaque':'cutout'))),
  ...extras.map(key=>recipe(key,k=>other(k,key),key==='railings_texture'?'opaque':'cutout')),
  ...Object.entries(leaves).map(([tree,[form,color]],i)=>recipe(tree+'_leaves',k=>
    k.tile('foliage',{form,color,size:0.85,density:5,seed:654+i}))),
  recipe('grass_block_top',k=>k.tile('cover',{top:true,color:'59733a'}),'opaque'),
  recipe('grass',k=>k.tile('vegetation',{plant:'grass',color:'6b903b',seed:792}))
];

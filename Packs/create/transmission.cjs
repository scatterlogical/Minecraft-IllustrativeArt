'use strict';
const openings=require('./openings.cjs');

function belt({use},key,diagonal,scroll,offset=false) {
  const {dyes}=use('legacy/rolling-stock');
  const {rectangle,polygon,shade}=use('core');
  const {tube,strap}=use('hardware');
  // BeltRenderer advances 0.375 of a diagonal sheet or 0.5 of an ordinary sheet per cycle.
  const pitch=diagonal?96:128,height=scroll?256:128;
  const leather='37302c',edging=dyes[key]||'605444';
  let body=rectangle(0,0,128,height,leather);
  for(const x of [7,103])body+=tube(x,0,18,height,edging,21);
  for(let y=offset?-pitch/2:0;y<height+pitch;y+=pitch) {
    body+=rectangle(0,y-3,128,6,shade(leather,-15));
    for(const x of [40,57,74])body+=strap(x,y-7,9,14,'94887a',23);
    for(const x of [7,103])for(let j=0;j<3;j++) {
      const t=y+j*pitch/3;
      body+=polygon([[x,t+10],[x+18,t],[x+18,t+7],[x,t+17]],shade(edging,-19));
    }
    body+=polygon([[30,y+8],[46,y+12],[98,y+pitch-13],[94,y+pitch-6],[72,y+pitch-15]],'c8ab89',0.052);
  }
  return {body,w:128,h:height};
}

function conveyorFrame({use},alloy) {
  const {rectangle,shade,turn}=use('core');
  const {strap,tube,bolt}=use('hardware');
  const {steel,brass,compose,black,iron,bearing,girder,surround}=use('legacy/rolling-stock');
  const metal=alloy?steel:brass,wood=alloy?'855f3d':'563b30';
  const {fit}=compose();
  const planks=use('timber')({color:wood,boards:4,angle:90});
  let body=rectangle(0,0,512,512,shade(metal,-18));
  const panel=(x,y,w,h)=>fit(x,y,w,h,planks+surround(0,metal,9,false));
  for(const [x,y,w,h] of [[0,0,256,88],[256,0,256,72],[0,256,128,64],[256,184,256,72],
    [256,256,128,128],[384,256,128,256],[256,384,128,128]])body+=panel(x,y,w,h);
  for(const [x,y,w,h] of [[0,88,128,168],[128,104,128,48],[128,168,128,88],[256,72,128,72],[384,72,128,112]]) {
    body+=rectangle(x,y,w,h,'241f25');
    for(const u of [x,x+w-17])body+=tube(u,y,17,h,iron,21)+bolt(u+8,y+13,5,steel);
  }
  body+=fit(128,256,128,128,surround(0,metal,16,false))+girder(0,360,128,48,wood,metal)+
    girder(0,424,256,48,wood,metal)+rectangle(144,400,96,96,iron)+bearing(192,448,46,metal)+
    strap(16,480,96,24,iron,22);
  return {w:512,body:openings('belt/brass_belt_casing',body)};
}

const bogey={
  frame:{
    sill:[[0,0,14,14],[14,0,8,14],[0,14,10,18]],bearing:[[22,0,10,10],[10,22,10,10]],
    trim:[[23,10,8,4],[24,14,5,8]],frame:[[20,22,10,10]],collar:[[10,14,14,8]],rod:[[30,13,2,19]]
  },
  frame2:{
    frame:[[0,0,10,16],[10,0,10,16],[20,0,11,16],[16,16,10,10],[1,24,6,8],[8,26,8,4]],
    trim:[[0,0,7,4],[0,12,7,4],[14,2,3,12],[22,3,6,3],[22,10,6,3],[17,16,6,4]],
    bearing:[[0,16,8,8]],coil:[[8,16,8,10]],rod:[[29,21,3,11]]
  },
  piston:{
    trim:[[0,2,8,14],[3,0,8,2],[8,2,3,8],[12,2,4,8],[27,11,5,9]],
    rod:[[8,12,8,4],[28,20,4,12]],frame:[[16,0,10,11],[26,0,6,10],[16,11,10,5],[16,16,8,8],
      [6,26,10,6],[16,24,10,8]],sill:[[0,16,6,10],[6,16,10,10]]
  },
  wheel:{
    hub:[[0,0,20,19]],rod:[[21,0,11,5],[20,17,6,3],[17,20,12,2]],shaft:[[22,5,8,12]],
    frame:[[0,20,6,5],[17,22,12,3],[0,25,12,7],[12,25,10,7],[22,25,7,7]],trim:[[29,21,3,11]]
  }
};

module.exports=function transmission(add) {
  const colors=['white','orange','magenta','light_blue','yellow','lime','pink','gray','light_gray','cyan',
    'purple','blue','brown','green','red','black'];
  for(const diagonal of [false,true]) {
    const name='belt'+(diagonal?'_diagonal':'');
    add(name,ctx=>belt(ctx,null,diagonal,false));
    add(name+'_scroll',ctx=>belt(ctx,null,diagonal,true));
    for(const key of colors)add('belt/'+key+(diagonal?'_diagonal':'')+'_scroll',ctx=>belt(ctx,key,diagonal,true));
  }
  add('belt_offset',ctx=>belt(ctx,null,false,false,true));
  add('belt/andesite_belt_casing',ctx=>conveyorFrame(ctx,true),'cutout');
  add('belt/brass_belt_casing',ctx=>conveyorFrame(ctx,false),'cutout');
  add('bogey/belt',ctx=>belt(ctx,null,false,false));
  add('bogey/belt_scroll',ctx=>belt(ctx,null,false,true));
  add('bogey/particle',({use})=>{
    const {girder,iron,brass}=use('legacy/rolling-stock');
    return use('core').rectangle(0,0,128,128,iron)+girder(0,0,128,128,iron,brass);
  });
  for(const [key,diagram] of Object.entries(bogey)) {
    add('bogey/'+key,({use})=>use('legacy/bogey')([32,diagram],require('./openings.json')['bogey/'+key]),'cutout');
  }
  add('bogey/top',({use})=>{
    const {rectangle}=use('core');
    const deck=use('legacy/bogey')([32,{deck:[[0,0,16,25]],slime:[[16,16,16,9]]}]);
    return {w:256,body:rectangle(0,0,256,256,'969395')+deck.body};
  });
};

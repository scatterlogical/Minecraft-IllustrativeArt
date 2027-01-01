// Functional Storage 1.5.8. base_x_{1,2,4} supply their own dividers. Composite front inserts have a second mesh.
'use strict';
const recipes=[];
module.exports=recipes;
const drawer=c=>c.use('pilot/drawer');
function add(name,draw,alpha='opaque',checks={}) {
  recipes.push({key:'block/'+name,draw,alpha,...checks});
}
function strip(name,frameCount,animation,paint) {
  add(name,c=>{
    const rows=Array.from({length:frameCount},(_,i)=>[paint(c,i)]);
    return {...c.sheet(rows),mcmeta:{animation}};
  },'sheet',{animation,frameCount});
}

const species=[
  ['oak','89683f','5d4528',5],['spruce','59402a','3e2b1d',12],['birch','c9a96c','8e7146',14],
  ['acacia','ae5736','674037',54],['jungle','975f3c','664529',39],['dark_oak','493421','30221c',24],
  ['cherry','e2a7a1','683c46',72],['mangrove','7b343a','492629',17],
  ['warped','246f68','492d46',76],['crimson','72364e','462238',36]
];
for(const [name,face,rail,seed] of species) {
  const tone={face,rail,seed,depth:name==='dark_oak'?12:16};
  add(name+'_side',c=>drawer(c).wood(tone,0));
  for(const count of [1,2,4])add(name+'_front_'+count,c=>drawer(c).wood(tone,count));
}
for(const count of [1,2,3,4]) {
  add('framed_front_'+(count===3?'compacting':count),c=>drawer(c).frame(count,true),'cutout');
  if(count!==3)add('fluid_front'+(count===1?'':'_'+count),c=>drawer(c).frame(count,false),'cutout');
}
add('framed_side',c=>drawer(c).frame(1,true),'cutout');
add('lock',c=>drawer(c).lock('d09945'),'cutout');
add('indicator',c=>drawer(c).indicator(),'cutout');

const iron='a7a7a3',steel='716f73',charcoal='49454b',frost='9fabba';
add('machine_bottom',c=>drawer(c).enameled(1,charcoal,'3b363d'));
add('machine_top',c=>drawer(c).enameled(1,iron,'858484'));
add('machine_divider',c=>drawer(c).divider(steel),'cutout');
add('compacting_drawer_front',c=>drawer(c).enameled(3,iron,steel));
add('simple_compacting_drawer_front',c=>drawer(c).enameled(2,iron,steel));
add('machine_side',c=>{
  const {rectangle,bevel}=c.use('core');
  const {strap,bolt}=c.use('hardware');
  let casing=drawer(c).enameled(1,iron,steel)+rectangle(0,57,128,71,charcoal)+
    bevel(7,66,114,54,6,4,'3b3a42',-17);
  for(const y of [72,87,102])casing+=strap(14,y,100,12,'514e54',21);
  for(const x of [17,111])casing+=bolt(x,17,5.5,steel);
  return casing;
});
add('armory_front',c=>{
  const {bevel,polygon}=c.use('core');
  const {bolt,disk}=c.use('hardware');
  let doors=drawer(c).enameled(1,iron,steel)+bevel(21,18,86,92,5,4,charcoal,-28);
  for(const x of [26,65]) {
    doors+=bevel(x,22,37,84,3,4,'8c8988');
    for(const y of [32,44,56])doors+=polygon([[x+6,y+5],[x+10,y],[x+31,y],[x+27,y+5]],charcoal);
    for(const y of [24,89])doors+=bevel(x===26?19:95,y,13,14,3,2,steel);
  }
  return doors+disk(64,78,13,'42373a',7,-19)+bolt(64,78,9,'9d3733');
});
add('fluid_side',c=>{
  const {strap,bolt}=c.use('hardware');
  let casing=drawer(c).enameled(1,frost,'77818c')+strap(0,39,128,15,'6f7982',25);
  for(const x of [16,112])for(const y of [18,46,110])casing+=bolt(x,y,5,'bec3c6');
  return casing;
});
add('fluid_top',c=>drawer(c).enameled(1,frost,'7d8998'));
add('fluid_inner',c=>drawer(c).enameled(1,'32313e','222230'));
for(const extension of [false,true])for(const overlay of [false,true]) {
  const key=(overlay?'framed_':'')+'controller_'+(extension?'extension':'front');
  const frames=[25,2,25,2].map((time,index)=>({index,time}));
  strip(key,4,{interpolate:false,frames},(c,i)=>{
    const body=overlay?'':drawer(c).enameled(1,iron,steel);
    return body+drawer(c).display(extension,i);
  });
}

// The stock lights travel around the rim. Place them inside the 1..15 front crop as well.
function ender(c,index,side) {
  const {bevel,shade,turn,spiral}=c.use('core');
  const {prism}=c.use('pilot/flux');
  const rail='243838';
  let face=drawer(c).enameled(1,side?'253c40':'1c3035',rail);
  if(index>=0) {
    for(let j=0;j<4;j++)for(let n=0;n<3;n++) {
      const level=Math.cos((index-n*2/3-j*2)*Math.PI/4);
      const x=27+37*n,y=side?5:13;
      const light=shade('559989',level*46-20);
      face+=turn(90*j,bevel(x-7,y-4,14,8,2,2,'182829',-13)+prism(x,y,3.8,light,6));
    }
  }
  return face+spiral(63,63,side?39:25,side?39:26,2.1,6,side?'30494b':'23393a');
}
for(const side of [true,false]) {
  strip(side?'ender_side':'ender_front_1',8,{interpolate:true,frametime:10},(c,i)=>ender(c,i,side));
}
// Unbound in this jar. Keep a static version for older external references.
add('ender_front',c=>ender(c,-1,false));

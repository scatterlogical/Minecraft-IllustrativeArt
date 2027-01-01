'use strict';
const entries=[];
const add=(name,alpha,draw,checks={})=>entries.push({key:'block/'+name,alpha,draw,...checks});
const animation={interpolate:true,frametime:8,frames:[0,1,2,3,4,3,2,1]};

add('antimatter_block','opaque',({use,sheet})=>{
  const {polygon,turn,spiral,shade}=use('core');
  const {fill,regular}=use('surface');
  const halo=[[0,0],[50,0],[31,17],[17,41],[0,55]];
  const frame=i=>{
    const glow=shade('c664dd',i*10);
    let body=fill('39174a');
    for(let j=0;j<4;j++)body+=turn(j*90,polygon(halo,'65237b'));
    body+=polygon(regular(64,64,53+i*2,9,0.24),'9536ac')+
      spiral(65,61,60+i*2,56+i*2,2.1,7,glow,-1.6+i*0.11)+
      polygon(regular(64,65,23+i*3,7,0.48),shade('ec98f4',i*8))+
      polygon([[47,68],[58,59],[65,40-i*2],[69,58],[90,60],[72,68],[65,88+i],[61,71]],'ffdefc');
    return body;
  };
  return {...sheet([0,1,2,3,4].map(i=>[frame(i)])),mcmeta:{animation}};
},{frameCount:5,animation});

// A four by four bundle has four flames along every exposed side and sixteen ends.
add('blaze_rod_block','opaque',({use})=>{
  const {tube}=use('hardware');
  const {polygon,move}=use('core');
  let body='';
  for(let i=0;i<4;i++) {
    const offset=[21,49,0,37][i];
    body+=tube(i*32,0,32,128,'f6ae11',50)+move(i*32,offset,
      polygon([[5,8],[11,2],[16,26],[20,21],[17,54],[11,69],[11,36],[7,42]],'ffe339'));
  }
  return body;
},{repeat:['y']});

add('blaze_rod_block_end','opaque',({use})=>{
  const {disk}=use('hardware');
  let body=use('surface').fill('bf6a0c');
  for(let x=16;x<128;x+=32)for(let y=16;y<128;y+=32) {
    body+=disk(x,y,17,'f5ad0b',8,42,4,Math.PI/8)+disk(x,y,9,'ffd123',6,-31,2,0.14);
  }
  return body;
});

add('flint_block','opaque',({use})=>use('rock')({seed:47,color:'49444a',count:13,depth:34,
  roughness:0.28,bevel:0.36,rounded:0.06,gap:0.065,openPlanes:false,variation:27}));

// The compressed grass model supplies no tint index. Keep the blades green on their own.
add('grass_block_top','opaque',({use})=>use('cover')({
  seed:18,color:'507e24',top:true,density:29,growth:'grass'
}),{repeat:['x','y']});

function bindings({use},level) {
  const {polygon,turn,bevel,group}=use('core');
  const {bolt}=use('hardware');
  const rim=(level-1)%3;
  const metal='41445a';
  let body='';
  if(rim===2)body+=use('frame')({color:metal,width:8,plates:0,chipping:0.25});
  if(level>=4) {
    // Flat iron straps meet edge-to-edge at the centre clasp.
    const strap=bevel(-18,59,164,10,3,2,'383747')+polygon([[0,58],[30,58],[17,61],[0,61]],'656781');
    for(const angle of [45,-45])body+=turn(angle,strap);
    for(const angle of [0,90,180,270])body+=turn(angle,
      group('translate(29 29) rotate(45)',bevel(-9,-7,18,14,3,3,'55586e')+bolt(0,0,4,'7d7e8a')));
    body+=bevel(55,55,18,18,5,3,metal)+bolt(64,64,6,'858a98');
  }
  for(let i=0;i<4;i++) {
    const d=[15,21,25][rim];
    const plate=polygon([[0,0],[d,0],[d+4,6],[d-3,d-6],[6,d+4],[0,d]],'272837')+
      polygon([[0,0],[d,0],[d,6],[6,d],[0,d]],metal)+
      polygon([[0,0],[d,0],[d,3],[4,3],[0,d]],'66687c')+bolt(7,7,4.5,'717686');
    body+=turn(i*90,plate);
    if(level>=7)body+=turn(i*90,bevel(55,-2,18,25,3,3,metal)+bolt(64,13,5,'858a98'));
  }
  return body;
}
for(let i=1;i<=9;i++)add('layer_'+i,'cutout',context=>bindings(context,i),
  i===1?{}:{distinct:['block/layer_'+(i-1)]});
module.exports=entries;

'use strict';
const contract=require('./model-inputs.json');
const collection=require('../../Workshop/blocks/collection.cjs');
const metals={allthemodium:'ffae27',vibranium:'23cb99',unobtainium:'b13fde'};
const woods={
  ancient:['2b3949','242333','225257','65d4ff',20],
  demonic:['831b24','501020','c9381c','ff991c',37],
  soul:['1551a0','202f42','36a6ca','83eaff',92]
};

function ore({use,tile},metal,host,seed,t) {
  const background=host==='nether'?use('rock')({seed:135,color:'722624',depth:20}):
    host==='end'?use('rock')({seed:19,color:'d2cd95',depth:15}):
    host==='other'?use('rock')({seed:81,color:'133e42',depth:24}):tile(host);
  const {shade}=use('core');
  const sparkle=Math.round(22*Math.cos(t*2*Math.PI));
  return use('ore')({seed,host:background,count:7,scale:1.18,color:shade(metals[metal],sparkle*0.56),
    glint:shade(metals[metal],79+sparkle),sides:6,tilt:15,aspect:1.1});
}

function ingot({use},color,alloy) {
  const {polygon,shade}=use('core');
  let body=use('panel')({color,studs:0,depth:26,shine:0.16,corner:7,rim:10});
  if(alloy) {
    const {spiral}=use('core');
    body+=spiral(64,64,60,58,1.5,9,shade(alloy,-23),0.14)+spiral(63,61,59,56,1.5,9,alloy,0.14);
  }
  return body+polygon([[17,79],[17,53],[57,13],[81,13]],'fff7dc',0.24)+
    polygon([[28,102],[114,16],[114,24],[35,104]],'ffffff',0.24);
}

function luminousBark({use},tree,index,t) {
  const [,color,,,seed]=woods[tree];
  const {shade,polygon,group}=use('core');
  const glow=tree==='soul'?'51c3ff':'ff3428';
  const pulse=Math.sin(t*2*Math.PI+0.7);
  let body=use('timber')({color,bark:true,angle:90,seed:seed+index,boards:7,depth:16});
  const locations=tree==='soul'?[[18,25],[60,92],[92,51]].slice(0,index+1):[[34,27],[97,89],[74,55]];
  for(const [x,y]of locations) {
    const length=tree==='soul'?14:25;
    body+=group('translate('+x+' '+y+')',polygon([[-7,6],[0,-length],[4,-7],[8,-13],[5,8],[0,11]],
      shade(glow,-52+19*pulse))+polygon([[-5,5],[0,-length+5],[2,3],[5,-4],[4,6],[0,9]],shade(glow,23*pulse))+
      polygon([[-3,5],[0,-2],[2,6],[0,8]],shade(glow,85+28*pulse)));
  }
  return body;
}

function shulker({use},color) {
  const {rectangle,bevel,shade}=use('core');
  let body=rectangle(0,0,128,128,shade(color,-22));
  for(const y of [32,88])for(let x=0;x<128;x+=32)body+=bevel(x,y,32,24,2,3,color,25);
  body+=bevel(32,0,32,32,3,3,color,22)+bevel(64,0,32,32,3,3,color,22);
  return body+bevel(32,56,32,32,3,3,color)+bevel(64,56,32,32,3,3,color)+bevel(0,112,44,16,2,2,'f3d790');
}

function pillar({use},color,glow,seed) {
  const {polygon,shade}=use('core');
  const end=use('timber')({color,seed,endgrain:true,depth:20});
  return end+(glow?polygon([[42,69],[54,44],[81,48],[87,75],[63,89]],shade(glow,-39),0.36)+
    polygon([[55,67],[60,51],[76,62],[66,77]],glow,0.79):'');
}

module.exports=collection(contract,face=>{
  const solid=(key,render)=>face(key,'opaque',render);
  const open=(key,render)=>face(key,'cutout',render);
  for(const [tree,[wood,bark,leaves,glow,seed]]of Object.entries(woods)) {
    const plank=({use})=>use('timber')({color:wood,boards:3,depth:19,seed,grain:2});
    solid(tree+'_planks',plank);
    solid(tree+'_bookshelf',({use})=>use('composition/grove').shelf(wood,seed));
    solid(tree+'_bookshelf_top',({use})=>use('frame')({color:wood,width:8,fill:plank({use}),plates:0}));
    for(let i=0;i<2;i++) {
      const style=tree==='soul'?'Gothic':tree==='ancient'?'Glazed':'Manor';
      const door=({use})=>use('extension/furniture').door({style,seed,color:wood,trim:'80786d',boards:3,depth:19});
      face(tree+'_door_'+(i?'bottom':'top'),i||style==='Manor'?'opaque':'cutout',ctx=>{
        const {rectangle}=ctx.use('core');
        const join=i?rectangle(0,0,128,18,wood):'';
        const mullion=!i&&style==='Gothic'?rectangle(60,15,8,19,wood):'';
        return join+door(ctx)[i][0]+mullion;
      });
    }
    if(tree==='demonic')solid(tree+'_trap_door',({use})=>
      use('frame')({color:bark,fill:plank({use}),width:14,plates:0}));
    else open(tree+'_trap_door',({use})=>use('composition/grove').hatch(wood,'66616a',tree==='soul'));
    open(tree+'_leaves',({use})=>use('foliage')({seed,color:leaves,form:'broad',density:4,size:0.93}));
    open(tree+'_leaves_bottom',({use})=>{
      const {leaf}=use('composition/grove');
      return leaf(19,-4,leaves,155,1.14)+leaf(39,2,leaves,205,0.65)+leaf(87,-2,leaves,185,1.17)+
        leaf(110,1,leaves,150,0.73);
    });
    open(tree+'_sapling',({use})=>use('composition/grove').sapling(seed,bark,leaves,glow));
    open(tree+'_herb',({use})=>tree==='demonic'?use('composition/grove').fronds(seed,wood,true):
      use('vegetation')({seed,plant:'flower',
      stage:7,color:leaves,bloom:glow,heart:wood,petals:6,density:7}));
    solid('stripped_'+tree+'_log',({use})=>use('timber')({color:wood,bark:true,angle:90,seed,depth:9}));
    solid('stripped_'+tree+'_log_top',ctx=>pillar(ctx,wood,null,seed));
    if(tree!=='ancient') {
      solid(tree+'_log',(ctx,i,t)=>tree==='soul'?ctx.use('timber')({color:bark,seed,angle:90,bark:true}):
        luminousBark(ctx,tree,0,t));
      solid(tree+'_log_top',ctx=>pillar(ctx,wood,tree==='soul'?glow:null,seed));
    }
    if(tree!=='demonic')for(let v=0;v<3;v++) {
      const name=tree+'_log_'+v;
      solid(name,(ctx,i,t)=>tree==='ancient'?ctx.use('production/a')(ctx,{ns:'allthemodium',key:name,solid:true}):
        luminousBark(ctx,tree,v,t));
      solid(name+'_top',ctx=>pillar(ctx,wood,tree==='soul'?glow:null,seed+v+1));
    }
  }

  for(const terrain of ['dirt','podzol_bottom','podzol_top','podzol_side','grass','grass_side','grass_top']){
    const key='ancient_'+terrain;
    solid(key,ctx=>ctx.use('production/a')(ctx,{ns:'allthemodium',key,solid:true}));
  }
  for(const suffix of ['','_lit','_plant','_plant_lit'])open('ancient_cavevines'+suffix,({use})=>
    use('composition/grove').vine({color:'375958',berry:'66d3ff',end:!suffix.includes('plant'),
      lit:suffix.endsWith('lit'),seed:51}));
  open('ancient_fern',({use})=>use('composition/grove').fronds(74,'36563a'));
  for(const form of ['','cracked_','chiseled_'])solid('ancient_'+form+'stone_bricks',({use})=>
    form==='chiseled_'?use('cut')({color:'163337',finish:'seal',depth:19}):
      use('masonry')({color:'193434',mortar:'061616',rows:4,columns:2,edge:3,depth:16,cracks:form?0.66:0}));
  solid('ancient_stone',({use})=>use('rock')({color:'142628',depth:14,seed:25}));
  solid('ancient_mossy_stone',({use})=>use('rock')({color:'18312e',depth:17,seed:25})+
    use('cover')({ground:'132727',color:'214739',growth:'moss',height:23,thickness:9,seed:81}));
  solid('ancient_smooth_stone',({use})=>use('rock')({color:'16302e',depth:8,seed:25}));
  solid('ancient_polished_stone',({use})=>use('cut')({color:'12302f',finish:'polished',depth:16}));
  for(const [metal,color]of Object.entries(metals)) {
    solid(metal+'_block',ctx=>ingot(ctx,color));
    solid(metal+'_shulker',({use})=>use('panel')({color,rim:7,studs:0,depth:13,shine:0.03}));
    open(metal+'_shulker_body',ctx=>shulker(ctx,color));
    solid('raw_'+metal+'_block',ctx=>ctx.use('production/minerals').storage(ctx,'raw_'+metal+'_block',75,color));
    solid(metal+'_pile',({use})=>use('rock')({openPlanes:false,color,depth:45,count:31,seed:20}));
    solid(metal+'_ore',(ctx,i,t)=>ore(ctx,metal,metal==='vibranium'?'nether':
      metal==='unobtainium'?'end':'stone',67,t));
  }
  solid('allthemodium',ctx=>ore(ctx,'allthemodium','stone',34,0));
  solid('allthemodium_slate_ore',(ctx,i,t)=>ore(ctx,'allthemodium','deepslate',67,t));
  solid('other_vibranium_ore',(ctx,i,t)=>ore(ctx,'vibranium','other',41,t));
  for(const [a,b]of [['vibranium','allthemodium'],['unobtainium','allthemodium'],['unobtainium','vibranium']]){
    solid(a+'_'+b+'_alloy_block',ctx=>ingot(ctx,metals[b],metals[a]));
  }
  solid('piglich_heart_block',({use})=>use('organic')({tissue:'muscle',color:'773139',accent:'d38873'}));
  for(const [kind,color]of Object.entries({item:'bc8b32',fluid:'423887',energy:'cf9327'})) {
    open('conduit/allthemodium_'+kind,({use})=>{
      const {bevel,rectangle}=use('core');
      return rectangle(0,0,128,128,'302534')+bevel(4,3,20,111,3,3,'db9d26')+bevel(8,7,12,102,2,2,color)+
        bevel(85,82,43,46,4,5,'dca726')+bevel(91,88,31,35,2,3,color);
    });
  }
  open('source_jar',({use})=>{
    const {bevel,rectangle}=use('core');
    let body=rectangle(0,0,128,128,'544157');
    for(const y of [0,23,49,72])body+=bevel(0,y,27,22,3,3,'766780');
    for(const x of [28,51,74,97])body+=bevel(x,0,22,92,2,3,'a0bdbf');
    return body+bevel(0,102,94,20,3,3,'9555ba');
  });
  for(const name of Object.keys(contract.motion).filter(n=>n.startsWith('fluid/'))) {
    const tint=name.includes('atm_')?'ffb517':name.includes('soul_')?'4775b8':
      metals[name.split('/')[1].split('_')[0]]||'a4a4a4';
    solid(name,({use},i,t)=>use('fluid')({color:tint,flow:name.includes('flow'),depth:31,bands:5,
      bubbles:6,glow:use('core').shade(tint,74),phase:name.endsWith('still')?i/38:t}));
  }
  for(const type of ['clay','soul_sand'])for(const stage of ['0','1','2','3','open']) {
    solid('suspicious_'+type+'_'+stage,({use})=>{
      const {polygon,shade}=use('core');
      const color=type==='clay'?'9da4b5':'584135';
      let body=use('soil')({seed:52,color,depth:type==='clay'?9:20});
      const n=stage==='open'?4:Number(stage);
      for(let i=0;i<n;i++) {
        body+=use('core').turn(90*i,polygon([[41,48],[50,32],[69,29],[85,41],[64,38]],shade(color,-20)));
      }
      return body;
    });
  }
  solid('teleport_pad_side',({use})=>use('core').rectangle(0,0,128,128,'472d10')+
    use('hardware').strap(0,104,128,24,'d38813',29,1));
  solid('teleport_pad_top',({use})=>{
    const {bevel,turn}=use('core');
    let body=use('cut')({color:'ec9324',depth:25});
    for(let i=0;i<4;i++)body+=turn(90*i,bevel(10,11,75,12,4,2,'fddb67')+bevel(14,15,12,32,2,2,'ffcb34'));
    return body+use('hardware').disk(64,64,36,'8b5a28',6,41)+use('hardware').disk(64,64,23,'117664',5,39);
  });
});

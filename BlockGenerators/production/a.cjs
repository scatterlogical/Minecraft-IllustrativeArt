'use strict';
const {bevel,rectangle,polygon,group,shade,turn,move,facets}=require('../core.cjs');
const {regular,compose,fill}=require('../surface.cjs');
const {bolt,disk}=require('../hardware.cjs');

function quartz({use},name) {
  const stone=use('rock')({color:'282737',depth:12,seed:195});
  if(name.endsWith('_top')) {
    return stone+bevel(17,17,94,94,10,7,'363343',-19)+bevel(38,38,52,52,7,6,'2e2c3e',18)+
      bevel(53,53,22,22,4,5,'22212d',-21);
  }
  let body=stone;
  for(let x=9;x<128;x+=32) {
    body+=bevel(x,-6,14,140,1,4,'1f1e2a',-23);
    body+=polygon([[x+14,37],[x+20,51],[x+14,57]],'333144');
  }
  return body;
}

function hopper({use}) {
  let body=use('panel')({color:'414454',rim:10,corner:5,studs:1,depth:24});
  for(let i=0;i<3;i++) {
    body+=bevel(16,14+24*i,96,20,4,4,'252736',-32);
    body+=bevel(21,17+24*i,86,8,2,2,'646878');
  }
  return body+bevel(14,87,48,31,5,4,'697080')+bolt(38,101,11,'ba8a56')+
    bevel(77,88,35,30,5,4,'383944',-36)+bevel(85,96,19,13,3,3,'545666');
}

function ancient({use,tile},name) {
  const ground='242c2c';
  if(name==='ancient_dirt'||name==='ancient_podzol_bottom')return use('soil')({seed:42,color:ground});
  if(/^ancient_(grass|podzol)(_(side|top))?$/.test(name)) {
    const moss=name.includes('podzol');
    return use('cover')({seed:moss?109:57,color:moss?'314e5d':'2e6163',ground,growth:moss?'moss':'grass',
      height:moss?32:42,thickness:18,density:moss?24:32,top:name.endsWith('_top')});
  }
  const trunk=name.match(/^ancient_log_([012])(_top)?$/);
  if(trunk)return tile('oak',{seed:145+Number(trunk[1])*13,color:trunk[2]?'334454':'302841',
    bark:true,angle:90,endgrain:!!trunk[2],boards:7,depth:17,grain:2});
}

function salvage({use,tile},name) {
  if(name.endsWith('_top'))return use('panel')({color:'54525c',rim:12,studs:2,corner:5,depth:31});
  const wood=tile('oak',{color:'4a3021',boards:3,depth:15,seed:98});
  const base=use('frame')({color:'52311f',fill:wood,width:11,plates:0});
  if(name.endsWith('_bottom'))return base;
  let body=base+bevel(0,0,128,17,0,4,'52525a')+bevel(11,33,106,68,6,5,'301d1a',-26);
  for(const x of [24,58,92]) {
    body+=bevel(x,45,12,44,4,3,'bf8045')+bevel(x-6,42,24,15,3,3,'878398');
  }
  return body+bevel(9,60,110,14,3,3,'7a4226')+bolt(17,66,5,'989190')+bolt(111,66,5,'989190');
}

const prismColors={
  acc:'dcae32',arc:'58bd91',chaining:'9844bf',dec:'d77851',
  homing:'bd61be',pierce:'38afaf',rainbow:'dca340',spell:'b6a583'
};
function prism({use},name) {
  const kind=name.split('_')[0];
  const color=prismColors[kind];
  if(!color)return;
  let body=use('panel')({color:'ebe5d9',rim:8,corner:5,depth:18,studs:0,shine:0.15});
  const hues=['d16762','e3a451','eacc58','74bb59','47acb4','697bdc','9e52ce','d9609e'];
  for(let i=0;i<8;i++) {
    const hue=kind==='rainbow'?hues[i]:color;
    const arc=[[44,22],[64,14],[84,22],[80,29],[64,23],[48,29]];
    body+=turn(45*i,polygon(arc,shade(hue,-17))+polygon([[44,22],[64,14],[84,22],[64,18]],shade(hue,41)));
    if(i%2===0)body+=turn(45*i,bevel(59,0,10,17,2,2,hue));
  }
  return body+facets(regular(64,64,23,5),regular(62,62,15,5),color,48,shade(color,28))+
    polygon([[56,57],[68,53],[58,64]],'fff8df',0.88);
}

const casingTones={
  energizer:'454858',fluidizer:'a7a7a7','reactor/basic':'707070','reactor/reinforced':'555555',
  reprocessor:'435548','turbine/basic':'828889','turbine/reinforced':'4c545c'
};
function casing({use},key) {
  const [family,position]=key.replace(/^blocks?\//,'').split('/casing_');
  const color=casingTones[family];
  if(!color||!position)return;
  const thick=family.includes('reinforced');
  let body=use('panel')({color,rim:10,studs:1,style:'square',corner:4,depth:23,shine:0.09});
  const trim=family.startsWith('turbine')?'648593':shade(color,-20);
  const edges=['up','right','down','left'].map(side=>position.includes(side));
  for(let i=0;i<4;i++) {
    if(!edges[i])continue;
    for(let j=0;j<2;j++) {
      const y=11+13*j;
      const a=edges[(i+3)%4]?y:10,b=edges[(i+1)%4]?128-y:118;
      body+=turn(i*90,bevel(a,y,b-a,thick?11:8,2,2,trim,-26));
    }
  }
  return body;
}

const clay={
  black:'211e28',blue:'333899',brown:'674331',cyan:'157788',gray:'44434e',green:'495b24',
  light_blue:'2389c7',light_gray:'88897f',lime:'5ea919',magenta:'a9319f',orange:'e06100',
  pink:'d5658f',purple:'64209c',red:'9d3531',white:'dedcda',yellow:'f1af15',terracotta:'975e44',
  bricks:'af6451',deepslate_bricks:'65646d',end_stone_bricks:'ebf4bd',mud_bricks:'977457',
  nether_bricks:'472133',polished_blackstone_bricks:'48454f',prismarine_bricks:'8ecbc3',quartz_bricks:'f2efed',
  red_nether_bricks:'852428',stone_bricks:'9b989b',tuff_bricks:'848279',mossy_stone_bricks:'7b8a60'
};
// The top island occupies 12 by 12 model units at the upper left. Leave the 10 by 10 opening clear.
function pot({use},name) {
  const material=name.replace(/_pot_top$/,'').replace(/_(concrete|glazed_terracotta|terracotta)$/,'');
  const color=clay[material];
  if(!color)return;
  const brick=material.includes('bricks');
  const glaze=name.includes('_glazed_');
  const paint=glaze?shade(color,-14):name.includes('_terracotta_')?shade(color,-9):color;
  let body=use('frame')({color:paint,plates:0,width:128/12,chipping:0.23});
  for(let i=0;i<4;i++) {
    let band='';
    if(brick)for(let j=0;j<4;j++)band+=bevel(j*32,0,32,10.66,2,2,shade(color,j%2?-8:7));
    if(glaze)for(let j=0;j<5;j++) {
      const x=16+j*24;
      const hue=j%2?shade(color,60):'e6bc79';
      band+=move(x,5,polygon([[-9,0],[0,-4],[9,0],[0,5]],hue)+polygon([[-9,0],[0,-4],[0,1]],'fff8dd',0.48));
    }
    body+=turn(90*i,band);
  }
  return group('scale(.75)',body);
}

function depths({use,tile},name) {
  const hostColor=name.startsWith('sculk_stone')?'102f38':'302833';
  if(name==='sculk_stone'||name==='gloomslate')return tile('stone',{color:hostColor,seed:91,depth:16});
  const ore=name.match(/^(sculk_stone|gloomslate)_(\w+)_ore$/);
  if(ore) {
    const color=use('production/minerals').palette[ore[2]];
    if(color)return use('ore')({host:tile('stone',{color:hostColor,seed:91,depth:16}),
      color,glint:shade(color,83),count:8,seed:187+ore[2].charCodeAt(0),sides:5});
  }
  if(name==='gleam_gel_block'||name==='crystallized_amber_inner') {
    const gel=name==='gleam_gel_block';
    return compose({body:use('rock')({color:gel?'e6e9c8':'e48724',depth:21,count:9,seed:19}),
      opacity:gel?0.61:0.55});
  }
}

// Half-brick steps always close on the 4 by 4 grid, including the two edge-straddling bonds.
function interlock(color,herring) {
  let body=fill(shade(color,-44));
  for(let x=-1;x<4;x++)for(let y=-1;y<4;y++) {
    const phase=(x+y+4)%4;
    const vertical=herring?phase===2:(Math.floor(x/2)+Math.floor(y/2))%2!==0;
    if(herring?phase%2!==0:(vertical?y:x)%2!==0)continue;
    const width=vertical?32:64,height=vertical?64:32;
    const tone=shade(color,((x*43+y*18+110)%17)-8);
    body+=move(32*x,32*y,bevel(1,1,width-2,height-2,4,4,tone,25)+
      polygon([[6,3],[14,4],[18,9],[23,4],[width-5,3]],shade(tone,24)));
  }
  return body;
}

function createStone(context,key,color) {
  const {use,tile}=context;
  const [family,name]=key.split('/').slice(-2);
  const seed=[...name].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,84);
  const options={color,mortar:shade(color,-42),depth:23,seed,edge:4,bounded:true};
  if(family==='natural'||family==='stone_types')return tile('stone',{color,seed,depth:28,count:8,variation:18});
  if(family==='alternatives') {
    if(name.endsWith('_basketweave')||name.endsWith('_herring'))return interlock(color,name.endsWith('_herring'));
    if(name.endsWith('_bond'))return use('masonry')({...options,rows:4,columns:2,stagger:0.25});
  }
  if(family==='brick'||family==='small_brick') {
    const scale=family==='brick'?1:2;
    return use('masonry')({...options,rows:2*scale,columns:scale});
  }
  if(family==='layered'||family==='slab') {
    const rows=family==='slab'?2:3;
    let body=fill(shade(color,-31));
    for(let j=0;j<rows;j++) {
      const h=128/rows;
      body+=bevel(-10,j*h+1,148,h-2,3,4,shade(color,j%2?4:-3),24);
      const x=49+24*j;
      body+=move(x,(j+1)*h,polygon([[-36,-4],[-5,-5],[7,-13],[14,-5],[24,-4]],shade(color,-21)));
    }
    return body;
  }
  if(family==='pillar') {
    let body=use('cut')({seed,color,finish:'pillar',depth:24,bands:5});
    if(!name.endsWith('_connected')) {
      for(const y of [0,110])body+=bevel(-7,y,142,18,3,4,shade(color,6));
    }
    return body;
  }
  if(family==='cap'||name.endsWith('_indented'))return use('cut')({color,seed,finish:'coffer',depth:18});
  return use('cut')({color,seed,depth:family==='cut'?18:11,width:family==='cut'?9:5});
}

function tunnel(name) {
  const index={up:0,down:6,north:1,east:5,south:7,west:3,none:-1}[name];
  if(index===undefined)return;
  let body=fill('1e222d');
  for(let i=0;i<9;i++) {
    const x=4+40*(i%3),y=4+40*Math.floor(i/3);
    body+=bevel(x+1,y+1,38,38,4,4,i===index?'23699b':'3b434c',27);
    if(i===index)body+=bolt(x+20,y+20,10,'66cbde');
  }
  return compose({body,mask:'M48 48H80V80H48Z M96 16H100V24H108V16H112V32H96Z',reverse:true});
}

function oven({use},name) {
  const [dye,side]=name.split('_oven_');
  const color=clay[dye];
  if(!color)return;
  const whole=use('panel')({color,rim:10,corner:3,studs:0,depth:18});
  if(side==='top') {
    let body=whole;
    for(const x of [36,92])for(const y of [36,92]) {
      body+=disk(x,y,22,'282331',10,-34)+disk(x,y,15,'474250',8,29)+disk(x,y,9,'292631');
    }
    return body;
  }
  if(side==='side')return whole+bevel(0,38,128,8,0,2,shade(color,-34),-24);
  if(!side.startsWith('front'))return;
  const hot=side==='front_active';
  const frame=whole+bevel(14,45,100,80,7,6,'28232e',-25)+bevel(13,34,102,12,3,3,'676471')+
    bevel(20,51,88,65,5,6,hot?'cb6320':'191821',-32);
  let body=frame;
  for(let x=28;x<=100;x+=24)body+=bolt(x,23,8,hot?'d6963e':'696677');
  if(hot)body+=polygon([[22,110],[22,92],[33,84],[34,69],[45,82],[58,76],[67,58],[76,61],
    [77,82],[87,95],[103,71],[106,110]],'ffbd37')+
    polygon([[39,110],[54,93],[62,98],[62,78],[71,91],[80,109]],'ffea81');
  body+=polygon([[26,56],[72,56],[26,102]],'ffffff',0.11);
  return compose({body,mask:hot?'M8 8H120V128H8Z':'M0 8H128V128H0Z'});
}

function sensor({use},name) {
  if(name==='coaster_sensor_plate') {
    return use('panel')({color:'775037',rim:12,studs:1,corner:5})+bevel(21,21,86,86,6,6,'e7b464')+
      bevel(30,30,68,68,4,5,'402e28',-32)+disk(64,64,23,'25262c')+bolt(64,64,13,'d23a31');
  }
  if(name==='station_front') {
    let body=use('device')({kind:'vent',trim:'4d5861',slots:3,active:false,vertical:false,
      casing:use('panel')({color:'7c5031',studs:1,rim:16,corner:5})});
    for(let x=30;x<110;x+=17)body+=bevel(x,106,10,17,1,2,'a67b56');
    return body+bolt(95,85,8,'d43b29');
  }
}

function dyedClay({use,tile},name,color) {
  const seed=[...name].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,93);
  if(name.endsWith('_concrete'))return tile('stone',{color,seed,depth:10,count:6});
  if(name.endsWith('_concrete_powder'))return use('granular')({color,seed,depth:10,grit:14});
  if(name.endsWith('_glazed_terracotta')) {
    const glaze=shade(color,/^(fluorescent|mint|peach|lavender)/.test(name)?-58:61);
    const pattern=['petal','curl','star','knot'][seed%4];
    return use('ceramic')({color,seed,pattern,glaze,depth:19});
  }
  if(name.endsWith('_terracotta'))return use('ceramic')({color,seed,depth:8});
}

function resin({use},name,color) {
  const side=name.endsWith('_side');
  let body=fill(shade(color,-36));
  for(let i=-1;i<5;i++)for(let j=-1;j<5;j++) {
    const x=(i+0.5*(j&1))*32,y=j*32;
    const tone=shade(color,((i+4+3*(j+4))%4)*5-8);
    const cell=[[-15,-9],[0,-20],[15,-9],[15,9],[0,20],[-15,9]];
    body+=move(x,y,facets(cell,cell.map(([u,v])=>[u*0.75,v*0.81]),tone,26));
  }
  if(!name.endsWith('_bottom')) {
    const edges=side?[true,false,true,false]:[true,true,true,true];
    body=use('frame')({fill:body,color,edges,width:9,plates:0});
  }
  return compose({body,opacity:192/255});
}

function grate({use},name,color) {
  if(name==='ornate_grate'||name==='ornate_grate_inside') {
    return use('mesh')({weave:'diamond',pitch:2,wire:16,color,border:name==='ornate_grate'});
  }
  if(name.endsWith('catwalk_inner'))return use('mesh')({weave:'diamond',pitch:4,wire:12,color,border:false});
}

// The axle, spokes and rim are separate UV islands, drawn in the model's 32 unit coordinate system.
function flywheel(color) {
  const faces=[
    [0,0,18,11,11],[26,0,6,7,6],[2,11,14,6,-15],[18,10,4,6,-6],
    [26,11,4,3,8],[23,14,7,6,2],[20,20,10,12,6],[0,28,20,4,9],[31,22,1,10,3]
  ];
  let body='';
  for(const [x,y,w,h,tint] of faces) {
    const edge=Math.min(0.85,w/4,h/4);
    body+=bevel(x,y,w,h,0,edge,shade(color,tint));
  }
  for(const y of [1,5,9])body+=bevel(0,y,18,1.3,0.1,0.32,shade(color,25));
  body+=bevel(18,0,8,10,0,1.2,'837b6e')+bolt(22,5,2.2,'a59478');
  for(const [x,y,w,h] of [[7,17,8,11],[4,19,3,5],[1,22,3,2]])body+=bevel(x,y,w,h,0,0.63,'434b50');
  return group('scale(4)',body);
}

function stem({use},color) {
  const body=use('rock')({color,seed:93,count:7,depth:14});
  return compose({body,mask:'M40 0H88V40H128V88H88V128H40V88H0V40H40Z'});
}

module.exports=function focused(context,{ns,key,solid,spec,color}) {
  const {use}=context;
  const name=key.split('/').at(-1);
  if(spec?.metadata||spec?.grid?.slice(2).some(n=>n!==1))return;
  if(ns==='dyenamics'&&solid&&!name.endsWith('_wool'))return dyedClay(context,name,color);
  if(ns==='dyenamicsandfriends'&&key.includes('/petrified_honey/'))return resin(context,name,color);
  if(ns==='dndecor')return key.includes('/flywheels/')?flywheel(color):grate(context,name,color);
  if(ns==='deeperdarker'&&name==='blooming_stem')return stem(context,color);
  if(ns==='createtransmission'&&solid&&(name==='chain'||name==='transmission_chain')) {
    return use('industrial')({color,finishType:'belt',density:name==='chain'?4:6,trim:shade(color,35),angle:90});
  }
  if(ns==='create'&&solid&&key.includes('/palettes/stone_types/'))return createStone(context,key,color);
  if((ns==='blue_skies'||ns==='byg'||ns==='biomesoplenty')&&solid&&name.startsWith('standard_track_crossing_')) {
    return use('timber')({color,seed:37,depth:16,endgrain:true});
  }
  if(ns==='compactmachines'&&key.includes('/tunnels/'))return tunnel(name);
  if(ns==='cookingforblockheads'&&name.includes('_oven_'))return oven(context,name);
  if(ns==='coasterfins')return sensor(context,name);
  if(ns==='cobblegengalore'&&solid&&name.endsWith('_top')) {
    return use('panel')({color,rim:13,studs:1,depth:20})+disk(64,64,29,shade(color,-39),8,-30)+
      disk(64,64,18,shade(color,-58),8,-22);
  }
  if(ns==='create_abyss'&&solid) {
    if(name.startsWith('burning_wood'))return use('timber')({color,seed:65,angle:90,depth:17,
      bark:true,boards:6,endgrain:name.endsWith('_top')});
    if(name==='burning_sand')return use('granular')({color,seed:23,depth:18,grit:12});
  }
  if(ns==='buildinggadgets2'&&solid&&name.startsWith('template_manager_')) {
    const body=use('panel')({color,rim:15,depth:17,corner:5,studs:name.endsWith('side')?1:0});
    if(!name.endsWith('front'))return body;
    return body+bolt(28,29,7,'cd5830')+bolt(49,29,7,'dfab3a')+bevel(67,22,40,16,2,3,'636b71',-27)+
      bevel(17,53,94,66,4,4,'767679',-32)+bevel(24,57,22,58,2,3,'c2c2c3')+
      bevel(53,57,22,58,2,3,'c2c2c3')+bevel(82,57,22,58,2,3,'c2c2c3');
  }
  if(ns==='actuallyadditions'&&solid) {
    if(name==='item_interface_hopper')return hopper(context);
    if(name.startsWith('black_quartz_pillar_block'))return quartz(context,name);
  }
  if((ns==='ae2'&&name==='quartz_glass_item')||(ns==='bibliocraft'&&name==='cookie_jar_side')) {
    return use('glass')({color:'adced8',trim:'afe4f0',width:6,opacity:0.045,shine:0.18});
  }
  if(ns==='allthemodium'&&solid)return ancient(context,name);
  if(ns==='apotheosis'&&name.startsWith('salvaging_table_'))return salvage(context,name);
  if(ns==='ars_elemental') {
    if(name.endsWith('_prism')||name==='spell_prism_base')return prism(context,name);
    if(name==='mermaid_rock')return use('rock')({color:'afd4cb',depth:19,count:8,seed:42})+
      disk(64,64,40,'d2efe4',9,25,6);
  }
  if(ns==='bigreactors'&&solid&&key.includes('/casing_'))return casing(context,key);
  if(ns==='botanypots'&&name.endsWith('_pot_top'))return pot(context,name);
  if(ns==='deeperdarker')return depths(context,name);
  if(ns==='disenchanting_table'&&name==='disenchanting_table_side') {
    return group('translate(0 32) scale(1 .75)',use('panel')({color:'211c37',rim:15,corner:6,studs:1})+
      bevel(0,0,128,28,0,4,'55439c')+bolt(18,15,11,'4adbcb')+bolt(110,15,11,'4adbcb'));
  }
};

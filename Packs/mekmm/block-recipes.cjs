// More Mekanism Machines 1.4.1. Sixteen operations share the parent Mekanism factory and port UVs.
'use strict';
const entries=[];
const add=(key,draw,alpha='opaque',checks={})=>entries.push({key:'block/'+key,draw,alpha,...checks});
const core=c=>c.use('core');
const parts=c=>c.use('pilot/multiblock');
const hard=c=>c.use('hardware');
const mill=c=>c.use('pilot/mill');
const machine=c=>c.use('pilot/machining');
const flux=c=>c.use('pilot/flux');
const each=(count,render)=>Array.from({length:count},(_,i)=>render(i)).join('');
const state=(name,region=[0,0,16,16])=>({state:{other:'block/'+name,regions:[region],eachFrame:true}});
const iron='77747b',steel='525159',dark='23242d',carbon='35323a',light='a4a1a5';
const teal='29dc9c',aqua='49bbda',red='e55555',purple='aa54c3',enamel='dadbe1';
const timeline=(frametime,...frames)=>frames.length?{frametime,frames}:{frametime};
function animation(key,count,time,draw,alpha='opaque',checks={}) {
  add(key,c=>({...c.sheet(Array.from({length:count},(_,i)=>[draw(c,i,i/count)])),mcmeta:{animation:time}}),
    alpha,{animation:time,frameCount:count,...checks});
}

// Each mask is a union of occupied UV rectangles per opacity. It contains no material or colour.
const coverage=require('./uv-coverage.json');
function occupied(c,key,body,unit=128) {
  const [side,groups]=coverage[key];
  const layers=Object.entries(groups).map(([alpha,rects])=>{
    const geometry=rects.map(row=>row.map(v=>v*unit/side));
    const scoped=body.replace(/id="/g,'id="part'+alpha+'_').replace(/url\(#/g,'url(#part'+alpha+'_');
    return c.use('surface').compose({opacity:Number(alpha)/255,body:flux(c).within(scoped,geometry)});
  });
  return layers.join('');
}
function atlas(key,draw,base=steel) {
  const [side,groups]=coverage[key];
  const w=Math.max(128,2*side);
  add(key,c=>{
    const {group,rectangle}=core(c);
    const body=rectangle(0,0,side,side,base)+draw(c,parts(c),hard(c),machine(c),core(c),flux(c));
    return {w,body:group('scale('+w/side+')',occupied(c,key,body,side))};
  },Object.keys(groups).length>1?'translucent':'cutout');
}
for(const deep of [true,false])add((deep?'deepslate_':'')+'silver_ore',c=>{
  const host=deep?c.tile('deepslate',{openPlanes:false,rounded:0.1}):c.tile('stone');
  return c.use('ore')({host,color:'afbcca',glint:'f7fbff',seed:53,aspect:1.3,count:8});
});
add('storage/silver',c=>c.tile('iron',{color:'b7c4d1',trim:'91a1b2',studs:1,depth:25}));
add('storage/raw_silver',c=>c.use('rock')({
  color:'9baab8',seed:53,depth:42,count:13,openPlanes:false,aggregate:true,variation:21
}));
add('ambient_gas_collector_top',c=>parts(c).plate(iron)+machine(c).window(15,15,98,98)+
  each(5,i=>hard(c).tube(27+i*17,24,6,80,steel,30)+hard(c).strap(24,27+i*17,80,6,steel,24)));
add('ambient_gas_collector_side',c=>parts(c).plate(iron)+machine(c).window(9,32,110,65)+
  each(2,i=>hard(c).strap(-3,40+i*16,134,8,steel,23))+
  each(2,i=>hard(c).tube(i?99:3,64,26,32,'486482',24)));
for(const [name,tone] of Object.entries({advanced:red,basic:teal,elite:aqua,ultimate:purple})) {
  add('chemical_tank/'+name+'_valve',c=>core(c).rectangle(0,0,40,40,tone)+parts(c).connector(20,20,19,tone)+
    hard(c).bolt(20,20,8,tone),'cutout');
}
for(const large of [true,false])atlas('chemical_tank/chemical_tank_'+(large?'max':'mid'),
  (c,{bands,connector},{tube,strap,bolt},m,{bevel,rectangle,group})=>{
    const w=large?14:12,h=large?41:27;
    const port=large?42:36;
    return each(2,i=>tube(i*w,0,w,h,enamel,25)+strap(i*w,0,w,3,light,24))+
      each(2,i=>group('scale(0.125)',bands(0,(i?h-8:5)*8,w*16,16,'febd34')))+
      each(3,i=>bevel(2*w,i*w,w,w,2,1,i?carbon:iron,26))+
      connector(2.5*w,w/2,w/2-2,iron)+connector(7,h-5,4,steel)+
      bevel(0,h,8,8,1,1,carbon,18)+strap(16,h,9,8,light,18)+
      rectangle(port,0,10,17,'b8875e')+bolt(port+4,large?24:23,3,'dbac2c');
  },iron);

const feeds={cnc_lathe:'lathing',cnc_rolling_mill:'rolling_mill',cnc_stamper:'stamping'};
const cncTimings={
  lathing:[7,timeline(2,0,1,2,3,4,5,4,3,6,3,1,0,0)],
  rolling_mill:[4,timeline(4,0,1,2,3)],
  stamping:[7,timeline(3,0,1,2,3,4,5,6,5,4,2,0,0)]
};
function status(c,on) {
  return core(c).bevel(54,106,20,8,2,2,on?teal:dark,27);
}
for(const [id,kind] of Object.entries(feeds)) {
  const front=(c,on,position)=>machine(c).casework()+core(c).move(12,17,mill(c).spindle(kind,on,position))+
    parts(c).vents(16,89,96,15,1)+status(c,on);
  add(id+'/front',c=>front(c,false,0));
  animation(id+'/front_active',...cncTimings[kind],(c,i,t)=>front(c,true,kind==='rolling_mill'?t:i/6),
    'opaque',state(id+'/front',[1,2,15,15]));
  function side(c,on,t) {
    const {casework,window,roller}=machine(c);
    let body=casework()+hard(c).strap(-4,73,136,12,carbon,24);
    if(kind==='rolling_mill')body+=window(36,16,56,88)+roller(45,23,38,73,t);
    if(kind==='stamping')body+=mill(c).ram(15,14,98,50,on,t,true);
    if(kind==='lathing')body+=parts(c).vents(14,14,100,44,4);
    return body+status(c,on);
  }
  add(id+'/side',c=>side(c,false,0));
  if(kind!=='lathing') {
    const meta=kind==='stamping'?[3,timeline(3,0,0,0,0,0,1,2,1,0,0,0,0)]:cncTimings[kind];
    animation(id+'/side_active',...meta,(c,i,t)=>side(c,true,kind==='stamping'?i/2:t),
      'opaque',state(id+'/side',[1,1,15,15]));
  }
  add(id+'/back',c=>machine(c).casework()+machine(c).grate(23,0,82,42,4)+
    hard(c).strap(-3,69,134,11,carbon,21)+parts(c).vents(20,86,88,17,1));
  add(id+'/top',c=>parts(c).plate(iron)+parts(c).frame(28,26,72,72,steel)+
    parts(c).connector(64,62,22,carbon,null,kind==='stamping'));
}
for(const face of ['front','side']) {
  const side=face==='side';
  const draw=(c,on,i)=>machine(c).casework()+mill(c).ram(14,17,100,84,on,1-Math.abs(1-i%6/3),side)+status(c,on);
  add('presser/'+face,c=>draw(c,false,0));
  animation('presser/'+face+'_active',12,timeline(2,0,1,2,3,4,5,6,7,8,9,10,11),
    (c,i)=>draw(c,true,i),'opaque',state('presser/'+face,[1,2,15,15]));
}
add('presser/back',c=>machine(c).casework()+machine(c).grate(26,0,76,52,4)+
  hard(c).strap(-3,70,134,12,carbon,23)+parts(c).vents(24,86,80,16,1));
add('presser/bottom',c=>parts(c).plate(steel)+parts(c).frame(18,20,92,88,carbon));
add('presser/top',c=>parts(c).plate(steel)+parts(c).frame(32,36,64,66,iron)+
  each(3,i=>hard(c).tube(39+i*22,0,9,44,carbon,21)));
add('recycler/front',c=>machine(c).casework()+mill(c).shredder(12,20,104,80,0)+status(c,false));
animation('recycler/front_active',2,timeline(3),(c,i)=>machine(c).casework()+
  mill(c).shredder(12,20,104,80,i)+status(c,true),'opaque',state('recycler/front',[1,2,15,15]));
add('recycler/side',c=>parts(c).plate(steel)+parts(c).frame(10,14,88,68,iron)+parts(c).vents(38,86,86,31,2));
add('recycler/top',c=>parts(c).plate(iron)+parts(c).frame(9,33,110,65,steel));
add('recycler/back',c=>{
  const {move,polygon}=core(c);
  const arrow=polygon([[33,65],[53,22],[74,22],[83,41],[91,36],[89,61],[67,50],[74,46],[65,31],[46,70]],'409d5d');
  return parts(c).plate(iron)+move(0,-6,flux(c).radial(arrow,3))+parts(c).vents(20,95,88,24,2);
});

// The striped apron continues from Mekanism's factory_front_back at V=10..12.
// The tier emitter always comes from Mekanism's factory/led, including the upper module.
const operations=[
  'centrifuging','crystallizing','dissolving','lathing','liquifying','oxidizing','painting','pigment_extracting',
  'planting','pressing','pressurised_reacting','recycling','replicating','rolling_mill','stamping','washing'
];
function bank(c,rows,on) {
  const {window}=machine(c);
  return each(rows,i=>window(12,18+i*19,104,20)+core(c).bevel(20,23+i*19,88,9,2,2,on?teal:dark,17));
}
function head(c,kind,on) {
  const {window,grate,lens,screen}=machine(c);
  const {tube,strap}=hard(c);
  const {twins,shredder,spindle,ram}=mill(c);
  const {vents}=parts(c);
  const {move,group,rectangle}=core(c);
  if(kind==='centrifuging')return twins(13,17,102,53)+strap(12,38,104,9,steel,26)+
    each(2,i=>tube(33+i*51,26,10,33,iron,22));
  if(kind==='crystallizing')return window(13,15,102,53)+flux(c).prism(61,43,18,'6c8194')+lens(18,20,92,42);
  if(kind==='dissolving')return twins(13,16,102,53,'7a683d');
  if(kind==='liquifying')return twins(13,15,102,54,'a28d65')+tube(59,19,10,46,steel,22);
  if(kind==='washing')return twins(13,15,102,54,'407e9d')+tube(59,19,10,46,iron,22);
  if(kind==='pressurised_reacting')return window(13,15,102,54)+tube(25,22,8,38,iron,22)+
    tube(95,22,8,38,iron,22)+lens(19,19,90,45);
  if(kind==='planting')return vents(16,16,96,51,3);
  if(kind==='recycling')return shredder(12,17,104,53,0);
  if(kind==='pressing')return ram(13,13,102,57,false,0)+each(4,i=>tube(27+i*22,23,6,29,steel,20));
  if(kind==='oxidizing')return vents(14,15,42,54,4)+parts(c).frame(58,14,52,55)+tube(96,41,10,87,carbon,27);
  if(kind==='pigment_extracting')return bank(c,3,on);
  if(kind==='painting')return window(11,16,32,56)+each(4,i=>rectangle(17,21+i*12,20,8,on?teal:steel))+
    screen(46,16,70,56,false);
  if(kind==='replicating')return screen(12,15,69,53,false)+vents(85,13,33,56,3);
  if(Object.values(feeds).includes(kind))return move(13,15,group('scale(1 0.78)',spindle(kind,false,0)));
  throw Error('Unspecified factory head '+kind);
}
function sideBay(c,kind,on,east=false) {
  const {frame,plate,vents,bands}=parts(c);
  const {tube,strap}=hard(c);
  const {window,grate,conveyor}=machine(c);
  let bay;
  if(kind==='centrifuging')bay=vents(30,36,98,57,4);
  if(kind==='crystallizing')bay=grate(39,39,89,50,6)+strap(36,38,74,7,light,26)+strap(36,79,74,7,light,26);
  if(kind==='dissolving')bay=window(35,32,93,65)+strap(29,55,83,16,light,21);
  if(kind==='lathing'||kind==='stamping')bay=tube(31,31,19,78,iron,24)+vents(50,30,70,77,5);
  if(kind==='rolling_mill')bay=conveyor(35,32,90,70,0);
  if(kind==='liquifying')bay=frame(36,32,73,56)+parts(c).connector(73,58,19)+tube(107,0,21,128,carbon,28);
  if(kind==='oxidizing')bay=east?tube(64,10,12,91,carbon,24)+vents(32,31,93,65,4):vents(31,52,88,40,3);
  if(kind==='painting'||kind==='pigment_extracting') {
    const top=kind==='painting'?25:38;
    bay=window(33,top,86,50)+each(2,i=>tube(54+21*i,top+9,11,31,on?teal:dark,23));
    if(kind==='painting')bay+=strap(33,94,70,10,on?teal:dark,29);
  }
  if(kind==='planting')bay=grate(35,31,92,67,4);
  if(kind==='pressing')bay=frame(32,26,28,70)+vents(61,35,59,69,4);
  if(kind==='pressurised_reacting')bay=tube(41,0,31,93,carbon,30)+tube(80,0,21,96,iron,22)+vents(104,6,24,87,6);
  if(kind==='recycling')bay=mill(c).rollStand(42,20,62,78,0)+strap(44,57,59,9,'48854c',25);
  if(kind==='replicating')bay=window(34,12,94,79)+tube(70,0,9,53,iron,23)+strap(69,46,60,9,steel,24);
  if(kind==='washing')bay=vents(30,29,52,65,5)+tube(83,32,45,60,carbon,31);
  if(!bay)throw Error('Missing side bay '+kind);
  return plate(carbon)+frame(0,0,32,128)+bay+bands(0,80,32,16,'e4bf65');
}
function factoryLid(c,kind) {
  const {plate,frame,connector,vents}=parts(c);
  const {window,lens,grate}=machine(c);
  const {tube,strap}=hard(c);
  let cover;
  if(kind==='centrifuging'||kind==='planting')cover=window(19,17,90,86);
  if(kind==='crystallizing')cover=window(15,11,98,84)+lens(21,17,86,72);
  if(kind==='dissolving')cover=mill(c).twins(15,13,98,80);
  if(kind==='lathing')cover=connector(64,51,30,steel,null,true);
  if(kind==='liquifying')cover=vents(1,1,126,36,3)+frame(5,37,118,63,iron);
  if(kind==='oxidizing')cover=vents(4,3,50,38,2)+window(78,0,44,92)+grate(0,49,61,46,3);
  if(kind==='painting')cover=window(0,0,128,48)+frame(8,48,112,55,iron);
  if(kind==='pigment_extracting')cover=tube(53,0,22,84,steel,24)+vents(55,1,18,80,6);
  if(kind==='pressing')cover=each(3,i=>tube(29+i*28,0,11,36,iron,28))+frame(34,29,60,60,steel);
  if(kind==='pressurised_reacting')cover=window(9,4,110,81)+each(2,i=>tube(9+i*101,18,9,60,iron,29));
  if(kind==='recycling')cover=mill(c).shredder(22,14,84,70,1);
  if(kind==='replicating')cover=frame(8,5,112,88,steel)+strap(10,48,108,8,carbon,21);
  if(kind==='rolling_mill')cover=mill(c).rollStand(32,18,64,72,0);
  if(kind==='stamping')cover=frame(30,16,68,63,iron)+connector(64,47,18,steel);
  if(kind==='washing')cover=grate(28,0,76,36,4)+mill(c).twins(7,37,114,51,'42586d')+strap(3,36,122,9,iron,22);
  if(!cover)throw Error('Missing lid '+kind);
  return plate(steel)+cover+strap(6,104,116,16,steel,20);
}
function factoryRear(c,kind) {
  const {vents,plate,frame}=parts(c);
  const {grate,window}=machine(c);
  const {tube,strap}=hard(c);
  let rear;
  if(kind==='centrifuging'||kind==='liquifying')rear=vents(0,33,128,72,4);
  if(kind==='crystallizing'||kind==='dissolving')rear=window(0,42,128,54)+each(2,i=>tube(11+i*93,53,10,32,iron,21));
  if(kind==='lathing'||kind==='rolling_mill'||kind==='stamping')rear=vents(15,29,98,76,6,carbon);
  if(kind==='oxidizing'||kind==='painting')rear=each(2,i=>vents(i*64,12,64,84,5,carbon));
  if(kind==='pigment_extracting')rear=grate(35,29,57,65,3)+strap(0,45,128,10,steel,22);
  if(kind==='planting')rear=window(6,27,116,77)+tube(18,32,9,64,iron,24)+tube(101,32,9,64,iron,24);
  if(kind==='pressing')rear=grate(34,23,60,91,3)+each(2,i=>tube(i*104,21,24,69,iron,25));
  if(kind==='pressurised_reacting')rear=window(15,12,98,64)+frame(13,78,102,30,carbon);
  if(kind==='recycling')rear=each(2,i=>window(8+i*58,10,54,91));
  if(kind==='replicating')rear=window(0,26,128,85)+each(2,i=>tube(12+i*94,28,10,80,'60b882',26))+
    each(3,i=>strap(-1,39+i*25,130,8,iron,19));
  if(kind==='washing')rear=grate(13,12,102,36,4)+window(20,43,88,65);
  if(!rear)throw Error('Missing rear '+kind);
  return plate(carbon)+rear;
}
for(const kind of operations) {
  const base='factory/'+kind+'/'+kind+'_factory_';
  const stack=['centrifuging','planting'].includes(kind);
  add(base+'bottom',c=>parts(c).plate(carbon)+parts(c).frame(17,22,94,85,steel)+
    parts(c).vents(40,3,48,23,2,carbon));
  add(base+'back',c=>{
    const body=factoryRear(c,kind);
    return kind==='planting'?occupied(c,base+'back',body):body;
  },kind==='planting'?'cutout':'opaque');
  for(const on of ['painting','pigment_extracting'].includes(kind)?[false,true]:[false]) {
    const suffix=on?'_active':'';
    add(base+'front'+suffix,c=>{
      const casing=machine(c).casework()+head(c,kind,on)+parts(c).bands(0,80,128,16,'e4bf65');
      return stack?casing:flux(c).within(casing,[[40,0,48,8]],true);
    },stack?'opaque':'cutout',on?state(base+'front',[1,2,15,10]):{});
    if(kind==='oxidizing')for(const face of ['east','west'])add(base+face,c=>sideBay(c,kind,on,face==='east'));
    else add(base+'side'+suffix,c=>sideBay(c,kind,on),'opaque',on?state(base+'side',[4,2,15,14]):{});
  }
  add(base+'top',c=>stack?factoryLid(c,kind):flux(c).within(factoryLid(c,kind),[[40,120,48,8]],true),
    stack?'opaque':'cutout');
  if(kind==='crystallizing'||kind==='dissolving')add(base+'top2',c=>flux(c).within(
    parts(c).plate(carbon)+machine(c).window(6,3,116,86)+hard(c).strap(6,104,116,16,steel,20),
    [[40,120,48,8]],true),'cutout');
  if(stack) {
    const grow=kind==='planting';
    const y=grow?8:16;
    add(base+'top_2',c=>flux(c).within(parts(c).plate(iron)+(grow?parts(c).frame(32,32,64,64,steel):
      parts(c).connector(64,64,19,carbon)),[[40,120,48,8]],true),'cutout');
    add(base+'front2',c=>occupied(c,base+'front2',parts(c).plate(iron)+parts(c).frame(0,y,128,128-y,steel)+
      parts(c).frame(27,y+24,74,110-y,light)+core(c).rectangle(40,y+32,48,106-y,'c3d3da')+
      machine(c).lens(40,y+32,48,98-y)),'translucent');
    add(base+'side2',c=>occupied(c,base+'side2',parts(c).plate(steel)+parts(c).frame(0,y,128,128-y,iron)+
      (grow?core(c).bevel(32,40,32,48,4,3,'ffd970'):hard(c).tube(41,48,30,80,carbon,31))),'cutout');
  }
}

// The crossed plant is limited to (0,0)..(8,9). Soil and its moisture state are vanilla faces.
const planter='planting_station/';
add(planter+'example_plant',c=>{
  const {polygon,shade}=core(c);
  function leaf(tip,outer,elbow,inner,spine,root,color) {
    return polygon([tip,outer,elbow,root,inner],shade(color,-52))+
      polygon([tip,outer,elbow,root,spine],color)+polygon([tip,spine,root,inner],shade(color,-22))+
      polygon([tip,spine,[root[0]+1,root[1]-8],[spine[0]-2,spine[1]-3]],shade(color,30));
  }
  return leaf([48,1],[50,25],[43,40],[27,15],[39,21],[30,67],'86b443')+
    leaf([4,18],[3,34],[14,50],[26,25],[17,33],[34,66],'689c36')+
    leaf([63,24],[58,44],[46,56],[40,30],[48,36],[28,71],'75aa35')+
    leaf([1,42],[8,59],[19,64],[20,43],[18,51],[32,72],'488528')+
    leaf([25,21],[17,42],[26,56],[38,33],[30,38],[33,72],'8abc40')+
    leaf([61,51],[52,63],[43,67],[45,49],[46,57],[29,72],'539232');
},'cutout');
for(const on of [false,true])add(planter+'light_'+(on?'on':'off'),c=>{
  const color=on?'ffda65':carbon;
  return core(c).rectangle(0,0,32,48,color)+hard(c).disk(16,16,15,on?'fff5ab':steel,8,31)+
    hard(c).strap(0,32,32,16,color,31);
},'cutout',on?state(planter+'light_off',[0,0,4,6]):{});
add(planter+'side',c=>parts(c).plate(iron)+parts(c).frame(32,32,64,64,steel)+
  parts(c).bands(0,104,128,16,'e4bf65'));
add(planter+'side2',c=>occupied(c,planter+'side2',parts(c).plate(iron)+parts(c).frame(8,8,112,120,steel)+
  parts(c).vents(43,11,42,18,2,'324765')+parts(c).frame(31,33,66,95,light)+
  core(c).rectangle(40,40,48,88,'dfedff')),'cutout');
add(planter+'top',c=>parts(c).plate(steel)+machine(c).window(29,29,70,70));
add(planter+'top2',c=>core(c).rectangle(8,8,112,112,steel)+parts(c).frame(8,8,112,112,iron)+
  parts(c).frame(24,24,80,80,steel),'cutout');
const printer='replicator/replicator_';
add(printer+'bottom',c=>parts(c).plate(enamel));
add(printer+'front',c=>parts(c).plate(enamel)+parts(c).frame(24,3,48,58,light)+
  parts(c).vents(85,9,33,46,3,light)+hard(c).strap(9,87,110,16,light,19)+
  each(2,i=>hard(c).tube(41+i*39,88,8,16,purple,26)));
add(printer+'side2',c=>parts(c).plate(enamel)+parts(c).frame(49,7,72,53,light)+
  hard(c).tube(80,24,16,24,steel,22)+parts(c).vents(12,84,103,29,2,light));
for(const kind of ['','_chemical','_fluid']) {
  const top=c=>kind==='_chemical'?parts(c).bands(31,0,12,48)+parts(c).bands(80,0,12,48):
    kind==='_fluid'?each(3,i=>hard(c).strap(4,16*i,120,16,light,26)):machine(c).grate(27,0,74,49,4);
  add(printer+'top'+kind,c=>parts(c).plate(enamel)+top(c)+parts(c).frame(32,51,52,63,light));
  add(printer+'back'+kind,c=>parts(c).plate(enamel)+top(c)+each(2,i=>hard(c).strap(i*97,48,30,16,purple,28))+
    each(2,i=>hard(c).strap(i*82,88,48,15,light,24)));
  add(printer+'side'+kind,c=>parts(c).plate(enamel)+parts(c).frame(0,0,48,48,kind?light:steel)+
    (kind?parts(c).connector(24,23,16,kind==='_chemical'?'777989':'6f9caf'):hard(c).bolt(24,23,8,iron))+
    parts(c).vents(61,10,59,43,3,light)+hard(c).strap(0,86,114,18,light,23));
}
for(const charging of [true,false])atlas('models/wireless_'+(charging?'charging':'transmission')+'_station',
  (c,p,{tube,strap,bolt},m,{bevel})=>{
    const glow=charging?teal:'ee9b77';
    return tube(0,0,2,14,'354969',25)+strap(2,0,6,3,iron,20)+bevel(14,0,6,6,1,1,iron)+
      bevel(14,6,6,6,1,1,carbon)+tube(24,0,2,10,glow,23)+tube(26,0,4,27,'49678d',29)+
      each(3,i=>strap(20,3*i,5,1,glow,19))+bevel(0,15,10,10,1,1,carbon)+
      tube(10,15,8,16,iron,21)+bolt(5,20,2,steel)+each(4,i=>strap(18,12+i*4,8,3,i===2?glow:iron,26));
  },carbon);
// Both dolls use a 64-unit skin atlas. The hat is a second shell over the face at U=40.
for(const author of [true,false])atlas('models/'+(author?'author':'modeler')+'_doll',
  (c,p,{strap},m,{rectangle,polygon,bevel})=>{
    const trim=author?'85232b':'ffac1f',suit=author?'e3e0e9':'f5f5f0',dark=author?'18161f':'182328';
    const face=author?'fff8f3':'0c1715',eye=author?'120f15':'49fd48';
    let body=rectangle(0,0,32,16,author?'ebe9f4':trim)+rectangle(8,8,8,8,face)+
      rectangle(40,8,8,8,author?'e5e4ef':trim);
    const eyeY=author?13:11;
    for(const x of [9,13])body+=bevel(x,eyeY,1.8,2,0.4,0.3,eye)+rectangle(x+0.2,eyeY+0.1,0.6,0.6,'ffffff');
    if(author)body+=polygon([[7,8],[12,8],[13,11],[10,10],[9,12],[8,11]],'651e26')+
      polygon([[14,16],[16,14],[16,16]],'ffc8c7')+rectangle(40,8,2,3,'80262e');
    else body+=strap(32,10,6,3,'70dfec',21)+strap(48,10,6,3,'4ada78',20)+bevel(56,9,6,5,1,1,'d78434');
    body+=rectangle(0,16,64,48,suit)+rectangle(0,28,16,4,trim)+rectangle(16,60,16,4,trim)+
      polygon([[20,20],[24,25],[28,20],[28,23],[24,28],[20,23]],dark)+strap(19,29,11,2,trim,24);
    for(const x of [0,16,40,48])body+=strap(x,author?38:31,13,2,trim,29);
    return body+rectangle(16,32,16,16,author?'ad4443':'c3dce1')+rectangle(39,58,6,2,trim);
  },author?'282226':'74777a');

const big='large_machine/';
const machines={
  large_antiprotonic_nucleosynthesizer:'ANTIPROTON',large_chemical_infuser:'INFUSER',
  large_electrolytic_separator:'SEPARATOR',large_gas_burning_generator:'GAS GEN',large_heat_generator:'HEAT GEN',
  large_pigment_mixer:'PIGMENT',large_rotary_condensentrator:'ROTARY',large_solar_neutron_activator:'NEUTRON',
  large_wind_generator:'WIND GEN',solar_heat_generator:'SOLAR HEAT'
};
for(const [name,title] of Object.entries(machines)) {
  for(const failed of [true,false])add(big+name+'/screen_'+(failed?'afd_text':'cmd'),c=>{
    const {text}=c.use('pilot/terminal');
    const color=failed?'f0faff':'8effb9';
    const bleed=['HEAT GEN','PIGMENT','ROTARY','SOLAR HEAT'].includes(title)?0:1;
    return core(c).rectangle(0,0,96,failed?64:64+bleed,failed?'123c92':'105331')+
      text(6,7,0.86,title,color)+text(6,24,0.85,failed?'HALTED!':'> ONLINE',color)+
      text(6,40,0.8,failed?'RESET UNIT':'> RUN_',color);
  },'cutout');
}
add(big+'screen_off',c=>core(c).rectangle(0,0,96,64,dark)+machine(c).lens(0,0,96,64),'cutout');
for(const root of ['', 'large_wind_generator/'])add(big+root+'screen_logo',c=>{
  const {polygon,rectangle}=core(c);
  const green='6fef85';
  return rectangle(0,0,96,64,'0e4b30')+hard(c).disk(48,24,21,green,9,23)+
    hard(c).disk(48,24,15,'0e4b30',9,-21)+polygon([[49,6],[38,24],[47,24],[41,43],[59,20],[50,20],[56,6]],green)+
    c.use('pilot/terminal').text(18,49,0.84,'MEKANISM',green);
},'cutout');
const badge=big+'large_electrolytic_separator/screen_icon';
const blend={frametime:5,interpolate:true};
animation(badge,4,blend,(c,i)=>core(c).rectangle(0,0,96,64,'0e4b30')+
  each(3,j=>hard(c).tube(26+17*j,10,11,32,'52f384',23))+
  each(4,j=>hard(c).strap(19+15*j,50,11,4,i===j?'aaffce':'389a66',24)),'cutout');
for(const name of ['large_chemical_infuser','large_electrolytic_separator','large_pigment_mixer']) {
  const light=big+name+'/light_';
  for(const on of [false,true])add(light+(on?'on':'off'),c=>core(c).rectangle(0,0,48,16,steel)+
    hard(c).strap(0,0,32,16,iron,22)+hard(c).strap(32,0,16,16,on?teal:dark,28),
    'cutout',on?state(light+'off',[4,0,6,2]):{});
}
const ring=big+'large_antiprotonic_nucleosynthesizer/light_';
for(const on of [false,true])add(ring+(on?'on':'off'),c=>occupied(c,ring+'off',
  c.use('surface').fill(on?'d570f4':'858084')+hard(c).strap(0,7,64,45,on?'d083fc':'adadb4',25)+
  core(c).rectangle(68,0,8,4,on?teal:dark)),'cutout',on?state(ring+'off',[0,0,10,10]):{});
const activator=big+'large_solar_neutron_activator/laser_';
add(activator+'off',c=>core(c).rectangle(0,0,16,16,teal,0),'blank');
add(activator+'on',c=>core(c).rectangle(0,0,16,16,'64ff76')+flux(c).prism(8,8,7,'70ff88'),'cutout');
add(big+'large_pigment_mixer/rod',c=>core(c).rectangle(0,32,128,32,dark)+
  each(4,i=>hard(c).tube(i*32,32,32,32,steel,28)),'cutout');

for(const [machineId,frames,w,h] of [['gas_burning_generator',2,14,4],['heat_generator',4,14,9],
  ['rotary_condensentrator',4,10,12]]) {
  const fan=big+'large_'+machineId+'/fan_';
  function draw(c,on,t) {
    const {rectangle}=core(c);
    const wide=w===14,n=wide?2:1,width=w*8,height=h*8;
    const r=Math.min(width/n,height)/2-1;
    return rectangle(0,0,width+8,height,dark)+rectangle(0,height,width,8,carbon)+
      each(n,i=>mill(c).blower(width/n*(i+0.5),height/2,r,t,on));
  }
  add(fan+'off',c=>draw(c,false,0),'cutout');
  animation(fan+'on',frames,blend,(c,i,t)=>draw(c,true,t),'cutout',state(fan+'off',[0,0,w,h]));
}
const meters=big+'large_gas_burning_generator/meters_';
function metersAt(c,on,i) {
  const angles=[-52,-25,-13,10,48,6];
  return core(c).rectangle(0,0,112,112,'6b7378')+each(4,j=>mill(c).gauge(28+56*(j%2),28+56*(j>>1),27,
    ['c3514b','0b9570','397693','c57c2d'][j],on?angles[(i+j*2)%6]:-70));
}
add(meters+'off',c=>metersAt(c,false,0),'cutout');
animation(meters+'on',6,blend,(c,i)=>metersAt(c,true,i),'cutout',state(meters+'off',[0,0,14,14]));
const coil=big+'large_heat_generator/coil_';
for(const on of [false,true])add(coil+(on?'on':'off'),c=>core(c).rectangle(0,0,56,80,enamel)+
  core(c).rectangle(56,0,56,56,enamel)+parts(c).frame(56,0,56,56,enamel)+
  each(5,i=>hard(c).strap(0,i*16,56,16,on?core(c).shade('ef9877',i*9):'dedbd9',24)),
  'cutout',on?state(coil+'off',[0,0,7,10]):{});
require('./large-sheets.cjs')({atlas,big,each});
module.exports=entries;

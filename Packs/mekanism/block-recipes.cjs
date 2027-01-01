// Mekanism 1.21.1-10.7.19.85
'use strict';
const ns='mekanism';
const entries=[];
const add=(key,draw,alpha='opaque',checks={})=>entries.push({key:'block/'+key,draw,alpha,...checks});
const parts=c=>c.use('pilot/multiblock');
const core=c=>c.use('core');
const flux=c=>c.use('pilot/flux');
const hard=c=>c.use('hardware');
const each=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
const teal='29dc9c',aqua='49bbda',red='e55555',purple='aa54c3',amber='ebad52';
const iron='77747b',steel='525159',dark='23242d',carbon='35323a',light='a4a1a5',rust='a75230';
const tiers={basic:teal,advanced:red,elite:aqua,ultimate:purple,creative:'53515a'};
function animate(key,count,animation,draw,alpha='opaque',checks={}) {
  add(key,c=>({...c.sheet(Array.from({length:count},(_,i)=>[draw(c,i)])),mcmeta:{animation}}),
    alpha,{frameCount:count,animation,...checks});
}
function linked(key,neighbors,render,options={}) {
  const {cutout=false,inside=false,proxy=false,checks={}}=options;
  const alpha=cutout?'cutout':'opaque';
  add(key,c=>({body:render(c,0),mcmeta:parts(c).metadata(ns,key,neighbors,inside,
    cutout?'CUTOUT':'SOLID',proxy)}),alpha,checks);
  entries.push({key:'ctm/'+key,draw:c=>parts(c).bank(c,render),alpha});
  if(proxy)entries.push({key:'ctm/'+key+'_full',alpha,draw:c=>({
    ...parts(c).bank(c,render,parts(c).full),mcmeta:parts(c).proxy(ns,key,neighbors)
  })});
}
const state=(other,...regions)=>({state:{other:'block/'+other,regions}});
function lamp(c,x,y,w,h,color) {
  const {shade,rectangle,polygon}=core(c);
  return rectangle(x,y,w,h,color)+polygon([[x,y],[x+w,y],[x+w*0.65,y+h*0.3],[x+w*0.1,y+h*0.5]],
    shade(color,37),0.82)+rectangle(x,y+h-2,w,2,shade(color,-29));
}
function litFrame(c,x,y,w,h,color) {
  return lamp(c,x,y,w,8,color)+lamp(c,x,y+h-8,w,8,color)+
    lamp(c,x,y+8,8,h-16,color)+lamp(c,x+w-8,y+8,8,h-16,color);
}

// Bins retain a dark uninterrupted display for RenderBin's item stack and count.
function gate(c,color,active) {
  const {bevel,rectangle}=core(c);
  const {plate}=parts(c);
  let body=plate(steel)+bevel(12,12,104,104,8,5,dark,-24);
  const h=active?25:43;
  for(const y of [19,109-h])body+=bevel(19,y,90,h,4,3,color,26);
  return body+each(5,i=>rectangle(21+18*i,16+h+(i%2?0:5),14,7,color));
}
for(const [tier,color] of Object.entries(tiers)) {
  const base='bin/'+(tier==='basic'?'':tier+'_');
  const paint={basic:'79767b',advanced:'992a2c',elite:'256d83',ultimate:'6a2e86',creative:'27242e'}[tier];
  add(base+'front',c=>core(c).rectangle(0,0,128,128,dark)+
    parts(c).frame(2,3,124,122,steel)+core(c).bevel(8,18,112,92,5,6,dark,-23));
  add('bin/'+tier+'_led',c=>lamp(c,8,24,8,80,color)+lamp(c,112,24,8,80,color),'cutout');
  for(const face of ['back','side'])add(base+face,c=>parts(c).plate(steel)+
    parts(c).vents(19,18,90,92,face==='back'?6:5,paint));
  for(const on of [false,true])add(base+'top'+(on?'_active':''),c=>gate(c,paint,on),'opaque',
    on?state(base+'top',[2,2,14,14]):{});
}
for(const on of [false,true])add('bin/bottom'+(on?'_active':''),c=>gate(c,steel,on),'opaque',
  on?state('bin/bottom',[2,2,14,14]):{});

const ores={
  fluorite:['a6e1e1','fffafc',17,'d092d8'],lead:['596077','8789ab',22],osmium:['92acc2','ecfbff',34],
  tin:['d9d1bc','fff3d8',41],uranium:['36a949','b7ef72',54]
};
for(const [name,[color,glint,seed,patina]] of Object.entries(ores)) {
  for(const deep of [false,true])add((deep?'deepslate_':'')+name+'_ore',c=>{
    const host=deep?c.tile('deepslate',{openPlanes:false,rounded:0.1}):c.tile('stone');
    return c.use('ore')({host,color,glint,seed,patina,aspect:name==='tin'?1.28:1,count:8});
  });
  if(name!=='fluorite')add('block_raw_'+name,c=>c.use('rock')({
    color,seed,depth:42,count:13,openPlanes:false,aggregate:true,variation:21
  }));
}
for(const [name,color] of Object.entries({bronze:'da905c',lead:'9caab0',osmium:'9cb6bf',
  refined_obsidian:'524465',steel:'797779',tin:'cbc6ba',uranium:'74b384'})) {
  add('block_'+name,c=>{
    if(['lead','uranium'].includes(name))return c.use('masonry')({
      color,rows:3,columns:1,joint:1,edge:5,depth:20,stagger:0,variation:6
    });
    return c.tile(name==='bronze'?'copper':'iron',{color,trim:core(c).shade(color,-28),studs:1,depth:24});
  });
}
for(const [name,color] of Object.entries({fluorite:'ceeef1',refined_glowstone:'efb928',charcoal:'171418',
  salt:'e8e4e9'}))add('block_'+name,c=>c.use('rock')({color,count:name==='charcoal'?13:18,
    depth:name==='salt'||name==='charcoal'?13:30,aggregate:name!=='salt',openPlanes:name==='salt'}));
add('resource_block',c=>parts(c).plate('dee4e4'));
for(const face of ['side','top','bottom'])add('bio_fuel_block_'+face,c=>{
  const {strap}=hard(c);
  const slats=c.use('timber')({boards:4,color:'7d572f',depth:16,knot:true});
  if(face==='side')return slats+strap(0,16,128,12,'4e3625',24)+strap(0,101,128,12,'4e3625',24);
  const compost=c.use('soil')({color:'573724',pebbles:15,count:12,depth:24});
  return slats+(face==='top'?flux(c).within(compost+c.use('ore')({host:'',color:'77702a',glint:'aaa541',
    count:9,scale:0.78,aspect:1.42}),[[11,11,106,106]]):'');
});

for(const side of ['bottom','inside','side','side_plain','side_storage','top'])add('cardboard_box_'+side,c=>{
  const {rectangle,polygon,bevel}=core(c);
  let body=rectangle(0,0,128,128,'916544')+bevel(0,0,128,128,3,6,'bf945d',20);
  if(side==='inside')return body+bevel(0,0,128,128,5,14,'8d6a49',-23);
  if(side==='top'||side==='bottom')body+=rectangle(0,62,128,4,'825b34')+
    rectangle(0,52,128,24,'e0b47b',side==='top'?0.86:0.25);
  if(side==='side')body+=polygon([[52,0],[76,0],[76,33],[70,30],[63,34],[60,31],[52,34]],'e0b47b');
  if(side==='side_storage')body+=polygon([[70,95],[94,70],[119,95],[105,95],[105,114],[83,114],[83,95]],'7c4b30')+
    each(2,i=>rectangle(15+16*i,14,8,18,'845937')+rectangle(15+16*i,36,8,6,'845937'));
  return body;
});
add('bottom',c=>parts(c).plate(carbon));
add('base/base_bottom',c=>parts(c).plate('45414a'));
add('glass',c=>core(c).rectangle(0,0,128,128,'dce7ef',48/255)+
  core(c).polygon([[11,74],[66,14],[85,11],[22,91]],'e9faff',0.19),'translucent');
add('laser',c=>core(c).rectangle(0,0,128,128,teal,140/255),'translucent');
add('lit_redstone_torch',c=>hard(c).tube(56,56,16,72,'885536',24)+
  core(c).rectangle(56,48,16,16,'7b272b')+flux(c).prism(64,56,8,'de3022'),'cutout');

// Vessel walls and connections. CTM proxies and block passes share the same per-face drawing.
const boiler=['boiler_casing','boiler_valve'];
const tank=['dynamic_tank','dynamic_valve'];
const induction=['induction_casing','induction_port'];
const sps=['sps_casing','sps_port'];
const teleport=['teleporter_frame','teleporter'];
const evaporation=['thermal_evaporation_block','thermal_evaporation_controller','thermal_evaporation_valve'];
function streaks(c,color,offset) {
  const {polygon,shade}=core(c);
  return each(5,i=>{
    const x=15+i*22,y=18+((i*7+offset*11)%18);
    return polygon([[x,8],[x+11,8],[x+5,y+5],[x+1,y-6]],shade(color,-26),0.59);
  });
}
function shell(c,mask,color,depth=8) {
  const sides=[1,2,4,8];
  return c.use('connected')({surface:'window',width:depth,trim:color,accent:core(c).shade(color,24),
    joins:sides.map(bit=>!!(mask&bit)),diagonals:sides.map(bit=>!!(mask&(bit<<4)))});
}
linked('boiler_casing',boiler,(c,m)=>parts(c).plate(iron,m)+(m&1?'':streaks(c,iron,3)),{proxy:true});
entries.push({key:'ctm/boiler_casing_full_clean',draw:c=>parts(c).bank(c,
  (_,m)=>parts(c).plate(iron,m),parts(c).full),alpha:'opaque'});
linked('dynamic_tank',tank,(c,m)=>parts(c).plate('47444c',m));
linked('dynamic_valve',tank,(c,m)=>parts(c).plate('47444c',m)+parts(c).connector(64,64,25,steel));
linked('induction_casing',induction,(c,m)=>parts(c).plate('cfcdd0',m));
linked('sps_casing',sps,(c,m)=>parts(c).plate('dadadd',m,light,15,false));
linked('pressure_disperser',[],(c,m)=>{
  const {disk}=hard(c);
  let body=core(c).rectangle(0,0,128,128,steel);
  for(let x=8;x<128;x+=16)for(let y=8;y<128;y+=16)body+=disk(x,y,5.7,carbon,7,-22,2);
  return body+shell(c,m,iron,12);
});
linked('structural_glass',[],(c,m)=>
  (m===15?flux(c).radial(core(c).rectangle(0,0,8,8,'403d43')):shell(c,m,'403d43'))+
  core(c).polygon([[16,37],[32,18],[42,16],[17,42]],'d8ebff',0.35),{cutout:true});
linked('steel_casing',[],(c,m)=>{
  const {turn,rectangle,polygon}=core(c);
  const brace=angle=>turn(angle,rectangle(53,-30,22,190,iron)+rectangle(53,-30,6,190,light)+
    polygon([[71,-30],[75,-30],[75,160],[72,160],[70,81],[67,77],[71,76]],'514e56'));
  return rectangle(0,0,128,128,dark)+brace(-45)+brace(45)+shell(c,m,iron,11);
});

function valve(c,m,type,color,radius,output,emission) {
  const {plate,connector}=parts(c);
  const {bevel}=core(c);
  const light=type==='induction'?flux(c).radial(lamp(c,56,32,16,8,color)):
    litFrame(c,64-radius,64-radius,2*radius,2*radius,color);
  if(emission)return light;
  const surface=type==='boiler'?iron:type==='sps'?'dadadd':'cfcdd0';
  const body=plate(surface,m,type==='boiler'?steel:'a7a5a7',type==='sps'?15:8,type!=='sps');
  const input=bevel(56-radius,56-radius,2*radius+16,2*radius+16,6,4,steel,-23)+
    connector(64,64,radius-5,carbon,null,output);
  return body+input+light;
}
for(const [key,name,color,r,output,group] of [
  ['boiler_valve_input','boiler',teal,32,false,boiler],
  ['boiler_valve_output_coolant','boiler',aqua,32,true,boiler],
  ['boiler_valve_output_steam','boiler',red,24,true,boiler],
  ['induction_port','induction',teal,32,false,induction],
  ['induction_port_output','induction',red,32,true,induction],
  ['sps_port','sps',teal,24,false,sps],
  ['sps_port_output','sps',red,24,true,sps]
]) {
  linked(key,group,(c,m)=>valve(c,m,name,color,r,output,false));
  add(key+'_led',c=>valve(c,0,name,color,r,output,true),'cutout');
}

const components=['cell','provider'].flatMap(kind=>Object.keys(tiers).slice(0,4).map(tier=>tier+'_induction_'+kind));
function contacts(c,provider) {
  const paired=x=>lamp(c,x,32,8,16,teal)+lamp(c,x,80,8,16,teal);
  const fingers=[40,56,64,80].map(paired).join('');
  return provider?fingers+litFrame(c,32,32,64,64,'1cb27b'):fingers+
    lamp(c,32,40,64,8,'157b55')+lamp(c,32,80,64,8,'157b55');
}
for(const tier of Object.keys(tiers).slice(0,4)) {
  const id=tier+'_induction_',color=tiers[tier];
  for(const provider of [true,false])linked(id+(provider?'provider':'cell'),components,(c,m)=>{
    const {bevel,shade}=core(c);
    const {plate}=parts(c);
    const glow=provider?litFrame(c,24,24,80,80,shade(color,83)):litFrame(c,32,48,64,32,'abffcf');
    return plate(shade(color,-37),m,shade(color,-66))+bevel(19,19,90,90,7,5,shade(color,-64),-26)+
      bevel(27,27,74,74,3,4,'103530',-17)+contacts(c,provider)+glow;
  },{inside:true});
  add(id+'provider_led',c=>litFrame(c,24,24,80,80,core(c).shade(color,83)),'cutout');
}
add('induction_cell_led',c=>litFrame(c,32,48,64,32,'abffcf'),'cutout');
add('induction_cell_glow',c=>contacts(c,false),'cutout');
add('induction_provider_glow',c=>contacts(c,true),'cutout');
add('ultimate_induction_provider_glow',c=>[40,56,64,80].map(x=>lamp(c,x,32,8,16,teal)+
  lamp(c,x,80,8,16,teal)).join(''),'cutout');

function winding(c,m,color) {
  if(m===15) {
    const trace=(x,y,w)=>lamp(c,x*8,y*8,w*8,8,color);
    return trace(10,0,1)+trace(5,1,6)+trace(5,2,1)+trace(5,3,6)+trace(10,4,1)+trace(13,4,1)+
      trace(0,5,11)+trace(12,5,4)+each(3,i=>trace(0,7+i*2,16))+
      trace(5,13,7)+trace(5,14,1)+trace(5,15,6);
  }
  const horizontal=m&2,vertical=m&1;
  const x=horizontal?0:40,y=vertical?0:32;
  const length=horizontal?128:48,count=vertical?8:4;
  let wire='';
  for(let i=0;i<count;i++) {
    wire+=lamp(c,x,y+i*16+8,length,8,color);
    if(!horizontal)wire+=lamp(c,x+(i%2?0:length-8),y+i*16,8,8,color);
  }
  return wire;
}
for(const on of [false,true])linked('superheating_element'+(on?'_on':''),[],(c,m)=>
  parts(c).plate(carbon,m,undefined,8,false)+winding(c,m,on?'f29355':'ac5a38'));
linked('superheating_element_on_led',[],(c,m)=>winding(c,m,'ff9c5e'),{cutout:true});

function portal(c,m,frame) {
  const color='26eda2';
  if(frame&&m===0)return litFrame(c,24,24,80,80,color);
  if(frame&&m===255)return '';
  let glow=frame?'':lamp(c,40,40,48,48,color)+flux(c).prism(64,64,19,'36f0aa');
  if(m===15)return glow+flux(c).radial(lamp(c,24,0,8,32,color)+lamp(c,0,24,24,8,color));
  if(m===5||m===10) {
    const lead=lamp(c,24,0,8,8,color)+lamp(c,96,0,8,8,color)+lamp(c,24,8,32,8,color)+
      lamp(c,72,8,32,8,color)+lamp(c,48,16,8,24,color)+lamp(c,72,16,8,24,color);
    const bars=frame?lamp(c,24,0,8,128,color)+lamp(c,96,0,8,128,color):lead+core(c).turn(180,lead);
    glow+=core(c).turn(m===5?0:90,bars);
  }
  return glow;
}
for(const frame of [false,true]) {
  const key='teleporter'+(frame?'_frame':'');
  linked(key,teleport,(c,m)=>parts(c).plate(carbon,m)+portal(c,m,frame),{inside:frame});
  linked(key+'_led',teleport,(c,m)=>portal(c,m,frame),{inside:true,cutout:true});
}
// The block entity supplies the frequency tint, so all frames must stay neutral.
animate('teleporter_portal',32,{frametime:2},(c,i)=>c.use('fluid')({
  color:'d7d7d7',glow:'fafafa',phase:i/32,opacity:0.89,flow:true,bubbles:0,bands:7
}),'translucent');

function collector(c,m,i) {
  const {tube}=hard(c);
  const {turn}=core(c);
  const bars=each(8,n=>tube(n*16,0,16,128,['aa5737','aa5432','ad5334','a94f2e','9e4e32','ac603e'][i],14));
  return turn(i===5?90:0,bars)+(m&1?'':streaks(c,rust,i))+shell(c,m,iron,12);
}
for(let i=0;i<6;i++)linked('thermal_evaporation_block'+(i===5?'_top':i?'_'+i:''),evaporation,
  (c,m)=>collector(c,m,i),{proxy:i<4});
linked('thermal_evaporation_controller',evaporation,(c,m)=>parts(c).plate(iron,m)+
  parts(c).frame(20,20,88,88,iron)+core(c).bevel(30,30,68,68,7,6,dark,-21));
linked('thermal_evaporation_valve',evaporation,(c,m)=>collector(c,m,0)+parts(c).frame(16,16,96,96,iron)+
  parts(c).vents(32,32,64,64,4,steel));
add('thermal_evaporation_valve_backup',c=>collector(c,0,2)+parts(c).connector(64,64,29,iron));
const meter='thermal_evaporation_controller_on_led',sweep={frametime:3,frames:[0,1,2,3,4,5,4,3,2,1]};
function readout(c,i) {
  return lamp(c,40,40+8*i,16,48-8*i,teal)+lamp(c,72,80-8*i,16,8+8*i,teal);
}
animate(meter,6,sweep,readout,'cutout');
entries.push({key:'ctm/'+meter,alpha:'cutout',animation:sweep,frameCount:6,draw:c=>({
  ...c.sheet(Array.from({length:12},(_,i)=>[readout(c,i>>1),readout(c,i>>1)])),mcmeta:{animation:sweep}
})});

// Machines and animated operating states. Objects sharing a horizontal stripe retain its exact height.
const machining=c=>c.use('pilot/machining');
const machineBase=c=>parts(c).plate(carbon)+parts(c).frame(12,12,104,104,'494751');
const sequence=n=>Array.from({length:n},(_,i)=>i);
const crusherTime={frametime:1,frames:[...sequence(12),10,7,4,1,0,0]};
const timelines={
  chemical_injection_chamber:{front:[1,{frametime:1}]},
  purification_chamber:{front:[1,{frametime:1}]},
  combiner:{front:[12,{frametime:1,frames:sequence(12)}]},
  crusher:{front:[12,crusherTime],side:[12,crusherTime]},
  dimensional_stabilizer:{top:[17,{interpolate:true,frametime:2}]},
  energized_smelter:{front:[7,{frametime:2,frames:[0,1,3,4,6,5,2,3,1,2]}]},
  enrichment_chamber:{front:[7,{frametime:3,frames:sequence(7)}]},
  precision_sawmill:{
    top:[4,{frametime:1,frames:sequence(4)}],back:[3,{frametime:1,frames:sequence(3)}],
    left:[3,{frametime:1}],right:[3,{frametime:1,frames:sequence(3)}],front:[1,{frametime:1}]
  }
};
function machine(name,face,draw,active=false,area=[0,0,16,16],alpha='opaque') {
  const key=name+'/'+face;
  add(key,c=>draw(c,false,0,0),alpha);
  if(!active)return;
  const compare=state(key,area);
  const animation=timelines[name]?.[face];
  if(!animation)return add(key+'_active',c=>draw(c,true,0,0),alpha,compare);
  const [count,order]=animation;
  compare.state.eachFrame=true;
  animate(key+'_active',count,order,(c,i)=>draw(c,true,i,i/count),alpha,compare);
}
const processes={
  chemical_injection_chamber:'injecting',purification_chamber:'purifying',crusher:'crushing',
  combiner:'combining',energized_smelter:'smelting',enrichment_chamber:'enriching',
  osmium_compressor:'compressing',precision_sawmill:'sawing'
};
for(const [name,kind] of Object.entries(processes)) {
  const gas=['injecting','purifying'].includes(kind),shaft=['compressing','sawing'].includes(kind);
  const furnace=kind==='smelting',crusher=kind==='crushing';
  machine(name,'bottom',(c,on)=>machineBase(c)+(furnace?machining(c).grate(24,90,80,38,3,on):''),
    furnace,[2,10,14,16]);
  machine(name,'front',(c,on,i,phase)=>{
    const {casework,processTool,grate}=machining(c);
    const {vents}=parts(c);
    let body=casework();
    if(gas)body+=grate(24,0,80,42,3,false)+processTool(kind,11,40,106,73,on);
    else if(shaft||furnace)body+=processTool(kind,11,13,106,53,on,phase)+grate(20,67,88,47,4,furnace&&on,phase);
    else if(kind==='combining')body+=grate(14,8,100,50,5)+processTool(kind,14,61,100,61,on,phase);
    else body+=processTool(kind,12,15,104,67,on,phase)+vents(17,84,94,23,2);
    if(on)body+=lamp(c,55,109,18,7,teal);
    return body;
  },true,[1,1,15,16]);
  for(const face of ['back','top'])machine(name,face,(c,on,i,phase)=>{
    const {casework,feed,tunnel}=machining(c);
    if(gas&&face==='back')return tunnel(['left','right'],on);
    const attachment=feed(kind,face==='top',on,phase);
    return casework()+attachment+(on?lamp(c,54,109,20,7,teal):'');
  },gas||shaft);
  const sides=furnace||crusher?['side']:['left','right'];
  for(const side of sides)machine(name,side,(c,on,i,phase)=>{
    const {casework,conveyor,tunnel,window,roller}=machining(c);
    const {vents}=parts(c);
    const {rectangle,group}=core(c);
    if(gas)return tunnel([side],on);
    let body=casework();
    if(shaft)body+=conveyor(11,20,106,56,phase)+vents(13,79,102,24,2);
    if(crusher)body+=window(12,17,104,57)+roller(51,22,26,44,phase)+
      core(c).bevel(28,72,72,20,7,3,iron)+hard(c).bolt(64,82,9,steel);
    if(furnace)body+=vents(13,15,102,56,5)+hard(c).strap(0,74,128,14,carbon,21);
    if(kind==='combining')body+=window(13,40,102,35)+hard(c).strap(0,63,128,14,steel,21);
    if(kind==='enriching')body+=group(side==='left'?'':'translate(128 0) scale(-1 1)',
      rectangle(0,55,70,16,carbon)+hard(c).tube(57,0,17,71,steel,21))+vents(15,80,98,24,2);
    return body+(on?lamp(c,60,109,12,7,teal):'');
  },gas||shaft||crusher);
}
for(const face of ['bottom','side','top'])machine('dimensional_stabilizer',face,(c,on,i)=>
  face==='bottom'?machineBase(c):machining(c).stabilizer(face==='top',on,i),face!=='bottom');
for(const face of ['front','back','left','right','top','bottom']) {
  const side=face==='left'||face==='right',bottom=face==='bottom';
  machine('fuelwood_heater',face,(c,on)=>{
    const {casework,grate}=machining(c);
    const {vents}=parts(c);
    return casework()+(side?grate(14,15,100,47,4,on)+grate(16,64,96,48,6,on):
      vents(29,0,70,128,8,on?'975336':carbon));
  },true);
  machine('formulaic_assemblicator',face,c=>{
    const {casework,window}=machining(c);
    const {frame,vents}=parts(c);
    const {bevel,turn}=core(c);
    if(bottom)return machineBase(c);
    if(face==='front')return casework()+window(12,12,104,104)+
      each(9,i=>bevel(23+i%3*28,23+Math.floor(i/3)*28,26,26,3,3,'96ddc9',23));
    if(side)return casework()+turn(face==='left'?0:180,frame(12,11,50,71)+vents(60,11,52,72,4));
    if(face==='top')return casework()+frame(21,24,86,66)+vents(26,91,76,24,2);
    return casework()+window(24,15,80,67)+parts(c).connector(64,72,23,iron);
  });
  machine('oredictionificator',face,c=>{
    if(bottom)return machineBase(c);
    const {casework,window}=machining(c);
    if(face==='top')return casework()+parts(c).vents(21,25,86,39,3);
    if(face==='front') {
      const arrow=core(c).polygon([[29,45],[73,45],[73,31],[102,52],[73,61],[29,61]],teal);
      return casework()+window(12,12,104,104)+arrow+core(c).turn(180,arrow);
    }
    return casework()+window(0,33,128,63)+each(side?6:8,i=>lamp(c,(face==='left'?5:11)+i*(side?17:14),43,8,42,teal));
  });
  for(const extractor of [true,false]) {
    const name=extractor?'pigment_extractor':'painting_machine';
    machine(name,face,(c,on)=>{
      const {casework,window,screen}=machining(c);
      if(bottom)return machineBase(c);
      if(face==='back')return flux(c).within(casework(),[[32,32,64,64]],true);
      if(face==='top')return casework()+each(extractor?3:2,i=>hard(c).tube(11+i*36,9,30,98,iron,24));
      if(!extractor&&face==='front')return casework()+screen(57,17,55,50,on)+
        window(12,15,42,93)+each(5,i=>lamp(c,20,22+16*i,26,11,on?teal:dark));
      const n=side?(extractor?1:2):3;
      return casework()+each(n,i=>window(12,14+i*30,104,30)+lamp(c,24,24+i*30,80,10,on?teal:dark));
    },side||face==='front',[1,1,15,14],face==='back'?'cutout':'opaque');
  }
}
add('personal_barrel/bottom',c=>parts(c).plate(carbon));
add('personal_barrel/side',c=>parts(c).plate(steel)+lamp(c,40,0,48,8,'85ffbf')+parts(c).frame(23,23,82,82,steel));
for(const open of [false,true])add('personal_barrel/top'+(open?'_open':''),c=>
  parts(c).plate(steel)+flux(c).radial(lamp(c,40,0,48,8,'85ffbf'))+
  (open?machining(c).window(10,10,108,108):parts(c).frame(14,14,100,100,steel)+
    lamp(c,40,75,48,12,'85ffbf')),'opaque',open?state('personal_barrel/top',[1,1,15,15]):{});

// A factory's tier lamp is a separate model part. The notch reverses at the front / top seam.
const classes=[...Object.values(processes),'infusing'];
for(const kind of classes) {
  const name='factory/'+kind+'/'+kind+'_factory_';
  for(const on of [false,true])add(name+'front'+(on?'_active':''),c=>{
    const {processTool,casework}=machining(c);
    const tool=processTool(kind,14,17,100,48,on);
    const casing=casework()+tool+parts(c).bands(0,80,128,16,'e4bf65');
    const light=on?lamp(c,50,102,28,8,teal):'';
    return flux(c).within(casing+light,[[40,0,48,8]],true);
  },'cutout',on?state(name+'front',[1,2,15,14]):{});
  add(name+'bottom',c=>machineBase(c)+parts(c).vents(27,9,74,22,2));
  if(kind!=='smelting')add(name+'back',c=>machining(c).casework()+machining(c).feed(kind,false,false,0));
  add(name+'side',c=>{
    const {vents,bands,frame}=parts(c);
    const bay=['injecting','purifying','infusing'].includes(kind)?vents(34,24,90,62,5):
      kind==='sawing'||kind==='crushing'?machining(c).rotor(77,57,36,0):frame(31,25,94,66,carbon);
    return parts(c).plate(carbon)+frame(0,0,31,128)+bay+bands(0,80,32,16,'e4bf65');
  });
  const top=c=>flux(c).within(parts(c).plate(carbon)+machining(c).feed(kind,true,false,0)+
    hard(c).strap(6,104,116,16,steel,21),[[40,120,48,8]],true);
  add(name+'top',top,'cutout');
  if(kind==='smelting')add(name+'top_plain',c=>flux(c).within(parts(c).plate(carbon)+
    hard(c).tube(52,0,24,96,steel,20),[[40,120,48,8]],true),'cutout');
}
add('factory/factory_front_back',c=>parts(c).plate(steel)+parts(c).bands(0,80,128,16,'e4bf65'));
add('factory/enriching/enriching_factory_elements',c=>core(c).rectangle(0,0,128,96,iron)+
  parts(c).frame(4,5,120,86,iron),'cutout');
add('factory/led',c=>[teal,red,aqua,purple].map((color,i)=>lamp(c,0,8*i,48,8,color)).join(''),'cutout');

// TransmitterModelConfiguration selects the side material on a straight centre, rotating it
// for the horizontal axis. The model, not the texture, decides where a junction belongs.
function conductor(c,kind,color,vertical,opaque) {
  const {rectangle,bevel,polygon,shade}=core(c);
  const {tube,strap,bolt}=hard(c);
  const {within}=flux(c);
  const base=rectangle(0,0,128,128,carbon);
  const pipe=kind==='mechanical_pipe',diversion=kind==='diversion_transporter';
  const restrictive=kind==='restrictive_transporter',large=pipe||kind.endsWith('transporter');
  const heat=kind==='thermodynamic_conductor',gas=kind==='pressurized_tube';
  if(!vertical&&!large) {
    const glyph=gas?litFrame(c,56,56,16,16,color):
      heat?each(3,i=>polygon([[51+8*i,51],[55+8*i,50],[65+8*i,64],[56+8*i,76],[54+8*i,75],
        [60+8*i,64]],color)):
      polygon([[69,46],[54,66],[63,66],[58,81],[76,59],[67,59]],color);
    return base+bevel(23,23,82,82,9,6,color,31)+bevel(42,42,44,44,5,4,dark,-22)+glyph;
  }
  let body=base,mask=[],highlights='';
  if(vertical&&large) {
    const width=diversion||restrictive?32:48;
    body+=tube(12,0,width-12,128,pipe?iron:steel,22)+tube(128-width,0,width-12,128,pipe?iron:steel,22);
    for(const x of [16,96])body+=tube(x,0,16,128,color,29);
    if(restrictive) {
      for(let y=0;y<128;y+=32) {
        body+=strap(28,y+16,72,16,steel,25);
        mask.push([32,y,64,16]);
      }
    } else mask.push([width,0,128-2*width,128]);
    if(pipe)highlights=polygon([[49,32],[64,16],[64,27],[49,46]],'bebebf',0.25)+
      polygon([[48,105],[79,74],[79,87],[48,119]],'bec1c8',0.25);
  } else if(vertical) {
    if(heat) {
      body+=tube(0,0,128,128,steel,26)+tube(56,0,16,128,color,31)+strap(-2,52,132,24,carbon,21);
      for(const x of [20,92])for(const y of [0,76])mask.push([x,y,16,52]);
    } else {
      for(const x of [24,80])body+=tube(x,0,24,128,gas?iron:steel,24);
      body+=strap(22,52,84,24,color,23);
      mask=[[48,0,32,52],[48,76,32,52]];
      if(gas)highlights=rectangle(48,28,16,24,'b9c7d0',0.25)+rectangle(48,76,16,24,'b9c7d0',0.25)+
        rectangle(64,100,16,28,'b9c7d0',0.25);
    }
  } else {
    body+=bevel(15,15,98,98,8,5,pipe?iron:color,24)+bevel(26,26,76,76,5,5,steel,-24);
    if(pipe)body+=flux(c).radial(bolt(23,23,9,color));
    if(diversion)body+=rectangle(64,32,16,16,'f4f5fb')+rectangle(80,48,16,16,'f4f5fb');
    if(restrictive) {
      for(let y=0;y<4;y++)for(let x=0;x<4;x++)if((x+y)%2)mask.push([32+16*x,32+16*y,16,16]);
    } else if(diversion)mask=[[32,32,32,16],[80,32,16,16],[32,48,48,16],[32,64,64,32]];
    else mask=[[32,32,64,64]];
    if(pipe)highlights=flux(c).radial(rectangle(48,32,16,16,'b9c7d0',0.25));
  }
  if(opaque)return body+within(rectangle(0,0,128,128,'67656b')+
    polygon([[0,103],[103,0],[128,0],[0,128]],'45444b',0.55),mask);
  return within(body,mask,true)+highlights;
}
const multipart='models/multipart/';
for(const opaque of [true,false])for(const vertical of [true,false]) {
  const base=multipart+(opaque?'opaque/':''),suffix=vertical?'_vertical':'';
  const alpha=opaque?'opaque':'cutout';
  for(const tier of Object.keys(tiers).slice(0,4)) {
    for(const kind of ['mechanical_pipe','logistical_transporter','universal_cable',
      'pressurized_tube','thermodynamic_conductor']) {
      const large=['mechanical_pipe','logistical_transporter'].includes(kind);
      if(opaque&&!vertical&&!large)continue;
      add(base+tier+'_'+kind+suffix,c=>conductor(c,kind,tiers[tier],vertical,opaque),
        !large&&!vertical?'opaque':alpha);
    }
  }
  for(const kind of ['diversion','restrictive'])add(base+kind+'_transporter'+suffix,c=>
    conductor(c,kind+'_transporter',kind==='diversion'?amber:steel,vertical,opaque),alpha);
  add(base+'logistical_transporter'+suffix+'_glass_colored',c=>{
    const {rectangle,polygon}=core(c);
    const insert=rectangle(0,0,128,128,opaque?'747474':'bababa')+
      polygon([[0,91],[91,0],[112,0],[0,112]],'ffffff',0.13);
    return c.use('surface').compose({body:flux(c).within(insert,vertical?[[48,0,32,128]]:[[32,32,64,64]]),
      opacity:opaque?1:128/255});
  },opaque?'cutout':'translucent');
}

// The configurator multiplies neutral symbols by the selected side colour.
const glyphs={
  chemicals_overlay:'M64 13L115 104L106 112H21L12 104ZM57 45V78H70V45ZM57 86V98H70V86Z',
  energy_overlay:'M49 24H105L71 55H93L33 109L51 70H21Z',
  fluids_overlay:'M64 12L99 73L94 93L72 111H54L32 94L26 76ZM46 68L41 78L55 95L50 81L59 58Z',
  heat_overlay:'M46 96L41 76L58 50L61 64L77 44L87 65L74 57L61 80L77 70L92 80L81 96L66 104Z'+
    'M55 45L53 34L70 19L64 31L76 35Z',
  infuse_types_overlay:'M32 24H98V40H66V50H86V59H66V69H90V78H71V94L61 105H46L33 94ZM43 37V72H49V37Z',
  items_overlay:'M24 31H104V96H24ZM30 55V63H54V74H74V63H98V55Z',
  pigments_overlay:'M24 30H104V44H24ZM31 51H96V101H31ZM43 60V82L51 78V60Z',
  slurries_overlay:'M21 83L38 54L51 67L74 21L83 57L107 74L100 94L76 105H43ZM43 77L57 81L82 73L75 86H49Z'
};
for(const [key,path] of Object.entries(glyphs))add('overlay/'+key,c=>c.use('surface').fill('aaaaaa')+
  '<path d="'+path+'" fill="#181818" fill-rule="evenodd"/>');
add('overlay/overlay_white',c=>c.use('surface').fill('ffffff'));

// These disjoint rectangles record only the occupied UV islands of the pinned source sprites.
// They cannot select any shapes, colours or material inside a machine.
const coverage=require('./uv-coverage.json');
function islands(c,key,body) {
  const limits=coverage[key];
  if(!limits)throw Error('No model coverage for '+key);
  return Object.entries(limits).map(([opacity,areas])=>c.use('surface').compose({
    opacity:Number(opacity)/255,body:flux(c).within(body.replace(/id="/g,'id="island'+opacity+'_')
      .replace(/url\(#/g,'url(#island'+opacity+'_'),areas)
  })).join('');
}
machine('pigment_mixer','base',(c,on)=>{
  const {frame}=parts(c);
  const shell=c.use('surface').fill(steel)+each(4,i=>frame(i%2*64,(i>>1)*64,64,64,iron));
  const strip=lamp(c,14,5,36,6,on?teal:dark)+lamp(c,14,69,36,6,on?teal:dark);
  return flux(c).within(shell+strip,[[80,16,32,32]],true);
},true,[1,0,7,10],'cutout');
add('pigment_mixer/details',c=>islands(c,'pigment_mixer/details',c.use('surface').fill(steel)+
  parts(c).frame(0,0,64,64,iron)+parts(c).connector(32,31,18,steel)+
  hard(c).tube(84,28,24,56,iron,25)+parts(c).vents(0,65,48,61,4)+parts(c).vents(64,0,59,32,3)),'cutout');

// The drive array supplies the drives at runtime. Its status LEDs sample 1, 4, 7 and 13 on row 1.
add('qio_drive_array/drive_led',c=>['51da99','e6b652','ec4a3d','333339','ffffff'].map((color,i)=>
  core(c).rectangle(i*24,0,24,24,color)).join(''),'cutout');
for(const face of ['front','side','back','top','bottom'])add('qio_drive_array/'+face,c=>{
  const {plate,vents}=parts(c);
  let body=plate('b7b1b3');
  if(face==='top')return body+each(5,i=>lamp(c,27+16*i,21,8,86,'68edda'));
  if(face==='front')return body+machining(c).window(13,18,102,51)+each(2,i=>lamp(c,64,79+16*i,38,6,steel));
  if(face==='back')return body+vents(8,28,112,30,3)+vents(8,73,112,30,3);
  if(face==='side') {
    body+=vents(0,21,77,38,3)+vents(0,68,77,39,3)+each(5,i=>lamp(c,87,24+16*i,20,8,teal));
    return flux(c).within(body,[[8,32,8,8],[8,80,8,8]],true);
  }
  return body;
},face==='side'?'cutout':'opaque');
add('qio_drive_array/rack_glass',c=>core(c).rectangle(0,0,128,56,'ccccd0',0.4)+
  core(c).rectangle(0,56,128,72,light)+each(6,i=>hard(c).tube(8+i*20,56,9,53,steel,22)),'translucent');
// Baked, composite and block entity sheets. Place individual faces on each atlas. The source alpha
// only clips unused regions and translucent windows. All of the material comes from the shared tools.
function model(key,draw,mask=key,base=steel,checks={}) {
  const alpha=!coverage[mask]?'opaque':Object.keys(coverage[mask]).some(a=>a!=='255')?'translucent':'cutout';
  add('models/'+key,c=>{
    const body=c.use('surface').fill(base)+draw(c,parts(c),hard(c),machining(c),core(c),flux(c));
    return coverage[mask]?islands(c,mask,body):body;
  },alpha,checks);
}

const anti='antiprotonic_nucleosynthesizer_';
const enamel='cecdd3';
model(anti+'bottom',(c,{plate})=>plate(enamel));
model(anti+'back',(c,{vents},{strap})=>vents(7,16,46,48,3,light)+vents(76,16,46,48,3,light)+
  each(2,i=>lamp(c,16+i*72,22,30,7,'6fb181')+lamp(c,16+i*72,48,30,7,'6fb181'))+
  strap(0,79,128,16,light,24)+strap(0,106,128,16,enamel,18),null,enamel);
model(anti+'elements',(c,{frame},{strap,bolt})=>frame(0,0,40,56,iron)+bolt(20,26,8,steel)+
  strap(64,0,64,16,light,20)+bolt(108,20,4,dark));
model(anti+'front',(c,{frame},{strap})=>frame(17,4,94,74,enamel)+frame(32,14,64,52,light)+
  strap(0,86,128,17,light,24)+strap(0,106,128,18,enamel,24),null,enamel);
model(anti+'side',(c,{vents},{strap})=>vents(8,14,24,47,3,light)+vents(50,12,65,51,3,enamel)+
  strap(0,86,128,17,light,24)+strap(0,106,128,18,enamel,24),null,enamel);
model(anti+'top',(c,{frame})=>frame(5,7,118,115,enamel)+frame(32,37,64,76,light));
model('chargepad',(c,{plate})=>plate(dark)+islands(c,'chargepad_led',litFrame(c,16,16,96,96,teal)));
model('chargepad_elements',(c,{frame},{tube})=>tube(37,20,14,38,teal,21)+frame(79,24,49,49,dark)+
  tube(32,66,24,62,carbon,22));
model('chargepad_led',c=>litFrame(c,16,16,96,96,teal));
model('chemical_crystallizer',(c,{frame,connector})=>frame(0,0,64,64,iron)+frame(64,0,64,64,dark)+
  frame(0,64,64,64,light)+frame(64,64,64,64,carbon)+connector(32,96,16,iron));
model('chemical_crystallizer_elements1',(c,{frame},{strap},{lens},{rectangle})=>
  frame(0,0,128,40,iron)+rectangle(8,40,112,32,'9ec3cc')+lens(8,40,112,32)+
  strap(0,72,128,16,iron,22)+frame(0,88,128,40,carbon));
model('chemical_crystallizer_elements2',(c,{frame},{strap,tube})=>frame(0,0,80,80,iron)+
  tube(88,0,16,32,carbon,23)+strap(0,96,128,17,steel,24)+strap(0,113,128,15,iron,20));
model('chemical_dissolution_chamber_1',(c,{frame,vents},{strap,bolt})=>frame(0,0,64,64,light)+
  frame(64,0,64,64,iron)+each(9,i=>bolt(76+i%3*16,13+Math.floor(i/3)*15,6,steel))+
  vents(0,64,64,28,2)+vents(64,64,64,28,2)+strap(0,92,128,36,light,26));
model('chemical_dissolution_chamber_2',(c,{frame,connector},{tube})=>frame(0,0,64,64)+
  frame(64,0,64,64,light)+connector(96,32,17,iron)+each(3,i=>tube(6+18*i,64,13,64,iron,28))+
  frame(64,64,64,64,carbon));
model('chemical_infuser',(c,{frame,vents},{strap,bolt})=>frame(0,0,64,64,carbon)+frame(64,0,64,64,steel)+
  strap(0,66,56,13,iron,22)+frame(0,81,28,32,iron)+bolt(13,96,6,steel)+vents(80,65,48,56,4,light));
model('chemical_oxidizer',(c,{frame,vents})=>frame(0,0,64,64,carbon)+frame(64,0,64,64,iron)+
  vents(0,64,64,48,4)+frame(64,64,64,64,light));
model('chemical_oxidizer_elements',(c,{vents},{tube})=>tube(0,0,16,32,carbon,18)+
  vents(20,40,24,88,8)+vents(46,16,34,112,9)+vents(80,16,22,112,10)+tube(105,16,22,112,iron,28));
model('chemical_tank',(c,{frame,bands},{strap,disk,bolt})=>frame(0,0,40,40,light)+frame(40,0,40,40,iron)+
  frame(84,4,32,32,enamel)+strap(0,40,80,47,light,23)+bands(0,64,80,10)+disk(20,108,14,'996549',8,-20)+
  bolt(98,62,9,light)+bolt(98,101,9,light));
for(const [tier,color] of Object.entries(tiers))model('chemical_tank_'+tier+'_valve',(c,p,{strap,disk,bolt})=>
  disk(24,24,22,color,7,24)+bolt(24,24,10,color)+disk(72,24,22,color,7,-21)+strap(0,48,48,16,color,26),
  'chemical_tank_valve',color);
model('chemical_washer',(c,{frame,connector},{strap})=>frame(0,0,64,64,carbon)+frame(64,0,64,64,steel)+
  strap(0,66,57,10,iron,23)+connector(96,94,28,steel));
model('chemical_washer_elements',(c,{frame,vents},{strap,bolt})=>strap(0,24,64,20,iron,21)+
  each(3,i=>bolt(26+14*i,34,4,steel))+vents(0,48,64,40,3)+frame(0,88,64,40,light)+
  vents(64,48,30,80,6)+frame(96,56,28,72,iron));
model('digital_miner',(c,{frame,vents,bands})=>vents(0,0,64,23,2)+frame(0,25,64,52,iron)+
  bands(0,76,64,7)+frame(0,84,64,24,dark)+frame(64,0,24,58)+vents(88,0,30,38,3)+
  bands(64,46,24,7)+bands(88,38,30,7)+frame(77,68,38,29,iron)+frame(64,98,64,30,carbon));
model('digital_miner_elements1',(c,{frame,vents},{tube})=>frame(0,0,56,40,carbon)+frame(56,0,64,40,steel)+
  vents(0,48,47,24,2)+vents(0,72,40,48,3)+tube(98,40,20,80,'394e68',24));
model('digital_miner_elements2',(c,{vents},{tube,strap})=>tube(0,0,32,128,iron,23)+
  tube(32,16,16,112,steel,22)+tube(48,16,32,112,iron,22)+strap(96,30,32,18,light,20)+vents(88,72,40,56,4));
for(const mode of ['afd_sad','afd_text','blank','cmd','hello','may4th'])add('models/digital_miner_screen_'+mode,c=>{
  const {text}=c.use('pilot/terminal');
  const {rectangle,polygon}=core(c);
  const alert=mode.startsWith('afd');
  const height=mode==='afd_sad'?66:mode==='cmd'?65:64;
  const color=alert?'effcff':'8fffb1';
  const line=(y,s,words)=>text(6,y,s,words,color);
  const display=rectangle(0,0,96,height,alert?'113a98':'0f5339');
  if(mode==='afd_sad')return display+line(14,1.4,' X  X')+
    polygon([[27,52],[36,42],[57,42],[69,52],[55,47],[38,47]],color);
  if(mode==='afd_text')return display+line(8,0.9,'DIGI MINER')+line(29,1.1,'HALTED!')+line(47,0.8,'RESET UNIT');
  if(mode==='cmd')return display+line(5,0.75,'> MINER')+line(18,0.75,'> SCAN')+line(31,0.75,'> ORE FOUND')+
    line(44,0.75,'> READY_');
  if(mode==='hello')return display+line(9,1,'>')+line(27,0.8,'HELLO THERE');
  if(mode==='may4th')return display+line(12,0.94,'GENERAL')+line(31,0.94,'KENOBI!');
  return display;
},'cutout');
model('electric_pump',(c,{connector,vents},{tube})=>connector(16,16,15,iron)+vents(0,32,32,44,4)+
  vents(32,32,32,44,4,'344766')+tube(64,0,24,64,light,26)+connector(16,92,15,steel));
model('electrolytic_separator',(c,{frame,vents,connector})=>frame(0,0,64,64)+vents(64,0,64,50,5)+
  vents(0,64,64,64,5)+frame(68,56,28,58,carbon)+connector(112,110,15,iron));
model('electrolytic_separator_parts',(c,{frame},{tube,bolt})=>frame(0,0,56,80)+tube(16,48,24,32,carbon,26)+
  frame(56,0,56,80)+each(4,i=>bolt(72+i%2*20,22+(i>>1)*24,7,iron)));
add('energy_cube_particle',c=>parts(c).plate(steel)+flux(c).radial(core(c).turn(45,hard(c).strap(56,4,16,60,iron,26))));
model('energy_cube',(c,{frame},{tube})=>frame(0,0,80,48,carbon)+each(4,i=>tube(24*i,48,24,80,steel,24))+
  each(3,i=>lamp(c,112,32+24*i,8,8,'eeeeee')));
for(const [tier,color] of Object.entries(tiers))add('models/energy_cube_'+tier+'_corner',c=>
  lamp(c,8,8,8,8,color)+lamp(c,8,32,8,8,color)+lamp(c,32,8,8,8,color),'cutout');
model('fluid_tank',(c,{frame},{tube,strap})=>tube(16,0,16,128,iron,20)+tube(96,0,16,128,iron,20)+
  strap(16,0,96,16,iron,22)+strap(16,112,96,16,iron,22));
for(const on of [true,false])model('fluid_tank_side_'+(on?'on':'off'),c=>
  each(7,i=>lamp(c,30,16+16*i,66,8,on?'eeeeee':'959595')),undefined,'909090',
  on?state('models/fluid_tank_side_off',[3,1,13,16]):{});
model('fluid_tank_top',(c,{frame,connector})=>frame(16,16,96,96,iron)+connector(64,64,23,carbon));
model('fluidic_plenisher',(c,{frame,vents,connector},{tube})=>frame(0,0,40,40,carbon)+vents(42,0,20,32,3,'394b6f')+
  frame(0,48,64,32,iron)+vents(0,80,38,45,4)+vents(42,80,36,45,4,'354864')+connector(94,101,19,steel));
model('industrial_alarm',(c,p,{tube,strap})=>each(4,i=>tube(16*i,0,16,36,'b12120',24))+
  tube(64,0,32,20,'ed962c',41)+strap(0,36,96,28,light,24));
model('isotopic_centrifuge',(c,{frame,bands},{tube})=>frame(0,0,40,80,light)+tube(12,20,16,44,'d6dce8',23)+
  bands(0,78,40,10)+frame(40,0,40,50,enamel)+frame(80,0,48,48,iron)+frame(48,48,80,80,steel));
model('laser',(c,{connector},{tube,strap})=>tube(36,0,8,36,red,32)+strap(0,32,32,8,iron,21)+
  connector(12,52,11,steel)+strap(28,41,56,26,steel,24)+tube(64,9,18,59,carbon,20));
model('laser_device_frame',(c,{frame})=>frame(8,8,112,112,carbon));
for(const device of ['amplifier','tractor_beam'])for(const full of [true,false]) {
  const mode=full?'full':'empty';
  model('laser_'+device+'_side_'+mode,(c,{frame},{disk})=>frame(24,24,80,80,dark)+
    (device==='tractor_beam'?litFrame(c,39,39,50,50,'38db74'):'')+
    (full?disk(64,64,19,'9a1511',7,28)+flux(c).prism(64,64,14,'e32616'):''),
  'laser_amplifier_side_'+mode,carbon);
}
model('leds',c=>lamp(c,0,0,16,16,'53dd81')+lamp(c,16,0,16,16,'5d735a')+lamp(c,80,0,48,48,'ebebeb'));
model('logistical_sorter',(c,{frame,vents},{tube,strap})=>frame(0,0,32,36,dark)+vents(0,40,30,22,2)+
  frame(35,16,45,51)+strap(80,0,48,25,iron,22)+frame(80,27,48,47,dark)+frame(0,72,52,56)+
  tube(53,72,75,56,steel,20));
model('metallurgic_infuser',(c,{frame,vents})=>vents(2,2,35,50,4)+lamp(c,8,29,20,5,'83c586')+
  vents(39,2,25,50,4,'32445c')+frame(64,0,64,32,iron)+frame(64,32,64,32,light)+
  vents(0,64,64,48,3)+frame(64,64,64,64,iron));
model('metallurgic_infuser_elements',(c,{frame,vents},h,{window})=>vents(0,0,64,60,3,iron)+
  frame(64,0,64,64,iron)+window(76,14,40,41)+frame(0,64,64,64,carbon));
model('modification_station',(c,{frame,vents,bands},{strap})=>frame(0,0,28,16,carbon)+vents(0,18,26,23,2)+
  strap(0,34,128,16,light,26)+vents(28,49,98,17,1)+bands(0,58,125,7)+bands(0,77,64,7)+
  frame(64,64,31,31,carbon)+frame(0,96,64,32,steel)+frame(64,96,64,32,carbon));

// PersonalChest uses ModelLayers.CHEST. The latch, lid, base and the two narrow strips unwrap separately.
model('personal_chest',(c,{frame},{bolt,strap})=>bolt(6,6,5,light)+frame(28,0,28,28,carbon)+
  frame(56,0,28,28,steel)+litFrame(c,61,5,18,18,teal)+frame(28,38,28,28)+frame(56,38,28,28,carbon)+
  each(4,i=>strap(28*i,28,28,10,iron,24)+frame(28*i,66,28,20,steel)));
model('ports',(c,{connector,frame})=>frame(0,0,64,64,iron)+connector(32,32,15,carbon)+frame(64,0,64,64,carbon)+
  frame(0,64,64,64,dark));
model('ports_large',(c,{connector,frame})=>frame(0,0,40,40,iron)+connector(20,20,11,carbon)+
  frame(0,40,40,44,carbon)+frame(0,84,40,44,steel));
for(const large of [true,false])model(large?'ports_large_led':'ports_led',(c,p,h,m,{shade,rectangle})=>{
  const pitch=large?40:64;
  return [amber,'c88263',aqua,'5acc82'].map((color,i)=>{
    const x=i%2*pitch,y=(i>>1)*pitch;
    return rectangle(x,y,pitch,pitch,color)+rectangle(x,y,pitch,8,shade(color,26));
  }).join('');
});
model('pressurized_reaction_chamber',(c,{frame,vents})=>frame(0,0,64,64,iron)+
  vents(64,16,24,48,5,carbon)+frame(88,16,40,48,light)+frame(0,64,64,64,iron)+frame(64,64,64,64,steel));
model('pressurized_reaction_chamber_elements',(c,{frame},{tube},m,{bevel})=>frame(0,4,40,52,light)+
  tube(0,56,25,64,carbon,24)+tube(25,56,39,64,steel,22)+frame(55,0,53,56,enamel)+
  bevel(60,23,31,21,3,3,dark,-24)+lamp(c,65,28,21,10,'88cfaf'));
model('qio_bus',(c,{connector,frame})=>frame(0,0,64,64,carbon)+frame(0,64,64,64,dark)+
  connector(84,38,19,iron)+lamp(c,72,32,16,16,'ffffff')+litFrame(c,64,72,48,48,'eeeeee')+
  lamp(c,120,24,8,26,'ffffff'));
model('qio_dashboard',(c,{frame},h,{window})=>frame(0,0,112,112,carbon)+window(6,6,100,100)+
  lamp(c,112,0,8,8,'ffffff')+lamp(c,120,0,8,8,dark));
model('qio_dashboard_screen_led',(c,p,h,m,{rectangle})=>rectangle(8,8,96,96,'bcbcbc')+
  each(8,i=>each(7,j=>rectangle(12+10*i,13+10*j,8,8,(i+j)%2?'fafafa':'dedede')))+
  rectangle(94,12,5,87,'ffffff')+each(4,i=>rectangle(12+20*i,87,12,9,'ffffff')));
model('quantum_entangloporter',(c,p,{bolt,strap})=>bolt(12,12,8,iron)+
  each(3,i=>strap(24,10+31*i,104,20,i===1?light:iron,24)));
model('radioactive_waste_barrel',(c,p,{strap,disk},m,{rectangle,turn},f)=>{
  const warning=rectangle(0,0,48,64,'c58c23')+strap(0,3,48,9,'f6c453',31)+strap(0,52,48,9,'e8b035',28);
  const icon=f.radial(core(c).polygon([[60,59],[57,50],[70,50],[67,59]],'4e3422'),3)+disk(64,64,4,'4e3422',6);
  return core(c).move(8,0,warning)+core(c).move(72,64,warning)+core(c).move(-32,-32,icon)+
    disk(32,96,22,dark,9,22);
});
model('resistive_heater_bottom',c=>machineBase(c));
model('resistive_heater_led',(c,p,{strap})=>each(5,i=>strap(0,i*16,80,16,'fbb796',36)));
for(const side of [true,false])model('resistive_heater_sides'+(side?'':'_2'),(c,{vents},{strap})=>
  (side?vents(24,0,80,72,5,light):vents(8,4,112,63,4,iron))+strap(0,78,128,36,steel,27));
model('resistive_heater_top',(c,{vents},{tube})=>tube(0,0,24,128,iron,26)+tube(104,0,24,128,iron,26)+
  vents(24,0,80,128,8,'989497'));
model('rotary_condensentrator',(c,{frame,connector,vents})=>frame(0,0,64,64,light)+
  connector(96,32,28,steel)+vents(0,64,56,32,2)+vents(0,96,56,32,2)+frame(90,88,36,38,carbon));
model('security_desk_base',(c,{frame,bands},{strap})=>frame(0,0,64,64,light)+frame(64,0,64,64,iron)+
  strap(0,64,64,28,iron,21)+bands(64,72,64,18));
model('security_desk_leds',c=>core(c).rectangle(0,0,96,64,'195235')+
  c.use('pilot/terminal').text(8,9,1.4,'>_','7fec99'));
model('security_desk_monitor',(c,{frame},{tube},m)=>m.window(0,20,56,40)+frame(58,20,62,40,steel)+
  frame(64,64,64,64,carbon)+tube(4,72,16,28,carbon,26)+frame(4,104,48,24,steel));
model('seismic_vibrator_1',(c,{frame,vents})=>frame(0,0,64,64,iron)+vents(24,14,20,49,4,'374966')+
  frame(64,0,64,64,carbon)+frame(0,64,64,28,iron)+frame(64,64,64,64,steel));
model('seismic_vibrator_2',(c,{frame,vents},{tube})=>frame(4,0,32,32,carbon)+tube(0,32,36,44,steel,28)+
  tube(58,61,20,54,iron,23)+vents(88,28,40,100,8,'30405a')+vents(12,89,44,39,3));
model('solar_neutron_activator1',(c,{frame,vents},{tube})=>frame(0,0,64,64,iron)+tube(20,0,24,72,carbon,26)+
  vents(76,0,20,32,3,'273749')+frame(0,64,64,36,iron)+vents(64,40,64,60,4,steel)+tube(96,31,12,85,dark,18));
model('solar_neutron_activator2',(c,{panel,vents},{tube})=>panel(0,0,64,64,5,5)+vents(0,64,64,64,5,carbon)+
  tube(72,0,20,64,steel,23)+vents(72,68,40,60,5,'34435e'));
model('supercharged_coil',(c,{frame},{tube,strap})=>each(3,i=>strap(0,64+i*16,64,16,rust,30))+
  tube(120,0,8,64,rust,24)+frame(64,0,56,56,carbon)+tube(80,57,21,62,dark,25));

// The rotating blades and the paste volume are separate; the glass belongs to this shell alone.
add('nutritional_liquifier',c=>{
  const {frame}=parts(c);
  const {rectangle,polygon}=core(c);
  const base=c.use('surface').fill(steel)+frame(0,0,64,64,iron)+frame(64,0,64,64,iron)+
    frame(64,64,64,64,carbon)+hard(c).disk(95,32,24,light,10,-28)+lamp(c,9,109,5,9,'64da88');
  return flux(c).within(base,[[4,72,56,32]],true)+rectangle(4,72,56,32,'c1dde0',0.17)+
    polygon([[8,85],[18,76],[23,76],[11,90]],'eeffff')+polygon([[43,99],[55,90],[53,96]],'eeffff');
},'translucent');
module.exports=entries;

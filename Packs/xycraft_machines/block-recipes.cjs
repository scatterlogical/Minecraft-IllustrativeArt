'use strict';
const recipes=[];
function add(name,alpha,draw) {
  recipes.push({key:'block/'+name,alpha,composition:true,draw:ctx=>draw(ctx.use('xycraft')(ctx))});
}
const cut=(name,draw)=>add(name,'cutout',draw);
const solid=(name,draw)=>add(name,'opaque',draw);
function pair(name,alpha,draw,sizes) {
  for(const single of [false,true])add('connected/'+name+(single?'_single':''),alpha,k=>
    k.matrix(single,state=>draw(k,state),sizes));
}
const silver='c6d3d0',gold='c7a24b',copper='aa5235',steel='576e79',bronze='917958',rim='17161c';
const square=(k,x,y,w,c,d=16)=>k.r(x,y,w,w,c)+k.plate(x,y,w,w,c,Math.min(w/9,7),d);
const ring=(k,x,y,w,t,color)=>k.hole(square(k,x,y,w,color),k.box(x+t,y+t,w-2*t,w-2*t));
const board=(k,tiles)=>k.sheet([[tiles[0],tiles[1]],[tiles[2],tiles[3]]]);
function play(k,count,duration,draw,interpolate=false) {
  const animation={frametime:duration};
  if(interpolate)animation.interpolate=true;
  return {...k.sheet(Array.from({length:count},(_,n)=>[draw(n/count,n)])),mcmeta:{animation}};
}
function socket(k,x,y,size,color) {
  const u=x+size/2,v=y+size/2;
  return square(k,x,y,size,color,26)+k.disk(u,v,size*0.43,k.shade(color,-24),8,-28)+
    k.disk(u,v,size*0.32,'1d1920',8,-18)+k.disk(u,v,size*0.24,'0c0b11',8,7);
}
function strut(k,x,y,w,h,color) {
  return k.tube(x,y,w,h,color,19)+k.strap(x,y,w,h*0.13,k.shade(color,-4),24)+
    k.strap(x,y+h*0.85,w,h*0.15,k.shade(color,-6),24);
}
const texture=(k,color)=>k.use('rock')({color,depth:7,count:10});
const casing=(k,color=k.kivi)=>texture(k,color)+k.joint(0,'17161b',11,'4d4951',12);
const hatch=(k,color='333037')=>casing(k)+k.plate(17,17,94,94,color,7,17);
const metal=(k,color)=>k.fill(color)+k.gleam(8,30,0.14)+k.gleam(50,10,0.08);

// Slot contracts for the two live connected bindings and the earlier, unbound
// machines. A hidden machine face still exposes the same substrate at its centre.
function voidFace(k,i) {
  const cut=k.box(58,58,12,12)+k.repeat(4,j=>k.outline([[37,37],[53,37],[53,42],[43,42],[43,52],[37,52]]
    .map(([u,v])=>[[u,v],[128-v,u],[128-u,128-v],[v,128-u]][j])));
  return k.hole(texture(k,k.kivi)+k.disk(64,64,43,'302d36',8,-20)+
    k.disk(64,64,24,'1d1b25',8,16)+k.joint(i,rim,12,'343137',14),cut);
}
pair('fluid_void','cutout',voidFace);
pair('machine_base','opaque',(k,i)=>texture(k,k.kivi)+k.joint(i,'bbbfc1',8,'ebeeed'));
function oldFrame(k,i,open) {
  const face=texture(k,k.kivi)+k.plate(38,38,52,52,'3f3d42',6,-23)+
    k.joint(i,'46444a',18,'242529',20)+k.joint(i,'d5d6d7',10,'ffffff');
  return open?k.hole(face,k.box(45,45,38,38)):face;
}
pair('machine_infused','cutout',(k,i)=>oldFrame(k,i,true));
for(const single of [false,true])solid('connected/machine_base'+(single?'_single':'')+'_old',k=>
  k.matrix(single,i=>oldFrame(k,i,false)));
solid('machine_base',k=>k.matrix(false,i=>texture(k,k.kivi)+k.joint(i,rim,5,'35313a',11)));
cut('basic_machine',k=>oldFrame(k,0,true));
const levels=['','double','triple','quadruple','quintuple','hextuple','septuple','octuple','nonuple',
  'decuple','undecuple','duodecuple','tredecuple','quattuordecuple','quindecuple'];
function rubble(k,level) {
  return k.use('rock')({seed:51,color:k.shade('817d7e',-level),aggregate:true,count:17+2*level,
    variation:34,depth:28,gap:0.095-0.003*level,rounded:0.16-level*0.006});
}
solid('compressed_cobblestone',k=>k.atlas(rubble(k,0),256));
for(const [tier,name] of levels.entries()) {
  pair('compressed_cobblestone'+(name?'_'+name:''),'opaque',k=>rubble(k,tier));
}
solid('hardened_gravel',k=>k.use('rock')({aggregate:true,count:29,color:'827776',depth:19,variation:37,gap:0.09}));
for(const red of [false,true])solid('hardened_'+(red?'red_':'')+'sand',k=>
  k.use('rock')({count:17,stretch:1.3,color:red?'b56127':'ddd1ab',depth:10,variation:12}));

// All coloured and white liquids are individual resources selected by
// FluidContentRegistrationBuilder. Keep the white carrier materials neutral.
function liquid(k,color,glow,flow,phase=0,depth=12,bubbles=3,bands=4,opacity=1) {
  return k.use('fluid')({color,glow,phase,flow,bands,bubbles,bend:0.69,depth,opacity});
}
const white=['batter','bio_fuel','cooking_oil','coolant','crude_oil','cryo_coolant','fuel','heavy_oil_residue',
  'liquid_dye','salt_water','shaken_milk','super_heated_ore'];
for(const flow of [false,true]) {
  const name=id=>'fluids/'+id+(flow?'_flowing':'');
  for(const id of white)solid(name(id),k=>liquid(k,'fbfbfb','ffffff',flow,0,6,0,4));
  solid(name('steam'),k=>k.atlas(liquid(k,'afb1b3','bfc2c3',flow,0,9,0),256));
  solid(name('nitrogen'),k=>liquid(k,'1e707d','318a98',flow,0,17,0));
  solid(name('liquid_nitrogen'),k=>liquid(k,'aaedfa','eaffff',flow,0,15,4));
  solid(name('sulfuric_acid'),k=>liquid(k,'e9bc14','ffec46',flow,0,24,6,5));
  add(name('resin'),'translucent',k=>resin(k,flow));
  solid(name('ore_slurry'),k=>{
    const mud=play(k,16,4,p=>liquid(k,'67493d','94837b',flow,p,15,10,3));
    // The JAR really does carry the flowing strip without an animation declaration.
    if(flow)delete mud.mcmeta;
    return mud;
  });
  solid(name('redstone_slurry'),k=>play(k,24,4,p=>redstone(k,p,flow)));
}
function redstone(k,p,flow) {
  return liquid(k,'d52b1c','ff6442',flow,p,23,6,3);
}
function resin(k,flow=false) {
  return liquid(k,'e2e2e2','ffffff',flow,0,14,2,3,180/255);
}
for(let i=0;i<24;i++)solid('fluids/redstone_slurry_kryp/frame_'+String(i).padStart(4,'0'),k=>
  redstone(k,i/24,false));
for(const id of ['coagulated_lava','coagulated_water','resin_block'])add(id,'translucent',k=>resin(k));
solid('flare',k=>k.use('rock')({color:'fbfbfb',depth:4,count:8}));

// Shared housing, with open cloud light guides cut through the shell. The side
// symbol identifies the function, and the ignition plate changes heat at the grate.
function machine(k,face,mark='') {
  const slots=k.box(21,9,86,6)+k.box(21,113,86,6)+k.box(9,21,6,86)+k.box(113,21,6,86);
  return k.hole(hatch(k,'25232a')+face,slots+mark);
}
for(const id of ['fabricator_bottom','valve_side','illumination_field'])cut(id,k=>machine(k,''));
cut('fabricator_side',k=>machine(k,k.plate(36,36,56,56,'413d43',6,-18),
  k.box(40,40,48,48)+k.box(48,48,32,32)));
cut('ignition_plate_side',k=>machine(k,k.disk(64,64,35,'39343a',8,-15),
  'M64 29L79 33L67 56L83 54L54 98L59 70L44 74Z'));
cut('planter_side',k=>machine(k,k.disk(64,64,32,'211e26',8,-14),
  'M61 87L59 66L38 61L32 44L55 49L63 62L70 41L92 34L84 54L68 65L67 87Z'));
cut('planter_top',k=>machine(k,k.clip(k.use('soil')({color:'68402b',depth:16}),[24,24,80,80])));
cut('water_block_side',k=>machine(k,k.disk(64,64,34,'353238',9,-18),
  'M64 31L85 62L83 77L71 88L54 88L42 74L44 61Z'));
cut('light_field',k=>machine(k,k.disk(64,64,22,'34313a',8,-17),k.outline(k.regular(64,64,9,6))+
  k.repeat(8,i=>k.outline(k.regular(64+31*Math.cos(k.tau*i/8),64+31*Math.sin(k.tau*i/8),5,5)))));
for(const on of [false,true])cut('ignition_plate_top'+(on?'_powered':''),k=>{
  const heat=on?'e64c12':'4c4a50';
  return machine(k,k.disk(64,64,45,'16151c',10,-18)+k.disk(64,64,34,heat,10,14)+
    k.disk(64,64,20,on?'fb9d3a':'302c31',10)+
    k.repeat(5,i=>k.strap(25+16*i,38+(i%4===0?8:0),13,i%4===0?36:52,'79777a',22)));
});
for(const item of [false,true])cut((item?'item_io':'valve')+'_port',k=>machine(k,
  socket(k,32,32,64,item?gold:silver)));
for(const name of ['item_io','valve','proto'])solid(name,k=>hatch(k,'29272e'));

function junction(k) {
  const star=k.repeat(4,i=>k.turn(i*90,k.plate(51,16,7,26,'565157',2)+k.plate(72,16,7,26,'565157',2)));
  const centre=k.disk(64,64,33,'3b3643',8,-18);
  return k.hole(casing(k)+star+centre,k.outline(k.regular(64,64,24,8))+k.outline(k.regular(64,64,14,8)));
}
cut('soaryn_box',junction);
solid('soaryn_box_io',k=>socket(k,0,0,128,gold));
solid('simple',k=>metal(k,'8a868a'));
solid('chemical_adapter',k=>metal(k,'cbdad5'));
solid('fluid_adapter',k=>metal(k,'343d51'));
solid('isolator',k=>texture(k,'4e4a4e')+k.bond('565358',{rows:4,columns:4,corner:2,edge:2,joint:1,
  depth:7,variation:8,stagger:0,openMortar:true}));

// The adapter's upper left 64x64 face and the four lower 16x64 strips
// share a branched electrode design. Its upper right slot is unused.
function electrode(k) {
  return k.path('M19 0H25V23L33 30V45L24 50H16V62H9V47L26 40V34L19 26Z','7a747e')+
    k.path('M38 0H45V20L55 28V47L63 55L58 60L47 51V33L38 24Z','8a8690')+
    k.bolt(22,14,6,'827d87')+k.bolt(39,11,5,'716c76');
}
cut('adapter',k=>({w:1024,h:1024,body:k.scale(4,4,board(k,[
  texture(k,k.kivi)+k.repeat(4,i=>k.turn(90*i,electrode(k)))+socket(k,39,39,50,'69656d'),
  '',hatch(k)+socket(k,25,25,78,'74717c'),
  k.fill(rim)+k.repeat(4,i=>k.place(i*32,0,32,128,k.tube(0,0,128,128,'342f3a',12)+
    electrode(k)+k.turn(180,electrode(k))))
]).body)}));
// Both ico masks are neutral. The separate Icosphere shader reads only red
// from xynergy_core and applies smoothstep and Fresnel to that value.
solid('ico',k=>k.atlas(k.fill('000000')+k.disk(38,42,41,'c1bdc0',6,39,4)+k.disk(92,96,33,'bfbabc',5,54,4),2048));
for(const item of [false,true])add('xynergy_core'+(item?'_item':''),item?'translucent':'opaque',k=>{
  const body=k.fill('ffffff')+k.r(8,8,112,112,'dbdbdb')+
    k.repeat(4,i=>k.turn(i*90,k.r(8,8,16,16,'fbfbfb')+k.r(8,8,8,8,'dbdbdb')));
  return k.atlas(k.compose({body,opacity:item?165/255:1}),256);
});

// Buffer side cutouts expose the port. The four directional slots are read at
// the upper edge before the engine rotates the face into world coordinates.
const bufferWood=k=>k.tile('oak',{color:'795125',boards:3,depth:17});
solid('buffer_top',k=>bufferWood(k)+k.joint(0,'54371d',16,'8e6943'));
cut('buffer_bottom',k=>k.hole(bufferWood(k)+k.joint(0,'4e321f',10,'977145'),k.box(16,16,96,96)));
for(const [side,slots] of Object.entries({
  n:[[48,8,8,16],[72,8,8,16]],s:[[24,8,8,16],[96,8,8,16]],
  e:[[48,16,32,8]],w:[[32,16,16,8],[80,16,16,8]],template:[]
}))cut('buffer_side_'+side,k=>k.hole(bufferWood(k)+k.joint(0,'482e19',10,'916b43')+
  k.plate(21,21,86,86,'65411e',8,-28),k.box(32,32,64,64)+slots.map(q=>k.box(...q)).join(' ')));

// Top faces share a stepped channel. The fabricator has a checkered work area.
// Engineering shows seven sockets, repeated on its old four-panel sheet.
function channel(k) {
  const points=[[23,18],[30,13],[39,14],[43,21],[51,20],[54,11],[65,12],[69,19],
    [78,18],[83,12],[97,13],[105,19]];
  const curve=k.carving(431,0.42).ribbon(points,4);
  return k.repeat(4,i=>k.outline(curve.side(1).concat(curve.side(-1).reverse()).map(([x,y])=>
    [[x,y],[128-y,x],[128-x,128-y],[y,128-x]][i])));
}
function engineer(k,workbench) {
  let body=casing(k)+k.plate(23,23,82,82,'25232a',6,-18);
  if(workbench)body+=k.repeat(16,i=>square(k,28+i%4*18,28+Math.floor(i/4)*18,18,
    (i%4+Math.floor(i/4))%2?'827d7c':'686568',8));
  else body+=k.repeat(7,i=>{
    const x=64+(i?28*Math.sin(i*k.tau/6):0),y=64+(i?28*Math.cos(i*k.tau/6):0);
    return k.disk(x,y,12,'3b3a41',8,-16)+k.disk(x,y,8,'a9bdbf',6,23)+k.disk(x-1,y-2,4,'ecfff8',5);
  });
  return k.hole(body,channel(k));
}
cut('engineering_table_top',k=>k.atlas(engineer(k,false),512));
cut('fabricator_top',k=>k.atlas(engineer(k,true),256));
cut('engineering_table_bottom',k=>k.hole(hatch(k),k.box(16,16,96,96)+k.box(24,24,80,80)));
cut('engineering_table_side',k=>{
  const rods=k.repeat(2,i=>{
    const x=56+i*96;
    return square(k,x,32,48,'39353a')+strut(k,x+8,72,32,56,'49464c');
  });
  const body=k.r(0,0,256,32,rim)+k.strap(0,0,256,21,'312f38',19)+
    k.r(0,32,256,96,'99a6a5')+k.gloss(23,32,120,96,0.17)+rods+
    k.r(0,128,256,128,'222129')+k.strap(0,178,256,78,'312f36',17)+
    k.strap(0,128,56,32,'29262b',14)+k.strap(200,128,56,32,'29262b',14);
  return {w:256,h:256,body:k.compose({body,mask:k.box(0,0,256,256)+
    k.outline([[65,146],[86,146],[95,137],[113,138],[112,148],[139,149],[147,137],[166,137],
      [173,146],[191,146],[191,154],[166,154],[161,144],[152,144],[145,156],[104,156],[103,145],
      [97,145],[89,153],[65,153]].map(([x,y])=>[x,y+14]))})};
});
solid('engineering_table',k=>board(k,[k.fill('90b8de')+engineer(k,false),
  hatch(k)+k.strap(0,96,128,8,'1862dd',18),socket(k,0,0,128,'2168c6'),bufferWood(k)]));

// Each pipe uses the same OBJ. The 8x8 core, 8x4 transfer sleeve and
// separate 8x16 straight share an identical rail pitch on the straight axis.
function pipe(k,metal,{solid=false,wire=false,paint=false,switcher=false,alt=false}={}) {
  const rail=paint?8:16;
  const glint=alt?'dceaff':'fffefa';
  const core=solid?square(k,0,0,64,metal):ring(k,0,0,64,8,metal)+
    (wire?k.plate(16,16,32,32,metal,5):k.p([[17,19],[25,18],[42,34],[40,42],[33,40]],glint));
  function section(x,y,height) {
    let body=k.tube(x,y,rail,height,metal,26)+k.tube(x+64-rail,y,rail,height,metal,26);
    if(solid)body+=k.tube(x+16,y,32,height,metal,17);
    else if(wire)body+=k.tube(x+24,y,16,height,k.shade(metal,-16),25);
    else body+=k.p([[x+19,y+height*0.35],[x+26,y+height*0.34],[x+43,y+height*0.62],
      [x+38,y+height*0.69]],glint,0.91);
    return body;
  }
  return core+section(0,64,32)+section(64,0,128)+(switcher?socket(k,20,20,24,gold):'')+
    k.strap(0,119,64,9,metal,20);
}
for(const [key,color,options] of [
  ['pipe',steel,{}],['energy_pipe',copper,{wire:true}],['fluid_pipe',steel,{}],
  ['item_pipe',gold,{}],['item_pipe_colored',gold,{paint:true}]
])for(const alt of [false,true]) {
  if(key==='pipe'&&alt)continue;
  cut(key+(alt?'_alt':''),k=>pipe(k,alt?k.shade(color,-11):color,{...options,alt}));
}
cut('heat_pipe',k=>pipe(k,'832332',{wire:true}));
cut('pipe_color_shifter',k=>pipe(k,gold,{switcher:true}));
cut('resistive_item_pipe',k=>pipe(k,'dbca92'));
cut('fluid_pipe_solid',k=>pipe(k,steel,{solid:true}));
cut('item_pipe_color_mask',k=>ring(k,8,8,48,8,'ffffff')+k.repeat(2,i=>
  k.tube(16+i*24,64,8,32,'ededed',12)+k.tube(80+i*24,0,8,128,'ededed',12)));
cut('energy_pipe_encased',k=>ring(k,0,0,128,8,'623624')+square(k,16,16,96,copper));
solid('pipe_sorter',k=>{
  const pipeEnd=socket(k,0,0,80,'94632b');
  return {w:256,h:256,body:k.r(0,0,256,256,'181216')+k.move(0,32,pipeEnd)+
    k.r(0,112,80,64,'745128')+k.strap(0,128,80,21,'987043',25)+k.move(0,176,pipeEnd)+
    k.tube(157,0,40,256,'71512e',23)+k.disk(177,128,53,'976734',9)+k.disk(177,128,29,'241b15',8,-22)};
});

// Insert and extract have different sleeve UVs. The two front sockets share
// the same texture across directions, including gas input and output.
function ports(k,color,type,device=false) {
  const front=socket(k,0,0,64,color);
  const back=socket(k,64,0,64,k.shade(color,-10));
  const sleeves=k.repeat(4,i=>strut(k,16*i,64,16,64,i%2?k.shade(color,-16):color));
  let face=front+back+sleeves;
  if(type==='fluid'&&device)face+=square(k,64,64,64,'9eaba9');
  else if(!device)face+=k.r(64,64,64,64,rim);
  if(!device) {
    // These are the lit windows in the extraction and insertion sleeves.
    face+=k.strap(8,72,8,48,k.shade(color,18),24)+k.strap(40,72,8,48,k.shade(color,18),24);
    face=k.hole(face,k.box(20,80,8,32)+k.box(52,80,8,32));
  }
  if(type==='chemical')face+=k.strap(80,72,48,8,gold,22)+k.strap(64,112,64,16,bronze,24);
  return face;
}
for(const [type,color] of Object.entries({energy:copper,fluid:silver,item:gold,chemical:bronze})) {
  const size=type==='fluid'||type==='chemical'?256:128;
  add('io_port_'+type,type==='fluid'?'opaque':'cutout',k=>k.atlas(ports(k,color,type,true),size));
  const id=type==='chemical'?'gas_':type==='fluid'?'':type+'_';
  cut(id+'pipe_io',k=>k.atlas(ports(k,color,type),256));
}
cut('io_port',k=>socket(k,0,0,64,'626269')+square(k,64,0,64,'959298'));
cut('io_port_temp',k=>ports(k,gold,'item',true)+k.corners('f1733b'));
solid('mekanical_condenser',k=>metal(k,'6d644e')+socket(k,0,0,64,'908d8c')+k.tube(80,0,48,64,'71684f',12));
solid('mekanical_evaporator',k=>metal(k,'6d644e')+square(k,0,0,64,'807a76')+socket(k,0,64,64,'74654d'));

// The newer extractor is split into seven materials. The registered multipart
// model and isolator also use the earlier shared rings and corners.
cut('extractor/base',k=>machine(k,k.disk(64,64,35,'151219',9,-16)));
cut('extractor/inner_tube',k=>k.hole(k.tube(24,0,80,128,'b8b5bd',19),
  'M44 0H53V26H72V49H84V71H94V128H83V92H73V58H64V38H44ZM25 70H38V101H25Z'));
solid('extractor/io',k=>metal(k,gold));
cut('extractor/legs',k=>k.repeat(4,i=>strut(k,i*24,0,24,128,silver))+square(k,96,96,32,rim));
cut('extractor/mount',k=>k.r(16,0,96,128,rim)+k.r(0,16,128,96,rim)+socket(k,16,16,96,'4f4c54'));
solid('extractor/ring',k=>metal(k,'eeeef1')+k.r(0,55,128,6,'ffffff'));
cut('extractor/tube',k=>k.tube(0,0,9,128,'87abbb',19)+k.tube(119,0,9,128,'87abbb',19)+
  k.gloss(26,31,34,29,0.98)+k.gloss(79,75,21,21,0.87));
cut('extractor_base',k=>k.r(16,0,96,128,rim)+k.r(0,16,128,96,rim)+
  socket(k,22,22,84,'48434e')+k.corners('474349',4,20));
function bands(k,x,y,p,color) {
  return k.repeat(5,i=>{
    const wave=Math.pow(0.5+0.5*Math.cos(k.tau*(p-i/5)),4);
    const tone=k.shade(color,-141+168*wave);
    return k.r(x,y+i*8,32,8,tone)+k.strap(x,y+i*8,32,7,tone,19);
  });
}
for(const invalid of [false,true])cut(invalid?'extractor_invalid':'extractor',k=>
  k.tube(32,0,32,88,'27252e',16)+k.tube(80,0,32,96,'222128',11)+
  k.tube(112,0,16,96,invalid?'d74628':silver,19)+bands(k,0,88,0,silver)+
  k.strap(48,113,56,8,invalid?'d65641':'a1b3b6',21));
cut('extractor_rings',k=>play(k,45,1,p=>bands(k,0,88,p,'dcdcdc'),true));
cut('hydro_pump_rings',k=>play(k,45,1,p=>bands(k,96,64,p,'dcdcdc'),true));
cut('hydro_pump_new',k=>strut(k,0,0,24,128,k.kivi)+strut(k,24,0,24,128,k.kivi)+
  socket(k,64,0,64,'47434f')+bands(k,96,64,0,'8a8789'));
cut('hydro_pump',k=>board(k,[
  junction(k),k.repeat(4,j=>strut(k,j*32,0,32,128,j===1?'5a5659':'464343')),
  socket(k,0,0,64,gold)+socket(k,64,0,64,bronze)+k.tube(0,64,32,64,gold,17)+
    k.tube(32,64,32,32,bronze,15)+square(k,64,64,64,'61595a')+k.bolt(96,96,16,silver),
  metal(k,'575157')+k.tube(51,0,26,128,'726864',19)+socket(k,45,44,39,gold)
]));
cut('nitrogen_extractor',k=>board(k,[
  junction(k),k.r(0,0,64,64,'304150')+square(k,64,0,64,silver)+
    k.tube(0,64,64,64,'899697',21)+k.r(64,64,64,64,'819194')+k.strap(64,69,64,26,steel,19)+
    k.strap(64,96,64,28,steel,19),
  k.hole(casing(k)+k.strap(0,84,128,16,'36323a',14),k.box(53,0,5,79)+k.box(70,0,5,79)),
  k.r(0,0,128,128,'777e7d')+k.strap(0,8,128,18,gold,17)+socket(k,0,41,64,bronze)+
    socket(k,64,40,64,gold)+k.tube(64,104,64,24,gold,17)
]));
cut('lamp_flush',k=>board(k,[square(k,8,8,112,'201f26')+k.plate(25,25,78,78,'33313c',7,-15),'',
  ring(k,8,8,112,24,'33313a')+k.r(0,8,8,112,rim)+k.r(120,8,8,112,rim)+
    k.r(8,0,112,8,rim)+k.r(8,120,112,8,rim),
  square(k,32,32,64,'c8c7cb')+k.gloss(36,38,52,45,0.76)
]));

// Animated indicators have their own OBJ samplers. The emitter sweeps the
// mounting bands while the central node stays on the same four-texel square.
function collector(k,color,lamp,stage=-1) {
  let plate=k.r(24,16,80,96,rim)+k.r(16,24,96,80,rim);
  for(let i=0;i<4;i++) {
    const active=stage===i;
    plate+=k.plate(18+8*i,18+8*i,92-16*i,92-16*i,active?'3bcab1':k.shade(color,(i-1)*9),4,18);
  }
  return plate+square(k,48,48,32,lamp)+k.disk(64,64,14,k.shade(lamp,19),7,28);
}
for(const [id,color] of [['',silver],['_buffered',gold],['_redstone','912328']])cut('collector'+id,k=>
  collector(k,color,'164940'));
cut('collector_on',k=>play(k,4,20,(p,i)=>collector(k,'12302f',i===3?'44c9b5':'128170',i),true));
cut('hover_pylon',k=>play(k,4,15,(p,i)=>{
  const support=square(k,0,0,32,copper)+k.tube(0,32,32,48,copper,24)+socket(k,0,96,32,silver);
  return support+square(k,64,0,64,silver)+k.disk(96,32,17,copper,8)+square(k,64,64,64,'232126')+
    k.repeat(4,j=>socket(k,32,32*j,32,i+j===3?'f9fffa':'2b2730'));
},true));
cut('selector',k=>board(k,[
  k.repeat(4,j=>strut(k,j*32,0,32,128,'29272c')),
  square(k,0,0,128,'211f25')+k.corners('c73529',6,21),
  k.r(0,0,128,8,rim)+k.path('M0 96H31V75H50V43H62V84H39V105H0Z','fbfbfb'),
  ring(k,0,0,128,16,'edeef1')
]));
cut('selector_rings',k=>play(k,28,2,p=>{
  const base=ring(k,64,64,64,8,'333237')+k.r(72,72,32,24,'201e26');
  const strips=k.repeat(4,j=>k.repeat(7,i=>{
    const v=7*j+i;
    const bright=Math.pow(0.5+0.5*Math.cos(k.tau*(p-v/28)),7);
    return k.group('rotate('+90*j+' 96 96)',k.r(64+i*8,64,8,8,k.shade('292629',212*bright)));
  }));
  return base+strips+k.r(72,72,32,24,k.shade('19191a',118+108*Math.sin(k.tau*p)));
},true));

// The balloon renderer multiplies this cloth by the player's chosen dye.
cut('balloon',k=>k.r(0,0,80,80,'eeeef0')+k.disk(40,40,39,'ebebed',10,16)+
  k.gloss(13,11,22,23,0.85)+k.tube(32,80,16,8,'f9f9ff',15)+strut(k,24,88,32,40,'e5e2e2'));
solid('stake/stake',k=>bufferWood(k)+k.place(64,0,64,64,k.tile('oak',{boards:1}))+
  k.disk(96,32,27,'a57946',8)+k.disk(96,32,16,'764a2b',7,-16));
cut('stake/rope',k=>k.r(48,0,48,48,'775437')+k.disk(72,24,23,'997349',7,17)+
  k.r(0,48,96,64,'765335')+k.repeat(5,i=>k.strap(0,48+12.8*i,96,12.8,'9a744d',25)));
module.exports=recipes;

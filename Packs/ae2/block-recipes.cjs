// Applied Energistics 2 19.2.17. All coordinates in pixels on a 128x block unless specified.
'use strict';
const entries=[];
function add(key,draw,alpha='opaque',checks={}) {
  entries.push({key:'block/'+key,draw,alpha,...checks});
}
function animate(key,count,animation,draw,alpha='opaque',checks={}) {
  add(key,context=>{
    const frames=Array.from({length:count},(_,i)=>[draw(context,i)]);
    // Glow overlays intentionally disappear between pulses. Preserve the vacant cells in both exports.
    const strip={...context.sheet(frames),mcmeta:{animation}};
    const blank=frames.flatMap(([art],i)=>art===''?[i]:[]);
    if(blank.length)strip.blankCells=blank;
    return strip;
  },alpha,{...checks,frameCount:count,animation});
}
const pulse={interpolate:true,frames:[{index:0,time:32},{index:1,time:4}]};
const distinct=key=>({distinct:['block/'+key]});
const state=(key,regions,eachFrame=false)=>({state:{other:'block/'+key,regions,eachFrame,threshold:6}});
const repeat={repeat:['x','y']};
const quartz='94c6ee',bright='e4faff',sky='292731';
const flux=({use})=>use('pilot/flux');

// Certus, fluix and sky stone. The uncut/quarried surfaces repeat without a rim.
// Pillar and brick use the same bond and flute sizes as their vanilla counterparts.
for(const [name,color,rows,columns] of [
  ['quartz_bricks',quartz,2,1],['sky_stone_brick',sky,2,1],['sky_stone_small_brick',sky,4,2]
]) {
  add(name,({use})=>use('masonry')({color,rows,columns,mortar:use('core').shade(color,-26),variation:9,
    joint:1.5,edge:rows===2?6:4,corner:5,depth:color===sky?15:19,chipping:0.78}));
}
add('sky_stone_block',({use})=>use('rock')({color:sky,openPlanes:false,count:12,depth:20,bevel:0.38}),
  'opaque',repeat);
add('smooth_quartz_block',({use})=>use('rock')({color:quartz,depth:9,count:8,chipping:0.4}),'opaque',repeat);
function stone({use},color,mode,polished,phase=0) {
  const {polygon,move,shade,turn}=use('core');
  const {trim}=use('surface');
  const seed=color===sky?137:color===quartz?(polished?25:72):37;
  const ground=use('rock')({seed,count:9,color,depth:color===sky?7:11,stretch:1.35});
  let body=ground;
  if(color!==sky) {
    const band=polygon([[0,82],[82,0],[112,0],[61,57],[57,54],[0,112]],bright,0.14)+
      polygon([[0,115],[115,0],[127,0],[0,127]],bright,0.065);
    body+=band+move(128,0,band)+move(0,128,band);
  }
  if(mode==='empty')return body;
  const width=polished?7:11;
  const depth=polished?15:24;
  if(mode==='center') {
    return body+flux({use}).radial(polygon([[0,0],[39,0],[31,7],[12,10],[6,32],[0,39]],shade(color,depth))+
      polygon([[11,11],[22,11],[11,22]],shade(color,-depth)));
  }
  const edges=mode==='h'?[true,false,true,false]:mode==='v'?[false,true,false,true]:undefined;
  body+=trim({color,width,depth,chipping:0.65,edges});
  if(!polished&&color!==sky&&color!==quartz) {
    const shine=polygon([[0,0],[49,0],[37,5],[8,9],[6,31],[0,44]],phase?'a78ad7':'e6b9ff',0.75);
    body+=mode==='v'?turn(270,shine):shine;
  }
  return body;
}
for(const mode of ['all','center','empty','h','v']) {
  const suffix=mode==='all'?'':'_'+mode;
  for(const [name,color] of [['quartz_block',quartz],['smooth_sky_stone_block',sky],['cut_quartz_block',quartz]]) {
    if(name==='cut_quartz_block'&&mode==='empty')continue;
    add(name+suffix,c=>stone(c,color,mode,name!=='quartz_block'),'opaque',mode==='empty'?repeat:{});
  }
  animate('fluix_block'+suffix,2,pulse,(c,i)=>stone(c,i?'55447e':'67529e',mode,false,i));
}
add('quartz_pillar_side',({use})=>use('cut')({finish:'pillar',color:quartz,bands:5,depth:21}),
  'opaque',{repeat:['y']});
function carving(context,name) {
  const {use}=context;
  const {turn,move,group,shade}=use('core');
  const {circuit,radial}=flux(context);
  const capstone=name.startsWith('quartz_capstone');
  const color=capstone?'b9daf9':quartz;
  const base=use('rock')({color,count:10,depth:8});
  const marks=points=>circuit(points,shade(color,-25),15)+move(2,3,circuit(points,shade(color,24),9));
  if(capstone) {
    const turns=marks([[132,17],[62,17],[25,48],[39,90],[76,103],[93,79],[77,55],[59,71]])+
      marks([[132,39],[98,39],[113,76],[92,112],[53,133]]);
    return base+(name.endsWith('rigth')?group('translate(128 0) scale(-1 1)',turns):turns);
  }
  if(name==='quartz_pillar_top')return base+radial(marks([[34,-4],[54,21],[75,21],[94,-4]]));
  if(name==='quartz_pillar_bottom')return base+radial(marks([[40,21],[87,21],[106,40]]));
  if(name==='chiseled_quartz_block_side')return base+marks([[36,-4],[36,30],[74,63],[65,77],[52,75]])+
    marks([[92,132],[92,96],[54,65],[64,49],[78,52]]);
  if(name.endsWith('bottom')) {
    const neck=marks([[-5,34],[30,34],[40,17],[69,17],[82,34],[133,34]]);
    return base+neck+turn(180,neck);
  }
  const relief=radial(marks([[29,-4],[30,27],[58,36],[66,19],[81,25],[78,55],[65,64]]));
  return base+relief;
}
for(const name of ['chiseled_quartz_block_side','chiseled_quartz_block_bottom','chiseled_quartz_block_top',
  'quartz_pillar_top','quartz_pillar_bottom','quartz_capstone_left','quartz_capstone_rigth']) {
  add(name,c=>carving(c,name));
}
for(const [name,height,count] of [
  ['small_quartz_bud',43,3],['medium_quartz_bud',62,3],['large_quartz_bud',81,3],['quartz_cluster',116,3]
]) {
  add(name,({use})=>use('crystal')({color:'89c5f7',glint:bright,height,count,spread:34,seed:75}),'cutout');
}
for(const [i,quality] of ['damaged','chipped','flawed','flawless'].entries()) {
  add(quality+'_budding_quartz',context=>{
    const {use}=context;
    const {shade,move,polygon}=use('core');
    const {circuit}=flux(context);
    const r=9+4*i;
    let body=use('crystal')({habit:'matrix',color:quartz,glint:bright,bands:3,seed:63});
    for(const [dx,dy] of [[1,1],[-1,1],[1,-1],[-1,-1]]) {
      const out=[[65,63],[65+dx*r,63+dy*r*0.43],[65+dx*r*0.75,63+dy*r],[65+dx*r*1.7,63+dy*r*1.6]];
      body+=move(2,4,circuit(out,bright,6))+circuit(out,shade(quartz,-70),7);
    }
    return body+polygon([[55,56],[72,53],[74,71],[61,75],[50,64]],'3e6287');
  });
}

// GlassBakedModel assigns bits to exposed up, right, down, left edges in local face coordinates.
// The glint pass separately offsets and crops UVs by up to 3/16. Keep it clear of the pane edges.
const glass='glass/quartz_glass_';
function reflections(context,variant) {
  const {gleam}=flux(context);
  if(variant==='d')return gleam(28,38,25);
  return (variant==='c'?'':gleam(26,34,17))+(variant==='b'?'':gleam(78,99,22));
}
for(const variant of 'abcd')add(glass+variant,c=>reflections(c,variant),'cutout');
for(let bits=1;bits<16;bits++) {
  add(glass+'frame'+bits.toString(2).padStart(4,'0'),c=>flux(c).frame(bits,8,'616884'),'cutout');
}
add(glass+'item',c=>flux(c).frame(15,8,'616884')+reflections(c,'a'),'cutout');
for(const [key,color] of [['molecular_assembler','746f91'],['sky_stone_tank',sky]]) {
  add(key,c=>flux(c).frame(15,16,color)+reflections(c,'a'),'cutout');
}
add('quantum_link',c=>{
  const {inset,frame}=flux(c);
  return inset(16,16,96,96,frame(15,10.67,'433d5c')+reflections(c,'a'));
},'cutout');
const prismatic=['455af9','864afa','da4ff9','f448b4','fc4a65','ff8d49','fae85c','b5f451','64ea55',
  '42f98e','40eeca','45baff'];
animate('molecular_assembler_lights',12,{frametime:3,frames:prismatic.map((_,i)=>i)},(c,i)=>{
  const {radial,circuit}=flux(c);
  const color=prismatic[i];
  const body=radial(circuit([[30,13],[30,25],[43,31],[87,31],[96,46],[96,63]],color,6));
  return c.use('surface').compose({body,opacity:77/255});
},'translucent');

// White enamel chassis. The generic sides are also sampled by the drive, chest, ports and anchors.
add('generics/front',c=>flux(c).housing());
add('generics/side',c=>flux(c).housing(34));
add('generics/back',c=>{
  const {socket,housing}=flux(c);
  return housing(111)+socket(64,56,31);
});
add('generics/top',c=>flux(c).lid());
add('generics/bottom',c=>flux(c).lid('777b95','9fa4ba'));
add('cell_workbench_side',c=>{
  const {housing,ice,radial}=flux(c);
  const {polygon,group}=c.use('core');
  const wedge=polygon([[0,0],[26,0],[26,31],[17,41],[0,41]],'547499')+
    polygon([[1,1],[23,1],[19,30],[1,35]],ice)+polygon([[2,2],[19,2],[2,21]],bright);
  return housing(111)+wedge+group('translate(128 0) scale(-1 1)',wedge);
});
add('cell_workbench_top',c=>{
  const {lid,ice,radial}=flux(c);
  const {bevel,polygon}=c.use('core');
  let body=lid()+radial(polygon([[0,0],[28,0],[22,17],[0,28]],ice)+bevel(43,8,42,8,3,2,'4a4759',-22));
  for(let i=0;i<3;i++)for(let j=0;j<3;j++) {
    body+=bevel(27+25*i,27+25*j,23,23,4,3,'4a4759',-27);
  }
  return body;
});

// The capacities and the two cell families share one atlas. Leave the LED at the left of each
// 6x2 label free for the CellLedRenderer quad. DriveBakedModel has five rows at a 3-unit pitch.
const cartridge=(c,color,fluid)=>c.use('pilot/cartridge').cartridge(color,fluid?'a64b32':undefined);
add('drive/drive_cells',c=>{
  const {move}=c.use('core');
  let body=move(0,96,cartridge(c,'df7ec5',false));
  c.use('pilot/cartridge').tiers.forEach((color,row)=>{
    body+=move(0,row*16,cartridge(c,color,false))+move(48,row*16,cartridge(c,color,true));
  });
  return body;
},'cutout');
add('drive/drive_front',c=>{
  const {bevel,move}=c.use('core');
  const {lid,steel}=flux(c);
  let body=lid(steel,steel)+bevel(56,8,16,112,4,3,'454259',24);
  for(const x of [8,72])for(let y=8;y<120;y+=24) {
    body+=bevel(x,y,48,16,2,3,'313042',-22)+move(x,y,cartridge(c,'9461c7',false));
  }
  return body;
});
for(const end of ['','_top','_bottom'])add('drive/drive_inside'+end,c=>{
  const {fill}=c.use('surface');
  const {rectangle,polygon,turn}=c.use('core');
  const {duct,iron}=flux(c);
  let body=fill('353343')+duct(5,0,13,128,iron,18);
  if(end!=='_bottom')body+=duct(79,0,12,128,iron,17);
  if(end)for(let y=11;y<128;y+=20) {
    body+=polygon([[47,y],[56,y],[51,y+8],[46,y+6]],iron);
  }
  return end==='_top'?turn(180,body):body;
});

// The chest has both a recess and a flat item model. Tint layers 1/2/3 are mutually exclusive.
for(const [name,color] of Object.entries({full:'ef3423',not_empty:'3a9aec',online:'29d15f',types_full:'ed9c22'})) {
  add('chest/cell_state_'+name,({use})=>use('core').bevel(48,88,8,8,0,1.8,color,34),'cutout');
}
function chestFront(c,item) {
  const {housing,within,iron}=flux(c);
  const {bevel,move}=c.use('core');
  const body=housing()+bevel(33,66,62,36,6,5,iron,-37);
  return item?body+move(40,75,cartridge(c,'b86ada',false)):within(body,[[40,72,48,24]],true);
}
add('chest/front',c=>chestFront(c,false),'cutout');
add('chest/front_item',c=>chestFront(c,true));
add('chest/details',c=>{
  const {rectangle,move,bevel}=c.use('core');
  const {iron,steel,within}=flux(c);
  const body=rectangle(0,0,128,128,iron)+bevel(0,1,48,48,2,4,'646480',22)+
    move(48,5,cartridge(c,'b56fdc'))+bevel(80,48,48,24,1,4,steel,22)+move(0,89,cartridge(c,'b56fdc'))+
    bevel(0,119,128,10,3,2,steel,22);
  return within(body,[[0,0,48,112],[48,0,48,24],[80,48,48,24],[32,112,64,8],[0,120,128,8]]);
},'cutout');
function chestTop(c,item) {
  const {lid,within,iron}=flux(c);
  const plate=lid('e3dfe8',iron);
  return item?plate+c.use('core').bevel(24,24,80,80,6,5,'825a9a',-34):within(plate,[[24,24,80,80]],true);
}
add('chest/top',c=>chestTop(c,false),'cutout');
add('chest/top_item',c=>chestTop(c,true));
add('chest/lights_off',c=>c.use('core').bevel(24,24,80,80,0,6,'66697e',-25)+
  flux(c).gleam(39,56,23),'cutout');
function chestLight(c,level) {
  const {rectangle,bevel}=c.use('core');
  const {within}=flux(c);
  if(level==='medium')return within(bevel(24,24,80,80,0,4,'e2e2e2',20),[[32,32,64,64]],true);
  let body=level==='dark'?rectangle(32,32,8,64,'d8d8d8')+rectangle(88,32,8,64,'d8d8d8'):'';
  for(let y=32;y<96;y+=16) {
    body+=bevel(40,y+(level==='bright'?8:0),48,8,0,2,level==='bright'?'f4f4f4':'d6d6d6',19);
  }
  return body;
}
for(const level of ['bright','medium','dark'])add('chest/lights_on_'+level,c=>chestLight(c,level),'cutout');

// Unformed cubes have a full shell. Formed units get three-unit bands and caps clipped by
// CraftingCubeBakedModel. MonitorBakedModel supplies independent white, medium and dark tints.
const craft='crafting/';
add(craft+'ring_corner',c=>{
  const {lid,steel,iron,radial}=flux(c);
  return lid(steel,iron)+radial(c.use('hardware').bolt(12,12,7,'adb0be'));
});
for(const direction of ['hor','ver'])add(craft+'ring_side_'+direction,c=>{
  const {turn,rectangle}=c.use('core');
  const stripe=rectangle(0,0,128,40,'403f54')+rectangle(0,5,128,14,'aaaec4')+
    rectangle(0,7,128,4,'d4d9e6')+rectangle(0,30,128,5,'81859b');
  const body=stripe+turn(180,stripe);
  return direction==='ver'?turn(90,body):body;
},'cutout');
function tracks(c,color,width,accent=false) {
  const {circuit,radial}=flux(c);
  const {shade}=c.use('core');
  const outline=circuit([[43,-1],[43,35],[50,42],[68,42]],color,width)+
    circuit([[96,43],[129,43]],accent?shade(color,23):color,width);
  return radial(outline);
}
function substrate(c,unit) {
  const {lid,iron,steel,ceramic,radial}=flux(c);
  const {bolt}=c.use('hardware');
  const body=lid(iron,'434053')+tracks(c,ceramic,14);
  return body+tracks(c,unit?steel:'38364a',9)+radial(bolt(32,32,3.8,steel));
}
add(craft+'unit_base',c=>substrate(c,true));
add(craft+'light_base',c=>substrate(c,false));
add(craft+'monitor_base',c=>substrate(c,false)+c.use('core').bevel(29,29,70,70,4,4,'a7a9bb',23));
function monitorLight(c,level) {
  const {bevel,rectangle}=c.use('core');
  const {radial}=flux(c);
  if(level==='bright')return bevel(40,40,48,48,0,5,'f8f8f8',14);
  return level==='dark'?radial(bevel(48,32,32,8,0,2,'d5d5d5',22)):
    radial(rectangle(32,32,16,8,'ededed')+rectangle(32,40,8,8,'ededed'));
}
for(const level of ['bright','dark','medium'])add(craft+'monitor_light_'+level,c=>monitorLight(c,level),'cutout');
const processors={'1k_storage':0,'4k_storage':1,'16k_storage':2,
  '64k_storage':3,'256k_storage':4,accelerator:'bc6bc9',monitor:'dda8ee',unit:'b4bdd2'};
for(const [name,tone] of Object.entries(processors)) {
  const tint=c=>typeof tone==='number'?c.use('pilot/cartridge').tiers[tone]:tone;
  add(craft+name,c=>{
    const color=tint(c);
    const {lid,prism,radial,enamel}=flux(c);
    const {bevel,polygon,shade}=c.use('core');
    let body=lid(enamel,'454359')+tracks(c,'75758a',9);
    if(name==='monitor')return body+bevel(27,27,74,74,7,5,color,-38)+flux(c).gleam(40,60,22);
    body+=bevel(24,24,80,80,13,7,shade(color,-12),30);
    if(name==='accelerator')return body+radial(polygon([[52,32],[78,40],[73,56],[70,46],[46,45]],'efd3ff'));
    return body+prism(64,64,27,color,5);
  });
  if(!['unit','monitor'].includes(name))add(craft+name+'_light',c=>tracks(c,tint(c),8,true),'cutout');
}

// The directional pattern provider uses a different end, output and arrow face.
function interfaceFace(c,type) {
  const {lid,socket,prism,radial,ice,enamel}=flux(c);
  const {polygon,bevel,shade}=c.use('core');
  const color=type==='condenser'?ice:type==='interface'?'78a5d0':type==='energy_acceptor'?'c25c49':'d09843';
  const body=lid(enamel,'504f66')+bevel(22,22,84,84,12,7,color,29);
  if(type==='condenser')return body+radial(polygon([[35,43],[46,50],[51,30]],'b9edff'))+socket(64,64,28);
  if(type==='energy_acceptor')return body+socket(64,64,30,'fa7853','9e5945');
  if(type==='interface')return body+radial(polygon([[28,52],[48,55],[60,64],[48,73],[28,76]],'b3d8ef'))+
    prism(64,64,16,'7da8d3');
  const gold='edbf5c';
  if(type==='alternate_front')return body+socket(64,64,30,enamel,gold);
  if(type==='alternate_arrow')return body+polygon([[37,64],[64,35],[92,64],[78,65],[78,90],[52,90],[52,65]],gold)+
    polygon([[37,64],[64,35],[92,64],[64,47]],'fce196');
  const rim=type==='provider'?shade(color,-14):gold;
  return body+bevel(38,38,52,52,6,4,rim,-34)+prism(64,64,15,type==='provider'?color:gold,5);
}
for(const key of [
  'interface','energy_acceptor','condenser','provider','alternate','alternate_arrow','alternate_front']) {
  const name=key.startsWith('alternate')?'pattern_provider_'+key:key==='provider'?'pattern_provider':key;
  add(name,c=>interfaceFace(c,key));
}

// Four charge levels fill the four sockets from the bottom out. The circuit contacts never move.
function chargeCell(c,level,dense=false,creative=false) {
  const {lid,socket,duct,radial,ice,fluix,enamel}=flux(c);
  const {turn,bevel,polygon,shade}=c.use('core');
  const charge=creative?'ec86c3':dense?'b67ae9':ice;
  const ground=creative?'6a395e':dense?'473358':'49495d';
  let body=lid(enamel,ground)+radial(polygon([[31,20],[48,20],[45,33],[31,44]],charge));
  for(let i=0;i<4;i++) {
    const color=i<level?charge:'282634';
    const stripe=duct(51,0,26,47,color,30)+bevel(54,31,20,10,3,2,shade(color,20),26);
    body+=turn(180+i*90,stripe);
  }
  return body+socket(64,64,34,fluix,creative?'b66296':charge);
}
add('creative_energy_cell',c=>chargeCell(c,4,false,true));
for(const name of ['energy_cell_','dense_energy_cell_'])for(let i=0;i<5;i++) {
  const region=[[6,10,10,16],[0,6,6,10],[6,0,10,6],[10,6,16,10]];
  add(name+i,c=>chargeCell(c,i,name.startsWith('dense')),'opaque',i?state(name+(i-1),[region[i-1]]):{});
}

function port(c,spatial,face,on) {
  const {lid,housing,ice,steel,iron}=flux(c);
  const {bevel,polygon,shade}=c.use('core');
  const light=on?(spatial?'c469d6':ice):'252744';
  const glint=shade(light,on?37:9);
  let body=face==='top'?lid('dedbe6',steel):housing(face==='side'?39:0);
  if(face==='top'&&spatial) {
    body+=bevel(27,23,74,44,7,5,'25243a',-18)+bevel(34,30,14,30,4,2,light,24);
    for(let x=28;x<99;x+=21)body+=bevel(x,77,14,24,3,2,light,18);
  } else if(face==='top') {
    body+=bevel(29,25,70,14,3,3,'36364b',-19);
    for(let x=29;x<90;x+=40)for(let y=48;y<100;y+=15) {
      body+=bevel(x,y,30,10,3,2,iron,-19)+bevel(x+8,y,7,10,1,1,light,23);
    }
  } else {
    body+=bevel(27,19,74,40,8,5,'313249',-28)+bevel(36,27,56,23,4,3,light,18)+
      polygon([[39,42],[52,29],[80,29],[66,43]],glint);
    for(let y=81;y<119;y+=14)body+=bevel(19,y,26,9,3,2,'38384b',-20)+bevel(28,y,8,9,1,1,light,24);
  }
  return body;
}
for(const prefix of ['io_port_','spatial_io_port_'])for(const face of ['front','side','top']) {
  const key=prefix+face;
  const spatial=prefix.startsWith('spatial');
  const areas=face==='top'?spatial?[[3,3,7,9],[3,9,14,13]]:[[3,5,13,13]]:[[4,3,12,7],[2,10,6,15]];
  add(key+'_off',c=>port(c,spatial,face,false));
  add(key,c=>port(c,spatial,face,true),'opaque',state(key+'_off',areas));
}

function anchor(c,face,on,phase) {
  const {lid,housing,duct,socket,ceramic}=flux(c);
  const {turn,bevel,shade}=c.use('core');
  const core=on?phase?'ad57dc':'ed89fa':'8a5dbb';
  if(face==='top')return lid('bbbccc',ceramic)+socket(64,64,42,core,'715994');
  const side=face==='side';
  const pipe=turn(-90,duct(70,0,34,side?104:128,core,31));
  return housing(side?32:0)+pipe+(side?bevel(98,23,11,36,2,2,'514668',22):'')+socket(64,41,22,core,'71659a');
}
function growth(c,face,on,phase) {
  const {lid,housing,prism,radial,socket}=flux(c);
  const {polygon,bevel}=c.use('core');
  const glow=on?phase?'9957bf':'d595fc':'834db7';
  if(face==='bottom')return lid('9496ac','656782')+socket(64,64,31);
  if(face==='top') {
    return lid('dcdde4','9d9fb4')+radial(polygon([[0,12],[13,0],[46,0],[34,9],[17,10],[11,30],[0,36]],glow))+
      socket(64,64,36,glow);
  }
  return housing(110)+bevel(17,16,94,92,12,7,'47435b',-38)+prism(64,62,42,glow,5);
}
function chamber(c,face,on,phase) {
  const {housing,lid,socket,duct,ceramic}=flux(c);
  const {bevel,rectangle,turn,polygon}=c.use('core');
  const {tube,bolt}=c.use('hardware');
  const coil='bc5947',quench=on?phase?'ad73d7':'e8adff':'9359bf';
  if(face==='top')return lid('a8acc0',ceramic)+tube(0,0,29,128,coil,44)+tube(99,0,29,128,coil,44)+
    duct(49,0,30,128,quench,29)+bolt(14,15,6,'b7634d')+bolt(114,113,6,'b7634d');
  if(face==='side')return housing(109)+turn(90,tube(0,0,29,128,coil,44));
  const hardware=tube(0,0,29,29,coil,44)+tube(99,0,29,29,coil,44)+duct(49,0,30,35,quench,26);
  if(face==='back')return housing(109)+hardware+socket(64,51,27,quench);
  let body=housing(109)+hardware+bevel(23,48,82,67,9,7,'6c6d7a',-32)+
    bevel(30,55,68,54,4,4,'25242c',-17);
  if(on)for(const [x,offset] of [[32,0],[55,1],[78,0]]) {
    const high=phase===offset;
    const y=high?57:70;
    body+=rectangle(x,80,17,25,'d95522')+polygon([[x,87],[x+4,y+14],[x+10,y],[x+16,y+20],[x+17,104],[x,104]],
      high?'ef8628':'d87323')+polygon([[x+2,104],[x+7,y+23],[x+15,103]],'ffd373');
  }
  return body+bevel(49,56,6,52,2,2,'82808b')+bevel(72,56,6,52,2,2,'82808b');
}
add('growth_accelerator_bottom',c=>growth(c,'bottom'));
add('vibration_chamber_side',c=>chamber(c,'side'));
for(const [name,draw,parts] of [
  ['spatial_anchor',anchor,{front:[0,2,16,8],side:[0,2,16,8],top:[5,5,11,11]}],
  ['growth_accelerator',growth,{side:[2,2,14,14],top:[0,0,16,16]}],
  ['vibration_chamber',chamber,{front:[3,6,15,14],back:[5,0,11,10],top:[6,0,10,16]}]
])for(const [face,area] of Object.entries(parts)) {
  const key=name+'_'+face;
  add(key,c=>draw(c,face,false,0));
  const regions=name==='vibration_chamber'&&face==='front'?[area,[5,0,11,5]]:[area];
  animate(key+'_on',2,pulse,(c,i)=>draw(c,face,true,i),'opaque',state(key,regions,true));
}

// Controller bases and moving lights share routes. Any inside face can use the common conflict
// texture, so the A/B distinction lives between the conductors, away from the shared stencil.
const cycle=['9aed6e','fcf36a','edab41','976420','da5245','ff9ccc','bd6091','bd70d8','379bfe',
  '76d8ff','46d4be','1eb569'];
function controller(c,shape,powered,color) {
  const {circuit,radial,steel,iron,ceramic,lid}=flux(c);
  const {shade,move,polygon,rectangle,turn}=c.use('core');
  const {bolt}=c.use('hardware');
  const column=shape==='_column';
  const routes=column?[
    [[36,-4],[36,16],[49,29],[49,71],[21,71],[21,108],[36,120],[36,133]],
    [[91,-4],[91,8],[105,18],[105,58],[87,72],[87,87],[66,87],[66,132]],
    [[66,-4],[66,48],[82,48],[82,29]],[[91,131],[91,112],[107,97],[107,85]]
  ]:[[[42,-4],[42,13],[70,13],[84,27],[84,40],[58,40],[58,31]],[[36,54],[36,32],[20,18],[20,11]],[[86,-4],[86,28]]];
  function channels(tint,width) {
    const pattern=routes.map(points=>circuit(points,tint,width)).join('');
    return column?pattern:radial(pattern);
  }
  if(color)return channels(shade(color,-20),9)+channels(color,6)+move(-1,-1,channels(shade(color,31),2));
  let body=shape===''?lid(steel,iron):rectangle(0,0,128,128,'434256');
  if(column)body+=rectangle(0,0,12,128,steel)+rectangle(116,0,12,128,steel);
  if(shape.startsWith('_inside')) {
    const bevel=polygon([[3,6],[15,6],[30,23],[30,35],[3,13]],steel);
    body+=radial(shape==='_inside_a'?bevel:move(1,38,bevel));
  }
  body+=move(1,2,channels('171722',17))+channels(ceramic,15)+channels(powered?'333342':'b4b5c3',9);
  if(!column)body+=bolt(64,64,10,powered?'49455b':'9094a9');
  if(powered) {
    // The light quad comes first. Punch its channels through the later casing pass.
    const stencil=rectangle(0,0,128,128,'ffffff')+channels('000000',7);
    return '<defs><mask id="routing" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128">'+
      stencil+'</mask></defs><g mask="url(#routing)">'+body+'</g>';
  }
  return body;
}
for(const shape of ['','_column','_inside_a','_inside_b']) {
  const key='controller'+shape;
  add(key,c=>controller(c,shape,false));
  add(key+'_powered',c=>controller(c,shape,true),'cutout',distinct(key));
  if(shape.startsWith('_inside'))continue;
  add(key+'_conflict',c=>controller(c,shape,true,'b32a39'),'cutout');
  animate(key+'_lights',12,{interpolate:true,frametime:25},(c,i)=>controller(c,shape,true,cycle[i]),'cutout');
}

// Pylon end extends to its neighbour at V=0. SpatialPylonBakedModel flips the other end and
// rotates to other axes. Base and energized layers partition the face without transparent seams.
const pylon='spatial_pylon/';
function pylonPart(c,shape,component) {
  const {frame,duct,within,socket,iron,enamel}=flux(c);
  const {rectangle,bevel}=c.use('core');
  const top=shape===''?24:0;
  const height=shape==='_spanned'?128:104-top;
  const area=[[24,top,80,height]];
  if(component==='base') {
    const edges=shape===''?15:shape==='_end'?14:10;
    return within(rectangle(0,0,128,128,iron)+frame(edges,24,enamel),area,true);
  }
  const glow=component==='red'?'c53e48':'a75ac9';
  let body=rectangle(24,top,80,height,'373456')+duct(40,top,48,height,glow,48);
  if(shape!=='_spanned')body+=socket(64,64,32,glow,component==='red'?'862431':'70519a');
  return within(body,area);
}
for(const shape of ['','_end','_spanned'])for(const layer of ['base','red','dim']) {
  const key=pylon+layer+shape;
  const target=pylon+'dim'+shape;
  const checks=layer==='red'?{maskLike:'block/'+target,...distinct(target)}:{};
  add(key,c=>pylonPart(c,shape,layer),'cutout',checks);
}
add(pylon+'spatial_pylon_item',c=>pylonPart(c,'','base')+pylonPart(c,'','dim'));

// Quantum bridge and mysterious cube share the same faceted rune. QnbFormedBakedModel clips the
// corner to U,V=2..14. Pulses travel along the engraved line, never across the untouched faces.
const rune=[[29,69],[40,69],[46,62],[46,46],[61,34],[76,34],[92,46],[92,62],[84,70],
  [66,70],[58,63],[58,54],[68,48],[78,53],[78,58]];
function runes(c,color,quantum=false) {
  const {circuit,ceramic}=flux(c);
  const {turn,move,bevel,shade}=c.use('core');
  const {fill}=c.use('surface');
  const wire=(tint,width)=>circuit(rune,tint,width)+turn(180,circuit(rune.slice(0,8),tint,width));
  const plate=quantum?bevel(0,0,128,128,0,9,'666984')+bevel(16,16,96,96,7,6,'272b37',-42):
    fill(ceramic)+bevel(7,7,114,114,8,5,'212129',-19);
  return plate+move(2,2,wire('161424',12))+wire(color,8)+move(-1,-1,wire(shade(color,16),3));
}
function pulseAlong(c,frame,start,end,flip) {
  if(frame<start||frame>end)return '';
  const {turn}=c.use('core');
  const {circuit}=flux(c);
  const path=flip?rune.slice(0,8):rune;
  const progress=(frame-start)/(end-start);
  const n=Math.round(progress*(path.length-2));
  const track=path.slice(Math.max(0,n-2),n+2);
  const streak=circuit(track,'84b5e1',8)+circuit(track.slice(-2),bright,5);
  return flip?turn(180,streak):streak;
}
add('quantum_ring',c=>runes(c,'36475e',true));
animate('mysterious_cube_core',2,{interpolate:true,frametime:50},(c,i)=>runes(c,i?'323343':'7b9cbc'));
for(const corner of [false,true]) {
  const timings=corner?[[7,14,true],[15,19,false],[21,24,true],[27,31,false]]:
    [[1,11,false],[12,15,true],[16,17,false],[20,21,true],[25,30,false]];
  animate('quantum_ring_light'+(corner?'_corner':''),32,{frametime:2},
    (c,i)=>timings.map(args=>pulseAlong(c,i,...args)).join(''),'cutout');
}
for(const [face,start,end] of [['side',0,16],['top',8,20],['bottom',9,21]]) {
  animate('mysterious_cube_'+face,22,{frametime:2,interpolate:true},(c,i)=>
    pulseAlong(c,i,start,end,false)+pulseAlong(c,i,start+3,end-3,true),'cutout');
}

// PaintSplotchesBakedModel chooses one stain and applies the actual pigment in the renderer.
for(let i=0;i<3;i++)add('paint'+(i+1),c=>{
  const {polygon,move,group}=c.use('core');
  const {regular}=c.use('surface');
  const stain=[[15,50],[29,51],[34,37],[26,15],[37,9],[56,36],[68,39],[94,16],[104,23],[89,48],
    [97,61],[121,66],[113,79],[82,81],[79,91],[89,112],[78,119],[63,97],[43,92],[17,107],[9,95],
    [33,74],[9,62]];
  const drop=polygon(stain,'adadad')+move(0,-4,polygon(stain,'dedede'))+
    polygon([[34,62],[43,49],[74,43],[51,61]],'f7f7f7');
  return group('rotate('+[6,-24,72][i]+' 64 64) translate(7 7) scale(0.89)',drop)+
    polygon(regular(78+i*8,12,5,6),'d9d9d9');
},'cutout');

// Model atlases. Each island is dimensioned independently from the model UV rectangles.
// A socket is redrawn to the local diameter, never stretched across two perpendicular faces.
function facePlate(c,x,y,width,height,color,gem) {
  const {socket}=flux(c);
  const {rectangle,bevel,shade}=c.use('core');
  const depth=Math.min(width,height);
  return rectangle(x,y,width,height,shade(color,-39))+
    bevel(x,y,width,height,depth*0.14,depth*0.11,color,23)+
    (gem?socket(x+width/2,y+height/2,depth*0.39,gem):'');
}
add('charger',c=>{
  const {within,iron,steel,enamel,fluix,duct}=flux(c);
  const {rectangle}=c.use('core');
  const {tube}=c.use('hardware');
  let body=rectangle(0,0,88,64,iron);
  for(const [x,y] of [[0,0],[0,32],[64,0]]) {
    body+=facePlate(c,x,y,24,24,enamel,fluix)+rectangle(x,y+24,24,4,steel)+rectangle(x,y+28,24,4,enamel);
  }
  body+=facePlate(c,48,32,16,16,steel)+facePlate(c,48,48,16,16,enamel,fluix)+
    facePlate(c,24,40,16,16,iron,fluix)+facePlate(c,48,20,16,12,steel);
  for(let i=0;i<3;i++)body+=tube(24+4*i,0,4,32,steel,32);
  for(let i=0;i<2;i++)body+=facePlate(c,36,i*10,10,6,steel);
  body+=rectangle(0,56,32,4,steel)+rectangle(0,60,32,4,enamel);
  return within(body,[[0,0,54,6],[0,6,46,14],[0,20,36,12],[64,0,24,32],[0,32,28,8],
    [0,40,40,16],[0,56,32,8],[48,20,16,44]]);
},'cutout');

animate('crg',2,pulse,(c,phase)=>{
  const {within,steel,iron,enamel,fluix}=flux(c);
  const {rectangle,bevel}=c.use('core');
  const {tube}=c.use('hardware');
  const core=phase?fluix:'d784fa';
  let body=rectangle(0,0,120,112,iron)+facePlate(c,0,0,48,48,enamel,core)+
    facePlate(c,48,48,32,32,enamel,core)+facePlate(c,0,64,48,48,iron)+bevel(0,48,48,16,3,2,steel,24);
  for(const x of [48,64]) {
    body+=tube(x,0,12,48,iron,37);
    for(let y=10;y<47;y+=16)body+=rectangle(x,y,12,4,core);
  }
  for(const x of [80,104]) {
    body+=tube(x,0,16,52,'bb5842',36);
    for(let y=3;y<52;y+=10)body+=bevel(x,y,16,6,1,1,phase?'bc4f45':'ed8d63',25);
  }
  body+=tube(96,0,8,52,'9b433b',36);
  return within(body,[[0,0,120,52],[0,52,80,28],[88,52,8,8],[104,52,16,8],[0,80,48,32]]);
},'cutout');
add('inscriber',c=>{
  const {within,steel,enamel,iron,fluix}=flux(c);
  const {rectangle,bevel}=c.use('core');
  const {tube}=c.use('hardware');
  let body=rectangle(0,0,96,64,iron);
  for(const x of [0,64])body+=facePlate(c,x,0,32,32,enamel,fluix);
  body+=facePlate(c,32,0,32,32,steel)+facePlate(c,64,32,32,32,steel)+
    facePlate(c,32,32,24,16,iron,fluix)+bevel(0,32,32,16,1,3,enamel,25)+
    facePlate(c,0,48,20,16,steel,fluix);
  for(const x of [20,32,40,48])body+=tube(x,48,4,16,steel,26);
  return within(body,[[0,0,96,32],[0,32,56,16],[0,48,24,16],[32,48,24,16],[64,32,32,32]]);
},'cutout');
add('inscriber_inside',c=>{
  const {lid,steel}=flux(c);
  const {bevel,polygon}=c.use('core');
  return lid('373741',steel)+bevel(16,16,96,96,3,8,'a9adbc',24)+
    polygon([[24,69],[70,24],[102,24],[28,103],[24,102]],'d7dfec',0.36);
});

add('crank',c=>{
  const {within,steel,iron}=flux(c);
  const {bevel}=c.use('core');
  const {bolt}=c.use('hardware');
  const plank=c.tile('oak',{color:'a07b49',boards:7,depth:22,seed:91});
  let body=plank+facePlate(c,0,0,24,32,steel)+facePlate(c,0,32,24,32,steel)+
    facePlate(c,24,0,32,32,iron)+facePlate(c,56,0,32,32,steel);
  for(const [x,y] of [[12,16],[12,48],[40,16],[72,16]])body+=bolt(x,y,7,'ba643e');
  for(let x=0;x<64;x+=16)body+=bevel(x,64,16,48,1,2,x===16?'bd914e':'a67a43',19);
  for(const y of [32,48])body+=bevel(24,y,56,16,3,2,'a37d43',22);
  for(const y of [64,80])body+=bevel(64,y,56,16,3,2,'a37d43',22);
  return within(body,[[0,0,88,32],[0,32,112,16],[0,48,96,16],[0,64,120,32],[0,96,64,16]]);
},'cutout');

add('wireless_access_point',c=>{
  const {steel,iron,enamel,fluix,socket,within}=flux(c);
  const {rectangle,bevel}=c.use('core');
  let body=rectangle(0,0,104,72,iron);
  for(const y of [0,24,48])body+=facePlate(c,0,y,24,24,y===24?enamel:steel,y?null:fluix);
  body+=facePlate(c,24,0,32,32,enamel,'bcc0cd')+bevel(24,32,32,8,1,1,steel)+
    facePlate(c,24,40,32,32,enamel);
  for(const y of [0,16])body+=facePlate(c,56,y,12,16,iron,fluix)+facePlate(c,68,y,16,16,iron);
  for(const y of [0,24]) {
    for(const v of [0,8])body+=bevel(84,y+v,20,8,2,2,y?'d484ec':'716692',22);
    body+=rectangle(84,y+16,8,8,y?'e2b4fa':'514861');
  }
  body=within(body,[[0,0,56,72],[56,0,28,16],[68,16,16,16],
    [84,0,20,16],[84,16,8,8],[84,24,20,16],[84,40,8,8]]);
  // Both lit blockstates select has_channel (amber). Retain the extra green on tile for its model.
  for(const [i,color] of ['b03943','55be85','df9f35'].entries()) {
    const x=i*32;
    body+=socket(x+16,88,9,color,iron)+bevel(x,84,4,8,0,1,color,23)+
      bevel(x+28,84,4,8,0,1,color,23)+bevel(x+12,72,8,4,0,1,color,23)+bevel(x+12,100,8,4,0,1,color,23);
  }
  return body;
},'cutout');

add('quartz_fixture',c=>{
  const {within,steel,ice,prism}=flux(c);
  const {rectangle}=c.use('core');
  const {tube}=c.use('hardware');
  let body=rectangle(0,0,128,104,steel)+facePlate(c,0,0,48,48,'6790b3',ice)+facePlate(c,48,0,32,32,ice)+
    tube(0,48,16,24,'474b5e',28)+facePlate(c,0,72,32,32,'414355');
  for(const x of [80,96])body+=tube(x,0,16,64,ice,32)+prism(x+8,15,8,'cbecff');
  for(const y of [0,16,32])body+=facePlate(c,112,y,16,16,'9accf7');
  for(const x of [48,64])body+=facePlate(c,x,32,16,16,ice);
  return within(body,[[0,0,128,40],[0,40,96,8],[112,40,16,8],[0,48,16,24],[80,48,16,16],[0,72,32,32]]);
},'cutout');
add('quartz_fixture_metal',({use})=>use('cut')({color:'45454c',finish:'pillar',bands:4,depth:9}));

// SkyChestTESR uses a 64-square entity layer. texOffs(0,0) for lid and latch,
// texOffs(0,19) for the tub. Face spans are 14 with lid height 5 and tub height 10.
for(const rough of [true,false])add(rough?'skychest':'skyblockchest',c=>{
  const {within,inset}=flux(c);
  const {rectangle,bevel}=c.use('core');
  const {bolt}=c.use('hardware');
  const stone=c.use('rock')({color:sky,count:9,depth:rough?18:9,openPlanes:!rough});
  let body=rectangle(0,0,128,128,'393941');
  for(const y of [0,38])for(const x of [28,56]) {
    body+=bevel(x,y,28,28,1,2,'4f4d5c',21)+inset(x+2,y+2,24,24,stone);
  }
  for(let x=0;x<112;x+=28)for(const [y,h] of [[28,10],[66,20]]) {
    body+=bevel(x,y,28,h,1,1.6,'484655',21)+inset(x+2,y+2,24,h-4,stone);
    if(y===66)body+=bolt(x+4,y+15,1.8,'666571')+bolt(x+24,y+15,1.8,'666571');
  }
  body+=bevel(0,2,12,8,1,1,'8b8d9a',34)+bevel(2,0,8,2,0,0.5,'777889',23);
  return within(body,[[2,0,8,2],[0,2,12,8],[28,0,56,28],[0,28,112,10],[28,38,56,28],[0,66,112,20]]);
},'cutout');

add('tiny_tnt',c=>{
  const {within}=flux(c);
  const {rectangle,bevel,polygon}=c.use('core');
  const {disk,tube}=c.use('hardware');
  let body=rectangle(0,0,128,128,'722f27');
  for(let x=0;x<64;x+=16)body+=tube(x,0,16,64,'bb4232',32);
  body+=rectangle(0,21,64,24,'e5c59b')+polygon([[17,36],[24,34],[23,26],[32,31],[39,25],[38,35],
    [47,37],[37,40],[27,39]],'5d3933');
  for(const [x,y] of [[64,0],[0,64]])for(let i=9;i<64;i+=16)for(let j=9;j<64;j+=16) {
    body+=disk(x+i,y+j,8,'ae402c',8,30);
  }
  body+=disk(96,32,14,'43394a',8,28)+disk(96,32,8,'d69755',6,38);
  return within(body,[[0,0,128,64],[0,64,64,64]]);
},'cutout');

// Draw the four technical generator labels with deliberate strokes. Avoid platform font metrics.
const letters={
  A:'M0 20V6L3 1H9L12 6V20 M0 12H12',B:'M0 20V0H9L12 3V8L9 10H0 M9 10L12 13V17L9 20H0',
  C:'M12 3L10 0H3L0 4V17L3 20H10L12 17',D:'M0 20V0H8L12 4V16L8 20H0',E:'M12 0H0V20H12 M0 10H10',
  F:'M12 0H0V20 M0 10H10',G:'M12 3L10 0H3L0 4V17L3 20H12V11H6',H:'M0 0V20 M12 0V20 M0 10H12',
  I:'M0 0H12 M6 0V20 M0 20H12',M:'M0 20V0L6 10L12 0V20',N:'M0 20V0L12 20V0',
  O:'M3 0H9L12 3V17L9 20H3L0 17V3Z',P:'M0 20V0H9L12 3V9L9 12H0',T:'M0 0H12 M6 0V20',
  U:'M0 0V17L3 20H9L12 17V0'
};
const labels={cube_gen:['CUBE','GEN'],energy_gen:['FE','GEN'],item_gen:['ITEM','GEN'],phantom_node:['PHNTM','NODE']};
for(const [key,lines] of Object.entries(labels))add('debug/'+key,c=>{
  const {lid,fluix}=flux(c);
  const {move}=c.use('core');
  return lid(fluix,'c3bdc7')+lines.map((word,row)=>[...word].map((letter,i)=>{
    const x=64-9*word.length+3+18*i;
    return move(x,34+39*row,'<path d="'+letters[letter]+'" fill="none" stroke="#302b40" stroke-width="3"/>');
  }).join('')).join('');
});

module.exports=entries;

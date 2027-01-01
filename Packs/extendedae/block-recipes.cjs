// ExtendedAE 1.21-2.2.35. The caner, cutter, charger, inscriber and two figurines have their own UV maps.
'use strict';
const entries=[];
const add=(name,draw,alpha='opaque',checks={})=>entries.push({key:'block/'+name,draw,alpha,...checks});
function state(other,regions,eachFrame=false) {
  return {state:{other:'block/'+other,regions,eachFrame}};
}
function animated(key,frameCount,animation,draw,checks) {
  add(key,c=>{
    const frames=Array.from({length:frameCount},(_,i)=>[draw(c,i)]);
    return {...c.sheet(frames),mcmeta:{animation}};
  },'cutout',{...checks,animation,frameCount});
}
const flux=c=>c.use('pilot/flux'),bay=c=>c.use('pilot/drivebay');
const mint='88df92',teal='23bcad',violet='8c5ab9',blue='5882ce',frame='45445c',base='242335';
const ivory='eeeef4',silver='9397ae';
const matrix='assembler_matrix/';
const cores={crafter_core:violet,speed_core:'d03b3e',pattern_core:'315092',wall_block:null};
for(const [part,gem] of Object.entries(cores)) {
  add(matrix+part,c=>{
    const {lid,socket,radial}=flux(c);
    const {bevel}=c.use('core');
    const bracket=bevel(40,19,48,5,1,1,'b9bad0',-18);
    return lid(ivory,'dddde7')+radial(bracket)+(gem?socket(64,64,19,gem):'');
  });
}
function panel(c,column,on) {
  const {rectangle,bevel}=c.use('core');
  const metal=on?'426bc4':'636371';
  if(!column)return flux(c).lid(metal,ivory);
  const edge=rectangle(0,0,17,128,frame)+rectangle(1,0,13,128,metal)+rectangle(3,0,3,128,on?'81b3f7':silver);
  return c.use('surface').fill(ivory)+edge+c.use('core').turn(180,edge)+
    [20,102].map(x=>bevel(x,14,6,100,2,2,'cfd0df',-16)).join('');
}
for(const column of [true,false]) {
  const name=matrix+'frame_'+(column?'column':'block');
  const regions=[[0,0,3,16],[13,0,16,16]];
  if(!column)regions.push([3,0,13,3],[3,13,13,16]);
  add(name+'_off',c=>panel(c,column,false));
  add(name+'_on',c=>panel(c,column,true),'opaque',state(name+'_off',regions));
}

const glass=matrix+'glass/';
function face(c,kind) {
  const {gleam}=flux(c);
  if(kind==='b')return gleam(97,47,20,true)+gleam(43,111,16,true);
  if(kind==='c')return gleam(94,39,18,true);
  if(kind==='a')return gleam(113,46,18,true)+gleam(33,100,15,true);
  return gleam(103,46,19,true)+gleam(41,99,15,true);
}
for(const kind of 'abc')add(glass+'face_'+kind,c=>face(c,kind),'cutout');
add(glass+'sides',c=>c.use('pilot/quadrants')('dddde6'),'cutout');
add(glass+'full',c=>flux(c).frame(15,16,ivory)+face(c,'full'),'cutout');
add('ex_molecular_assembler',c=>flux(c).frame(15,16,'725999')+
  flux(c).gleam(22,40,17)+flux(c).gleam(81,102,20),'cutout');
add('ingredient_buffer',c=>{
  const {within,lid,gleam}=flux(c);
  const surround=within(lid(ivory,frame)+c.use('core').bevel(31,31,66,66,7,6,silver,-24),[[40,40,48,48]],true);
  return surround+gleam(48,64,16)+gleam(69,79,11);
},'cutout');
add('machine_frame',c=>flux(c).lid(frame,ivory)+flux(c).frame(15,12,mint));

// A short fan of crystals shares its root with each preceding growth stage.
for(const [name,height,spread] of [
  ['small_entro_bud',36,40],['medium_entro_bud',52,37],['large_entro_bud',72,33],['entro_cluster',109,31]
]) {
  add(name,c=>c.use('crystal')({color:'0bb7a2',glint:'daff95',height,count:3,spread,seed:17}),'cutout');
}
for(const [grade,color,glint,depth] of [
  ['hardly','40739a','a8c9f1',13],['half','387c8b','aeffe0',18],
  ['mostly','545f8a','c0bff1',24],['fully','6b50a5','dfb2ff',29]
]) {
  add('entro_budding_'+grade,c=>{
    const {move,shade}=c.use('core');
    const {circuit,prism}=flux(c);
    let rock=c.use('crystal')({habit:'matrix',bands:4,seed:472,color,glint});
    const r=depth;
    for(const [x,y] of [[1,1],[-1,1],[1,-1],[-1,-1]]) {
      const branch=[[64,64],[64+r*x,64+0.63*r*y],[64+0.9*r*x,64+r*y],[64+r*x*1.55,64+r*y*1.48]];
      rock+=move(2,4,circuit(branch,glint,8))+circuit(branch,shade(color,-49),10);
    }
    return rock+prism(64,64,13,'198376',5);
  });
}
add('entro_block',c=>{
  const {bevel,polygon}=c.use('core');
  return c.use('surface').fill('137e77')+bevel(2,2,124,124,16,13,'17b89e',51)+
    bevel(18,18,92,92,9,12,'36d5ab',38)+polygon([[17,27],[27,17],[79,17],[51,30],[29,44],[17,76]],'b3ff9a',0.68)+
    flux(c).prism(64,64,29,'6aebad',5);
});
add('silicon_block',c=>c.use('rock')({color:'252937',seed:51,depth:24,count:10,openPlanes:false,bevel:0.44}),
  'opaque',{repeat:['x','y']});

for(const [suffix,side] of Object.entries({'':'all',_alternate:'back',_alternate_arrow:'arrow',
  _alternate_front:'front'}))add('ex_pattern_provider'+suffix,c=>bay(c).provider(side,'d6983f',ivory));
add('ex_emc_interface',c=>bay(c).interfaceFace('b480d0'));
add('ex_interface',c=>bay(c).interfaceFace('82afd9'));
add('oversize_interface',c=>bay(c).interfaceFace('82afd9','8fc698',true));
function band(c) {
  return c.use('core').bevel(8,65,112,9,2,2,mint,25);
}
for(const side of ['front','side','back']) {
  add('generics/'+side,c=>{
    const {housing,socket}=flux(c);
    return housing(side==='side'?30:0)+band(c)+(side==='back'?socket(64,65,28,violet):'');
  });
}
add('ex_io_port_bottom',c=>flux(c).lid('53485b','343141'));
for(const side of ['front','top']) {
  const device='ex_io_port_'+side;
  const regions=side==='top'?[[3,5,13,13]]:[[4,3,12,7],[2,10,6,15]];
  const front=(c,on)=>bay(c).port(side,on,'a8e0fc')+(side==='front'?band(c):flux(c).frame(15,10,mint));
  add(device+'_off',c=>front(c,false));
  add(device,c=>front(c,true),'opaque',state(device+'_off',regions));
}

// Both banks of ExDriveBakedModel use the same label insert. The inverted bank is model-rotated.
// Each pair of infinity-cell quads is a horizontal 6 by 2 slot with reversed upper and lower UVs.
add('drive/infinity_cell',c=>c.use('pilot/cartridge').cartridge('4785e6')+
  c.use('core').move(48,0,c.use('pilot/cartridge').cartridge('ecb948')),'cutout');
add('drive/void_cell',c=>c.use('pilot/cartridge').cartridge('a74fc5',frame),'cutout');
const drive='extended_drive/';
add(drive+'ex_drive_side',c=>flux(c).housing()+band(c));
function runners(c,inside,underside) {
  const {rectangle,bevel,turn}=c.use('core');
  const guide=rectangle(0,0,19,128,base)+rectangle(2,0,14,128,underside?silver:frame)+
    rectangle(3,0,3,128,underside?ivory:silver);
  let body=c.use('surface').fill(inside?'54536c':'44435e')+guide+turn(180,guide);
  if(inside)for(let i=0;i<4;i++)body+=bevel(20,24+i*24,88,8,2,2,'393950',-17);
  return body;
}
add(drive+'drive_inside',c=>runners(c,true,true));
// The base model binds the sprite labelled bottom on its upward face.
add(drive+'ex_drive_bottom',c=>runners(c,false,true));
add(drive+'ex_drive_top',c=>runners(c,false,false));

// BlockWirelessConnector and BlockWirelessHub publish the AEColor ordinal while connected.
const channels={off:'292844',black:'181920',gray:'595b69',light_gray:'999bac',white:'ecebf4',
  brown:'896642',orange:'e28d40',yellow:'edd343',red:'d9504e',green:'1a966e',lime:'73d251',blue:'386ecf',
  light_blue:'64bcf1',cyan:'279fa4',purple:'8354ba',magenta:'c8549f',pink:'f39fc3',fluix:'b075ce'};
for(const hub of [false,true])for(const [channel,color] of Object.entries(channels)) {
  const prefix=hub?'wireless_hub/wireless_hub_':'wireless_connector/wireless_connect_';
  const checks=channel==='off'?{}:state(prefix+'off',[[3,3,13,13]]);
  add(prefix+channel,c=>{
    const {lid,socket,radial}=flux(c);
    const {bevel}=c.use('core');
    const body=lid(frame,ivory)+bevel(22,22,84,84,9,4,base,-26)+bevel(28,28,72,72,10,6,color,33);
    if(hub)return body+radial(socket(48,48,12,frame,silver));
    return body+socket(64,64,26,channel==='off'?frame:color,silver);
  },'opaque',checks);
}

// Device atlas bounds are in drawing units. Each socket is centred on a complete horizontal
// face. Narrow rails are read back separately by the upright and edge quads.
function seat(c,x,y,width,lamp,ring=mint) {
  const {bevel}=c.use('core'),{socket}=flux(c);
  return bevel(x,y,width,width,width*0.09,width*0.06,frame)+
    bevel(x+width*0.08,y+width*0.08,width*0.84,width*0.84,width*0.1,width*0.08,ivory)+
    socket(x+width/2,y+width/2,width*0.32,lamp,ring);
}
function strips(c,x,y,width,count,height,tint) {
  let body='';
  for(let i=0;i<count;i++)body+=c.use('core').bevel(x,y+i*height,width,height,1,height*0.21,tint,28);
  return body;
}
function tracks(c,x,y,width,count,height,tint) {
  let body='';
  for(let i=0;i<count;i++)body+=c.use('core').bevel(x+i*width,y,width,height,1,width*0.21,tint,28);
  return body;
}
add('caner/base',c=>{
  const {within,socket}=flux(c);
  const areas=[[0,0,128,48],[0,48,112,32],[0,80,96,48]];
  let body=c.use('surface').fill(frame)+seat(c,0,0,48,silver)+seat(c,48,0,48,violet)+
    seat(c,0,80,48,violet)+seat(c,48,80,48,silver);
  body+=strips(c,0,48,48,4,8,ivory)+strips(c,48,48,48,4,8,silver)+tracks(c,96,0,8,4,48,ivory);
  body+=socket(104,56,8,silver)+socket(104,72,8,silver);
  return within(body,areas);
},'cutout');

const cutter='circuit_cutter/';
add(cutter+'frame',c=>{
  const {within,gleam,socket}=flux(c);
  const {bevel}=c.use('core');
  const areas=[[0,0,128,64],[0,92,128,36],[64,68,8,24],[120,68,8,24],[84,84,24,8]];
  const bed=bevel(64,0,64,64,5,5,ivory)+bevel(69,8,54,48,5,5,frame,-30)+
    bevel(72,27,48,11,2,2,base,-20)+strips(c,74,11,44,2,6,silver)+strips(c,74,40,44,2,6,silver);
  let body=c.use('surface').fill(frame)+seat(c,0,0,64,violet,silver)+bed;
  body+=tracks(c,64,68,8,1,24,ivory)+tracks(c,120,68,8,1,24,ivory)+
    strips(c,0,92,128,1,4,mint)+strips(c,0,96,128,2,16,silver)+socket(96,96,12,frame);
  return within(body,areas)+gleam(11,76,10)+gleam(43,85,10);
},'cutout');
function blade(c,phase) {
  const {polygon,move,group}=c.use('core');
  const {disk}=c.use('hardware');
  const teeth=16,pitch=360/teeth;
  const spin=phase<0?0:phase/3*pitch;
  let edge='';
  for(let i=0;i<teeth;i++) {
    const tooth=polygon([[-6,-27],[0,-34],[5,-33],[3,-25]],'c0c4d3')+
      polygon([[-6,-27],[0,-34],[5,-33],[1,-30]],'ffffff');
    edge+=group('rotate('+(spin+i*pitch)+')',tooth);
  }
  const rim=edge+disk(0,0,27,ivory,16,30,4)+disk(0,0,18,silver,12,-25,3);
  // Specular streaks stay aligned with the lamp while the blade travels one tooth per loop.
  const marks=[0,120,240].map(angle=>group('rotate('+angle+')',
    polygon([[0,-25],[8,-24],[3,-18],[-6,-17]],phase<0?silver:'e2faff'))).join('');
  return flux(c).within(move(40,48,rim+marks+disk(0,0,9,frame,8,28,2)),[[0,0,80,48]]);
}
add(cutter+'saw_off',c=>blade(c,-1),'cutout');
animated(cutter+'saw_on',3,{interpolate:false,frametime:1},blade,
  {state:{other:'block/'+cutter+'saw_off',regions:[[0,0,10,6]],allowAlpha:true,eachFrame:true}});

const assembler='crystal_assembler/';
add(assembler+'top',c=>flux(c).within(flux(c).lid(ivory,frame)+c.use('core').bevel(23,23,82,82,6,5,silver,-32),
  [[32,32,64,64]],true),'cutout');
function pool(c,active) {
  const {rectangle,bevel,shade}=c.use('core');
  let body=rectangle(32,32,64,64,frame)+bevel(33,33,62,62,7,5,'39364b',-29);
  if(active<0)return body;
  for(let n=0;n<4;n++)for(let i=0;i<3;i++) {
    const tone=shade(violet,(n+i+active)%4*27-12);
    body+=bevel(42+i*15,42+n*12,13,9,2,2,tone,16);
  }
  return body;
}
add(assembler+'off',c=>pool(c,-1),'cutout');
animated(assembler+'on',4,{frametime:3,frames:[0,1,2,3]},pool,state(assembler+'off',[[4,4,12,12]],true));

add('crystal_fixer/base',c=>{
  const {within,socket}=flux(c);
  const areas=[[0,0,128,32],[0,32,80,32],[88,32,40,40],[0,64,64,64]];
  const bed=c.use('surface').fill(frame)+seat(c,0,0,64,violet,silver)+seat(c,0,64,64,violet,'7fbff3');
  return within(bed+strips(c,64,0,64,1,24,ivory)+strips(c,64,6,64,1,6,mint)+tracks(c,64,24,8,2,40,ivory)+
    seat(c,88,24,40,'76bdf5',silver)+socket(84,28,4,silver)+strips(c,88,64,40,1,8,silver),areas);
},'cutout');

const charger='extended_charger/';
add(charger+'base',c=>{
  const {within,socket}=flux(c);
  const {bevel}=c.use('core');
  const areas=[[0,0,54,6],[64,0,24,32],[0,6,46,14],[0,20,36,12],[48,20,16,44],
    [0,32,28,32],[28,40,12,16],[28,56,4,8]];
  let body=c.use('surface').fill(frame)+seat(c,0,0,24,violet)+seat(c,64,0,24,silver);
  body+=strips(c,0,24,24,2,4,ivory)+strips(c,64,24,24,2,4,ivory)+tracks(c,24,0,4,3,32,ivory)+
    strips(c,36,0,10,4,5,silver)+bevel(46,0,8,6,1,1,ivory);
  body+=seat(c,0,32,24,ivory,silver)+seat(c,48,32,16,violet,silver)+seat(c,48,48,16,silver,violet)+
    tracks(c,48,20,4,4,12,'ce8bce')+seat(c,24,40,16,violet)+strips(c,0,56,32,2,4,silver);
  return within(body,areas);
},'cutout');
// These single-face sprites coexist with the block's atlas in the JAR.
for(const [suffix,drawing] of [
  ['',c=>flux(c).socket(64,64,33,violet,frame)],
  ['_inside',c=>tracks(c,35,52,15,4,34,'bd6ac7')+strips(c,42,27,46,1,10,frame)],
  ['_side',c=>strips(c,27,38,74,2,26,'817a7a')+flux(c).socket(64,64,16,'79727d',base)]
])add(charger+'ex_charger'+suffix,c=>flux(c).lid('79726e','a19c99')+drawing(c));

const press='extended_inscriber/';
add(press+'base',c=>{
  const {within,socket}=flux(c);
  const areas=[[0,0,96,32],[0,32,56,16],[64,32,32,32],[0,48,24,16],[32,48,24,16]];
  const bed=c.use('surface').fill(frame)+seat(c,0,0,32,violet)+seat(c,32,0,32,silver,ivory)+
    seat(c,64,0,32,silver,ivory)+seat(c,64,32,32,ivory,silver);
  return within(bed+strips(c,0,32,32,2,8,ivory)+tracks(c,32,32,8,3,16,silver)+tracks(c,0,48,5,4,16,frame)+
    tracks(c,20,48,2,2,16,violet)+socket(44,56,8,violet),areas);
},'cutout');
// ExInscriberTESR samples the central 12 units of the piston and slides its sides from V=2.
add(press+'ex_inscriber_inside',c=>{
  const {bevel}=c.use('core');
  return flux(c).lid(silver,'b9bbc1')+bevel(16,16,96,96,6,7,silver,-26)+bevel(23,23,82,82,5,5,'b8b9bf')+
    flux(c).radial(bevel(56,16,16,9,2,2,frame,-19));
});

// Fishbig and Mddyue. The head and fringe are separate planes over the same face.
// Ten by nine model units sample the first 40 by 36 drawing units. The ribbon lives
// on a third atlas at the back. The tiny wrist stripe follows the rotated arms.
const fishbig={hair:'8ce8f9',eye:'30489d',coat:'6dcdf5',trim:'f7feff',ribbon:'e9cd49',
  skirt:'54c4f3',shoe:'256db6',sock:'fdf4f1',cuff:'8bd9ef'};
const mddyue={hair:'c9dcea',eye:'49ab5e',coat:'389cd9',trim:'f7fdff',ribbon:'516375',
  skirt:'418db9',shoe:'7b9aae',sock:'8fe667',cuff:'d83d44'};
const skin='f9dbd1';
function tresses(c,x,y,w,h,color) {
  const {polygon,rectangle,shade,move,group}=c.use('core');
  const strand=polygon([[0,0],[39,0],[33,7],[18,9],[7,16],[6,23],[0,19]],shade(color,18))+
    polygon([[40,4],[37,26],[27,36],[25,24],[30,26],[33,12]],shade(color,-21))+
    polygon([[10,36],[8,17],[13,10],[11,24],[14,21],[16,36]],shade(color,-15));
  return rectangle(x,y,w,h,color)+move(x,y,group('scale('+w/40+' '+h/36+')',strand));
}
function head(c,p) {
  const {rectangle,polygon,shade,move}=c.use('core');
  const {disk}=c.use('hardware'),{within}=flux(c);
  const eye=polygon([[-6,-4],[-3,-6],[4,-6],[6,-2],[3,5],[-4,5]],'fffbfc')+
    disk(0,0,5,p.eye,7,22,1.5)+disk(0,-1,3,'233558',7)+disk(2,-3,1.8,'ffffff',6)+
    polygon([[-7,-4],[-4,-7],[3,-7],[6,-5],[0,-5],[-4,-5]],'26354d');
  let face=rectangle(0,0,40,36,skin)+polygon([[0,0],[40,0],[40,32],[36,29],[32,10],[16,8],[4,14],[0,25]],
    shade(skin,-15))+move(11,19,eye)+move(29,19,eye)+
    polygon([[16,28],[20,29],[24,27],[22,30],[19,31]],'c87876')+
    polygon([[0,0],[40,0],[40,33],[36,24],[34,12],[24,10],[20,17],[16,10],[5,13],[3,28],[0,30]],p.hair);
  if(p===fishbig) {
    const soft=[[4,4,4,8],[12,4,8,8],[24,4,8,8],[28,12,4,4]];
    face=within(face,soft,true)+within(rectangle(0,0,40,36,shade(p.hair,-13),183/255),soft);
  }
  return face+tresses(c,40,0,40,36,p.hair)+tresses(c,0,36,40,36,p.hair)+
    rectangle(40,36,40,36,skin)+tresses(c,0,72,36,36,p.hair)+tresses(c,36,72,36,36,p.hair);
}
function bangs(c,p) {
  const {polygon,move,shade}=c.use('core');
  const tuft=polygon([[0,29],[1,9],[8,0],[30,0],[38,6],[40,30],[35,34],[32,10],[25,9],[20,17],
    [16,8],[9,8],[6,35]],shade(p.hair,-22))+
    polygon([[0,22],[2,7],[8,0],[32,0],[38,6],[40,26],[34,9],[27,5],[20,13],[15,6],[5,8]],p.hair)+
    polygon([[3,6],[10,1],[21,2],[13,5],[7,5],[4,11]],shade(p.hair,28));
  return tuft+move(40,0,tuft);
}
function ribbon(c,p) {
  const {rectangle,bevel,polygon,shade}=c.use('core');
  const band=p===fishbig?p.ribbon:shade(p.hair,-31);
  const ends=rectangle(0,0,12,12,p.hair)+rectangle(32,0,12,12,p.hair);
  let body=ends+tresses(c,0,12,12,40,p.hair)+tresses(c,12,12,12,40,p.hair)+
    tresses(c,24,12,10,40,p.hair)+tresses(c,58,12,10,40,p.hair);
  if(p===fishbig)body+=bevel(29,24,35,4,1,1,band)+bevel(29,22,6,30,2,1,band)+bevel(57,22,6,30,2,1,band);
  else body+=polygon([[25,21],[33,15],[39,26],[33,24],[30,36]],p.ribbon)+
    polygon([[57,21],[64,18],[66,35],[61,28],[55,32]],p.ribbon);
  return body+bevel(0,10,30,5,1,1,band);
}
function coat(c,p) {
  const {rectangle,polygon,bevel,shade,move}=c.use('core');
  const bodice=rectangle(0,0,64,40,p.coat)+polygon([[0,0],[21,0],[32,15],[43,0],[64,0],[51,19],
    [47,12],[32,24],[15,13],[11,18]],p.trim)+rectangle(0,34,64,6,shade(p.coat,-25));
  return bodice+flux(c).prism(32,21,6,p.ribbon,5)+move(0,40,bodice)+
    rectangle(0,80,80,40,p.coat)+bevel(0,80,40,13,2,2,p.trim)+bevel(40,80,40,13,2,2,p.trim);
}
function hem(c,p) {
  const {rectangle,polygon,move,shade}=c.use('core');
  function folds(width,height) {
    const fold=polygon([[6,0],[11,0],[8,height-4],[0,height-4]],shade(p.skirt,-17))+
      polygon([[12,0],[17,0],[10,height-6]],shade(p.skirt,21));
    return rectangle(0,0,width,height,p.skirt)+fold+move(10,0,fold)+
      (width>28?move(21,0,fold):'')+rectangle(0,height-4,width,4,shade(p.skirt,22));
  }
  return rectangle(0,0,40,56,p.skirt)+move(40,0,folds(40,24))+move(40,24,folds(40,24))+
    move(0,56,folds(28,24))+move(40,48,folds(28,24))+flux(c).prism(60,8,6,p.trim,5);
}
function arms(c,p) {
  const {rectangle,polygon,shade,move}=c.use('core');
  const sleeve=rectangle(0,0,24,56,skin)+rectangle(0,0,24,28,p.coat)+
    polygon([[0,0],[24,0],[12,9],[9,16],[4,9]],p.trim)+rectangle(0,28,24,14,p.cuff)+
    rectangle(0,37,24,5,shade(p.cuff,-21))+polygon([[1,50],[12,54],[17,50],[24,51],[24,56],[0,56]],'edc2bb');
  return sleeve+move(24,0,sleeve)+move(48,0,sleeve)+move(0,56,sleeve)+rectangle(48,56,24,24,skin)+
    flux(c).prism(12,34,4,p===fishbig?p.trim:'85ec6d',5);
}
function boots(c,p,flip) {
  const {rectangle,polygon,move,shade,group}=c.use('core');
  const tone=p.shoe;
  let side=rectangle(0,0,48,24,p.sock)+polygon([[0,8],[19,8],[30,13],[47,12],[48,24],[0,24]],tone)+
    rectangle(0,19,48,5,shade(tone,-27))+rectangle(14,6,7,12,shade(tone,27));
  if(flip)side=group('translate(48 0) scale(-1 1)',side);
  return side+move(0,24,side)+rectangle(48,0,24,48,shade(tone,-29))+
    rectangle(0,48,24,48,p.sock)+rectangle(0,66,24,9,p.trim)+rectangle(24,48,24,24,tone)+
    rectangle(24,67,24,5,shade(tone,-27));
}
for(const [name,p] of Object.entries({fishbig,mddyue})) {
  for(const [part,art] of Object.entries({arm:arms,body:coat,button:hem,hair:bangs,hair2:ribbon,head,leg:boots,
    leg2:boots})) {
    add(name+'/'+part,c=>art(c,p,part==='leg2'),'cutout');
  }
}
module.exports=entries;

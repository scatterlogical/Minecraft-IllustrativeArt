// EvilCraft 1.2.99. Renderer-only chest, book, beam and portal bindings are listed in placed-textures.json.
'use strict';
const recipes=[];
module.exports=recipes;
const art=c=>c.use('pilot/reliquary');
const add=(name,draw,alpha='opaque',checks={})=>recipes.push({key:'block/'+name,draw,alpha,...checks});
const mapped=(key,draw)=>recipes.push({key,draw,alpha:'mapped'});
const repeated=(name,draw,alpha='opaque')=>add(name,draw,alpha,{repeat:['x','y']});
const stone='342f39',iron='453b43',bronze='723c32',undead='8c3921';

function loop(name,length,animation,paint,scale=1) {
  add(name,c=>{
    const rows=Array.from({length},(_,i)=>[paint(c,i)]);
    const result=c.sheet(rows);
    if(scale!==1) {
      result.w*=scale;
      result.h*=scale;
      result.body=c.use('core').group('scale('+scale+')',result.body);
    }
    return {...result,mcmeta:{animation}};
  },'sheet',{animation,frameCount:length});
}
const pulse=(name,paint)=>loop(name,4,{frametime:4,frames:[0,1,2,3]},paint);

for(const [fluid,color,glow] of [['blood','850e13','b42a27'],['poison','516617','8c9e35']]) {
  const liquid=(c,i,flow)=>c.use('fluid')({color,glow,flow,phase:i/32,bubbles:flow?5:0,bands:flow?6:3,
    seed:fluid==='blood'?13:4,opacity:244/255,depth:14,bend:0.71});
  loop(fluid+'_flow',32,{frametime:2},(c,i)=>liquid(c,i,true),2);
  const frames=Array.from({length:38},(_,i)=>i<20?i:38-i);
  loop(fluid+'_still',32,{frametime:4,frames},(c,i)=>liquid(c,i,false));
}
for(let i=0;i<3;i++)add('blood_stain_'+i,c=>art(c).outbreak(i),'cutout');

repeated('blood_waxed_coal_block',c=>c.use('rock')({color:'210d13',depth:9,openPlanes:false,count:11,gap:0.04}));
repeated('bloody_cobblestone',c=>{
  // Each stone has an irregular lip around a pool of red mortar.
  const pavement=c.use('rock')({color:'7b7371',depth:21,openPlanes:false,rounded:0.13,gap:0.128,count:14});
  const joints=c.use('core').shade('7b7371',-21*0.61);
  return pavement.replace('fill="#'+joints+'"','fill="#991728"');
});
for(const deep of [false,true]) {
  repeated('dark_ore'+(deep?'_deepslate':''),c=>c.use('ore')({seed:103,count:7,color:'462655',
    glint:'a66ab0',host:c.tile(deep?'deepslate':'stone'),sides:5,scale:1.1}));
}
repeated('dark_brick',c=>c.use('masonry')({seed:43,bounded:true,color:stone,depth:17,edge:6,
  corner:7,joint:5,mortar:'19171b'}));
repeated('dark_blood_brick_off',c=>art(c).courses());
pulse('dark_blood_brick_on',(c,i)=>art(c).courses(i));

// Cube-all in the current mod. Preserve the old north edge and northwest corners as separate overlays.
for(const [name,prefix,color,light] of [['dark_block','dark','24202b','392b42'],
  ['dark_power_gem_block','dark_power_gem_block','381826','691e31'],
  ['hardened_blood','hardened_blood','541417','7d1d20']]) {
  const face=c=>name==='hardened_blood'?c.tile('stone',{color,depth:12,count:10}):art(c).shardstone(color,light);
  repeated(name,face);
  const border=c=>c.use('core').rectangle(0,0,128,8,color)+c.use('hardware').strap(0,0,128,8,light,17);
  add(prefix+'_border',border,'cutout');
  add(prefix+'_corner',c=>{
    const {rectangle,polygon}=c.use('core');
    const inset=prefix==='hardened_blood';
    return rectangle(0,0,24,8,light)+rectangle(0,8,8,16,light)+
      polygon([[0,0],[24,0],[inset?23:8,8],[8,inset?23:8],[0,24]],color)+
      c.use('hardware').bolt(4,4,3,light);
  },'cutout');
  add(prefix+'_inner_corner',c=>c.use('core').rectangle(0,0,8,8,color)+c.use('hardware').bolt(4,4,3,light),'cutout');
  if(prefix!=='hardened_blood')add(prefix+'_inventory',c=>face(c)+c.use('pilot/flux').radial(border(c)));
}

const boards=c=>c.use('timber')({color:undead,seed:32,depth:20,boards:2,groove:5,grain:2});
add('undead_planks',boards,'opaque',{repeat:['x']});
add('reinforced_undead_planks',c=>{
  const {strap,bolt}=c.use('hardware');
  let body=boards(c);
  for(const y of [3,106]) {
    body+=strap(0,y,128,18,'56302a',21);
    for(const x of [10,118])body+=bolt(x,y+9,5,'946455');
  }
  return body;
});
for(const bare of [false,true]) {
  const suffix=bare?'_stripped':'';
  repeated('undead_log'+suffix,c=>c.use('timber')({bark:true,seed:17,boards:6,angle:90,
    color:bare?'9f4321':'351110',depth:bare?12:16,grain:bare?0:2}));
  add('undead_log_top'+suffix,c=>c.use('timber')({endgrain:true,seed:17,color:'a14329',depth:bare?10:25}));
  const leaves=c=>c.use('foliage')({seed:36,form:'maple',density:5,size:0.88,variation:42,color:'592124'});
  if(!bare)repeated('undead_leaves',leaves,'cutout');
  else repeated('undead_leaves_opaque',c=>c.use('surface').fill('220c14')+leaves(c));
}
add('undead_sapling',c=>c.use('composition/grove').sapling(51,'57221a','782822','a73e21'),'cutout');
for(const [name,index] of [['upper',0],['middle',1],['lower',2]])add('large_door_'+name,c=>{
  const {bevel,rectangle,polygon,move}=c.use('core');
  const {strap,bolt}=c.use('hardware');
  const {compose}=c.use('surface');
  let wood=c.use('timber')({seed:32,angle:90,boards:3,grain:1,depth:16,color:'9b692e'});
  for(const x of [0,108])wood+=bevel(x,-10,20,150,3,4,'a77a38');
  if(index===0) {
    wood+=strap(0,0,128,15,'b58b45',19)+strap(14,107,100,18,'9d6832',25);
    wood+=rectangle(60,13,8,98,'cc9a4e')+rectangle(14,56,100,8,'cc9a4e');
    const openings='M20 16H60V56H20Z M68 16H108V56H68Z M20 64H60V107H20Z M68 64H108V107H68Z';
    wood=compose({body:wood,mask:openings,reverse:true});
  }
  if(index!==1) {
    const y=index?80:113;
    wood+=move(0,y,polygon([[0,0],[32,0],[48,6],[34,13],[0,13]],iron)+bolt(8,6,4,'846a4e')+
      bolt(26,6,3,'846a4e'));
  } else wood+=bevel(91,42,25,42,5,4,iron)+bolt(101,62,8,'bb904d');
  if(index===2)wood+=strap(0,108,128,20,'9d6832',20);
  return wood;
},index?'opaque':'cutout');

// The infuser's top doubles as a bottom and the particle for the small chest.
add('blood_infuser_up',c=>art(c).casework()+art(c).droplet(64,77,24,'a72c2c'));
add('blood_infuser_side',c=>{
  const {bevel,rectangle,polygon}=c.use('core');
  return art(c).casework()+rectangle(0,65,128,63,'704f47')+bevel(5,69,118,54,8,7,'84635b')+
    polygon([[16,109],[53,96],[40,111],[67,110],[91,116],[25,116]],'705149');
});
add('spirit_reanimator_up',c=>art(c).casework('a06353')+c.use('core').spiral(62,62,42,39,2,5,'855143'));
add('spirit_reanimator_side',c=>art(c).casework('9d5a50')+c.use('hardware').disk(64,64,44,'8a4b40',8,-22)+
  c.use('core').spiral(64,63,37,35,2,5,'b67563'));
for(const active of [false,true]) {
  const state=active?'on':'off';
  add('blood_infuser_north_'+state,c=>{
    const {bevel}=c.use('core');
    const {strap,bolt}=c.use('hardware');
    return art(c).casework()+art(c).reservoir(15,12,98,52,active)+strap(0,60,128,67,'785851',22)+
      bevel(16,73,96,41,8,5,'563933',-26)+bevel(23,80,82,27,5,4,active?'b1271b':'271d20')+
      bolt(8,93,5,'966b57')+bolt(120,93,5,'966b57')+(active?strap(28,95,72,7,'ef5631',20):'');
  });
  add('spirit_reanimator_north_'+state,c=>{
    const {bevel}=c.use('core');
    const {strap}=c.use('hardware');
    let face=art(c).casework('ad7564')+bevel(18,15,92,98,9,6,active?'f0915c':'532824',-19);
    for(let i=0;i<5;i++)face+=strap(21,20+i*19,86,11,active?'c8876c':'a56c59',29,0.31+0.09*i);
    return face;
  });
  add('sanguinary_environmental_accumulator_up_'+state,c=>art(c).casework()+art(c).dial(active));
}
add('sanguinary_environmental_accumulator_down',c=>art(c).casework());
add('sanguinary_environmental_accumulator_side',c=>{
  const {strap,bolt}=c.use('hardware');
  let body=art(c).casework()+art(c).cloud(true)+strap(0,89,128,39,'8f4a3c',19);
  for(const x of [20,64,108])body+=bolt(x,107,7,'943226');
  return body;
});
add('environmental_accumulator_bottom',c=>art(c).casework('493123','302017'));
add('environmental_accumulator_side',c=>art(c).casework('573925','38211b')+
  c.use('hardware').strap(0,0,128,16,'71462c',22)+art(c).cloud(false));
add('environmental_accumulator_top',c=>{
  const {bevel}=c.use('core');
  const {compose}=c.use('surface');
  // The model's north and south rims use V0..5 and V11..16. Keep all four UV strips covered.
  return compose({body:art(c).casework('533522','38251a')+bevel(24,24,80,80,10,8,'946943',-25),
    mask:'M40 40H88V88H40Z',reverse:true});
},'cutout');
for(const [i,tone] of ['3b3742','712b36'].entries()) {
  add('sanguinary_pedestal_tier'+i,c=>c.tile('stone',{seed:49,color:tone,depth:11,count:10,stretch:1.4}));
}

function furnace(c,top,i) {
  const {bevel,rectangle}=c.use('core');
  const color=i<0?'451823':['962127','be282c','e94743','c53139'][i];
  const hole=top?bevel(29,29,70,70,12,6,color)+bevel(39,39,50,50,7,6,'1b161e',-18):
    bevel(18,12,92,40,12,5,'201923',-24)+bevel(25,19,78,26,8,4,'151016',-20)+
    rectangle(29,37,70,5,color);
  return art(c).courses(i)+hole;
}
for(const side of ['up','side']) {
  add('spirit_furnace_'+side+'_off',c=>furnace(c,side==='up',-1));
  pulse('spirit_furnace_'+side+'_on',(c,i)=>furnace(c,side==='up',i));
}

for(const face of ['','_bottom','_top'])pulse('eternal_water_block'+face,(c,i)=>{
  const {polygon,bevel,shade}=c.use('core');
  const {radial,prism}=c.use('pilot/flux');
  const blue=['294399','3565c1','539bdc','437bc7'][i];
  const branch=polygon([[0,25],[23,25],[35,14],[58,14],[58,0],[70,0],[70,23],
    [40,23],[27,37],[0,37]],blue);
  const base=art(c).casework('34333c','1a1821')+radial(branch+polygon([[25,0],[37,0],[37,16],[25,28]],blue));
  if(face==='_bottom')return base+bevel(39,39,50,50,12,5,'2c2731',-19);
  if(face==='_top')return base+prism(64,64,30,shade(blue,21),7);
  return base+polygon([[31,64],[55,56],[65,31],[74,55],[99,64],[74,72],[64,98],[57,74]],'4d4d58');
});
add('lightning_bomb_bottom',c=>c.use('masonry')({rows:4,columns:4,stagger:0,corner:3,edge:3,depth:13,
  bounded:true,color:'124142',mortar:'081f28'}));
add('lightning_bomb_side',c=>{
  const {strap,bolt}=c.use('hardware');
  let body=art(c).casework('13959f','14444b');
  for(const y of [0,92])body+=strap(0,y,128,36,'11433e',21)+bolt(13,y+17,6,'25706e')+bolt(115,y+17,6,'25706e');
  return body+c.use('pilot/flux').socket(64,64,30,'227fb4','087277');
});
add('lightning_bomb_top',c=>{
  const {polygon}=c.use('core');
  return art(c).casework('124641','0e3035')+c.use('hardware').disk(64,64,44,'0b2c37',8,-20)+
    polygon([[69,25],[40,68],[61,66],[49,105],[87,50],[68,54],[78,25]],'42b7bd');
});
add('spiked_plate',c=>{
  const {polygon,bevel}=c.use('core');
  let p=art(c).casework('383642','27262e');
  for(let y=16;y<110;y+=24)for(let x=16;x<110;x+=24) {
    p+=bevel(x,y,23,23,3,5,'756f76')+polygon([[x+4,y+4],[x+19,y+4],[x+10,y+11]],'ccc3c3')+
      polygon([[x+4,y+19],[x+19,y+19],[x+10,y+11]],'443f46');
  }
  return p;
});
add('obscured_glass',c=>{
  const {polygon,rectangle}=c.use('core');
  const {radial}=c.use('pilot/flux');
  return rectangle(0,0,128,128,'2c2438',0.2)+
    radial(rectangle(0,0,128,7,'25232c')+polygon([[6,6],[27,7],[20,9],[17,16],[7,22]],'453e4b'))+
    polygon([[8,46],[52,8],[83,8],[8,80]],'9282a4',0.19)+polygon([[40,121],[121,34],[121,45],[54,121]],'90859c',0.12);
},'translucent');

add('dark_tank_side',c=>art(c).glassFront(),'translucent');
add('dark_tank_up',c=>{
  const {bevel,rectangle,spiral}=c.use('core');
  const {compose}=c.use('surface');
  return rectangle(16,16,96,96,stone,0.31)+compose({mask:'M48 48H80V80H48Z',reverse:true,
    body:rectangle(16,16,96,96,'1a1821')+bevel(16,16,96,96,11,6,iron)+
      bevel(38,38,52,52,7,6,'26212b',-27)+spiral(64,64,43,42,1.6,5,'5d505d')});
},'translucent');
// Preserve the neutral reflectance on every single-unit gem face. ModelEntangledChaliceBaked supplies colour.
add('gem',c=>{
  const {fill}=c.use('surface');
  const {rectangle,polygon}=c.use('core');
  let body=fill('fafafa');
  for(const [u,v] of [[5,5],[4,8],[11,4],[0,0],[4,5],[6,5]]) {
    body+=rectangle(8*u,8*v,8,8,'eeeeee')+
      polygon([[8*u,8*v+8],[8*u+8,8*v],[8*u+8,8*v+8]],'cccccc');
  }
  return body;
});
add('entangled_chalice',c=>{
  const {bevel,polygon}=c.use('core');
  const {strap}=c.use('hardware');
  let cup=c.use('pilot/monument').slab(128,128,'c39a28')+bevel(16,16,96,96,8,6,'e7bb4a')+
    bevel(28,28,72,72,11,6,'d7a736',-24);
  cup+=polygon([[47,89],[51,14],[61,6],[56,84]],'ffe48a')+strap(12,0,104,8,'ecd361',23);
  return cup;
});
add('box_of_eternal_closure',c=>{
  const {bevel,rectangle,spiral}=c.use('core');
  const {strap}=c.use('hardware');
  const {prism}=c.use('pilot/flux');
  return rectangle(0,16,128,112,'251630')+bevel(3,19,122,58,9,6,'532766')+
    spiral(63,46,36,23,2.1,5,'763b94')+bevel(3,82,122,28,6,4,'492353')+
    strap(0,112,128,8,'301735',15)+rectangle(0,0,32,16,'5d5064')+
    rectangle(32,0,16,8,'493954')+prism(16,8,8,'b786db');
},'cutout');

// Cauldron base and the matching PureBDcraft parent both use a continuous interior.
add('purifier_inner',c=>art(c).casework('27252c','18171f'));
add('purifier_bottom',c=>{
  const {bevel,rectangle}=c.use('core');
  return c.use('pilot/flux').radial(rectangle(0,0,32,16,'25232d')+
    rectangle(0,16,16,16,'25232d')+bevel(1,1,30,14,3,3,'403b47'));
},'cutout');
add('purifier_side',c=>{
  const {spiral,bevel,rectangle}=c.use('core');
  const {strap}=c.use('hardware');
  return rectangle(0,0,128,104,'27252e')+bevel(0,6,128,98,16,10,'393641')+
    strap(0,0,128,16,'8c2529',21)+spiral(63,58,38,34,2.25,6,'504d5b')+
    rectangle(0,104,40,24,'292630')+rectangle(88,104,40,24,'292630');
},'cutout');
add('purifier_top',c=>{
  const {compose}=c.use('surface');
  return compose({body:art(c).casework('902931','491c26'),mask:'M24 24H104V104H24Z',reverse:true});
},'cutout');

add('gem_stone_torch',c=>{
  const {bevel,rectangle}=c.use('core');
  const {tube,strap}=c.use('hardware');
  const {prism}=c.use('pilot/flux');
  const body=tube(56,32,16,96,'431851',27)+rectangle(52,40,24,24,'391542')+
    bevel(49,38,30,28,6,4,'8c557d')+strap(51,58,26,7,'b48469',20)+
    rectangle(56,32,16,14,'f89518')+prism(64,36,13,'ffb32c',5);
  const models=c.use('composition/torch').models('evilcraft','gem_stone_torch','gem_stone_torch_wall',
    'block/gem_stone_torch');
  return {body,models};
},'cutout');
add('spirit_portal',c=>'<g opacity="0.92">'+art(c).whirl(0,'ca90f3',0.6)+'</g>','translucent');
mapped('model/portal_bases',c=>{
  const {move}=c.use('core');
  const {compose}=c.use('surface');
  const frames=Array.from({length:4},(_,i)=>move(i*128,0,
    compose({opacity:[0.92,0.72,0.53,0.85][i],body:art(c).whirl(i,'fdfdfd',0.65)})));
  return {w:2048,h:2048,body:frames.join(''),mcmeta:{texture:{blur:true}}};
});
mapped('entity/beam',c=>art(c).beam());
mapped('entity/blook',c=>c.use('pilot/coffer').book('9c130d','e99928','efa697','8f3934'));
add('colossal_blood_chest',c=>boards(c)+art(c).droplet(64,77,15,'951c26'));
for(const large of [false,true])mapped('model/'+(large?'colossal_':'')+'blood_chest',c=>{
  const signature=(w,h,i,lid)=>i===1&&lid?art(c).droplet(56,67,19,'961b28'):'';
  return c.use('pilot/coffer').chest({caseTone:large?undead:'915341',trim:large?'562e21':'64352e',
    latch:'b54733',interior:'870f1d',signature,boards:large?4:0,scale:large?3:1});
});

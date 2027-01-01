// Mystical Agriculture 8.0.29 and the two resource crops supplied by Scatternauts.
'use strict';
const entries=[];
module.exports=entries;

function add(key,draw,checks={}) {
  entries.push({key:'block/'+key,alpha:'opaque',draw,...checks});
}
const cut=(key,draw,checks={})=>add(key,draw,{alpha:'cutout',...checks});
const tileChecks={repeat:['x','y']};
const bloom=c=>c.use('pilot/bloom');
for(const kind of ['resource','mob']) {
  for(let age=0;age<8;age++)cut('mystical_'+kind+'_crop_'+age,c=>bloom(c).stem(age,kind==='mob'));
}

// Named flowers have their own pigment. Elemental crops and the registry fallback supply a multiplier.
for(const kind of ['ingot','rock','dust'])cut('flower_'+kind,c=>bloom(c)[kind]('c5c5c5','f9f9f9'));
cut('flower_face',c=>bloom(c).mask('face','cdcdcd','303030'));
const flower=name=>'flower/'+name+'_flower';
function pigments(kind,palette) {
  for(const [name,color] of Object.entries(palette)) {
    cut(flower(name),c=>{
      const [base,light]=color.split('/');
      return bloom(c)[kind](base,light||c.use('core').shade(base,68));
    });
  }
}

pigments('rock',{
  amethyst:'9351be/f4c6ff',apatite:'399bbd/9aeaff',aquamarine:'1a8dde/97fafa',basalt:'35343a/636067',
  blazing_crystal:'e59529/ffec63',certus_quartz:'bccbdc/fffeff',coal:'23232a/51505a',deepslate:'48474e/7a7779',
  diamond:'39d4c6/d7ffff',dirt:'865238/bc815b',emerald:'18c456/a9ffc3',end:'dcdb91/fff9c5',
  entro:'23c68c/97ffd0',fluix:'7e4eaf/b9d2ff',fluorite:'badcec/ffffff',flux_infused_gem:'dd1c4b/ffaacc',
  limestone:'cbc49f/ffffdf',marble:'ced2d6/ffffff',menril:'4295a3/999beb',nether:'722f2d/b35242',
  nether_quartz:'d4c3b7/fffffb',niotic_crystal:'07b8da/7bf7ff',obsidian:'281d36/543e74',
  peridot:'a3ce13/f9ff79',prismarine:'60a597/b3efd4',rock_crystal:'dfdced/ffffff',ruby:'c31d39/ff915c',
  sapphire:'185ec7/8cdeff',sky_stone:'23292e/4d635e',spirited_crystal:'75c522/d1fa54',stone:'787575/bcb8b5',
  uraninite:'149f27/7cf442',wood:'754421/e1b164'
});
pigments('ingot',{
  aluminum:'aab9b9',amethyst_bronze:'a75b9b/f9a9ec',brass:'d48837/ffeb97',bronze:'b94c1d/f8b448',
  cobalt:'1659b7/7ba6fe',compressed_iron:'6e6c6e',conductive_alloy:'cc928c/ffd7c9',constantan:'c18032/ffd377',
  copper_alloy:'b68831/f0d16a',copper:'d06b40/ffb981',cyanite:'478bce/b5eaff',dark_steel:'4e4c52/aaa5aa',
  draconium:'8e34c9/e49fff',electrum:'dfc869/ffffae',elementium:'ce2873/ff8fc9',end_steel:'a39751/e3e391',
  enderium:'178c97/7cffff',energetic_alloy:'f28c1e/fff083',energized_steel:'ae895e/f3dda3',
  flux_infused_ingot:'db5d26/ffdf57',gold:'f4b322/ffef70',graphite:'35343c/716d76',hepatizon:'422751/7b5a90',
  hop_graphite:'25212b/53505c',inferium:'94a71a/e5f047',invar:'95b1a7/e0f4e7',iridium:'adcee5',
  iron:'b3aaa2/fffbf4',ironwood:'897359/cccc97',knightmetal:'acba85/faffc6',lead:'434373/8685b1',
  lumium:'e1ac48/fffb9b',manasteel:'206de0/6fd4ff',manyullyn:'7a32ad/b991f3',netherite:'46393b/8d7772',
  nickel:'b79b65/ffe5a2',osmium:'8795b1/cce3fe',pig_iron:'bb7076/ffc3ca',platinum:'5dc5f0/f6ffff',
  pulsating_alloy:'57ba81/aeffaf',quartz_enriched_iron:'c9c4c1/ffffff',queens_slime:'11645d/50c78e',
  redstone_alloy:'d04549/ff9392',refined_glowstone:'d4ad1f/fff57f',refined_obsidian:'574570/997bc2',
  rose_gold:'e89b83/ffd0b4',rubber:'292629/635962',signalum:'e93d12/ff9c2f',silicon:'676d6d/a3acaf',
  silver:'94aabd/f8ffff',slimesteel:'6dcccb/b0fff7',soularium:'704829/b69455',starmetal:'163f98/509afb',
  steel:'85868b/b7bcc1',steeleaf:'83ac51/d1fca3',terrasteel:'52b717/b1ff44',tin:'749db1/cdf6fc',
  uranium:'556444/929568',vibrant_alloy:'b8cb3b/ffff71',yellorium:'c3b72a/fff473',zinc:'8eb99e/d4eddd'
});
pigments('dust',{
  experience:'4c9e22/b2ff49',glowstone:'c37530/ffdc88',grains_of_infinity:'34343c/67676c',
  honey:'f59021/ffe45a',lapis_lazuli:'1b45a2/518eff',redstone:'b4120d/ff4831',saltpeter:'968286/e5dcdc',
  sculk:'0a343c/12b2a2',soulium:'683729/b36c50',sulfur:'dbc840/fff897'
});
const masks={
  armadillo:['b16f61','301a1c','daa48e'],basalz:['2b2730','eb3832'],blaze:['ed8c14','ffef61'],
  blitz:['b2e4ef','ffffff'],blizz:['58a8ef','ffffff'],breeze:['676ea0','eee790','b4c7ec'],
  chicken:['e2deda','272021','f8bd35'],cow:['593d2f','1d1819','dfcaba'],creeper:['58ad31','19270f'],
  enderman:['251d2c','d468ff'],fish:['b59570','452725'],ghast:['dedadb','735a5e','713738'],
  phantom:['313b68','69eb4e'],pig:['eb8c8d','2d1c22','bd5f63'],rabbit:['897055','342221','eed0b3'],
  sheep:['e2d7cd','38262a','bb806a'],skeleton:['c2bcb9','463d3c'],slime:['74c063','234621','437c38'],
  spider:['503a35','ff2016'],squid:['375569','f1ffff'],turtle:['3d9a42','283627','b0bf56'],
  wither_skeleton:['423c45','15111a'],zombie:['4b763e','172715','344d21']
};
for(const [name,tones] of Object.entries(masks))cut(flower(name),c=>bloom(c).mask(name,...tones));
cut(flower('ice'),c=>bloom(c).bells('95bbff','275e23',true));
cut(flower('nature'),c=>bloom(c).nature());

function cycle(name,frametime,paint,colors) {
  const animation={frametime,interpolate:true};
  cut(flower(name),c=>({...c.sheet(colors.map(color=>[paint(bloom(c),...color)])),mcmeta:{animation}}),
    {animation,frameCount:colors.length});
}
cycle('coral',12,(b,...tones)=>b.rock(...tones),[
  ['efc841','ffffab'],['d44b9e','ffbbe5'],['d63036','ff8782'],['386eca','84caff']
]);
cycle('dye',12,(b,...tones)=>b.dust(...tones),[
  ['24698d','63b8d7'],['6c9811','bfdf35'],['ba5915','ffa52d'],['ad1ab6','fa71ff']
]);
cycle('fiery_ingot',18,(b,...tones)=>b.ingot(...tones),[
  ['ec8121','ffe05b','4a2822'],['ffaf30','fffddc','a94b0c']
]);
cycle('mystical_flower',12,(b,color)=>b.bells(color,'235624'),[['378bc8'],['de5716'],['f897ca'],['a72225']]);
cycle('xychorium_gem',20,(b,...tones)=>b.rock(...tones),[
  ['289ac2','71edff'],['379463','9edf8b'],['8d403e','fb8774'],['362650','75698d'],['ceb6a8','ffffeb']
]);

const foundry=c=>c.use('pilot/essence');
const tiers={
  prosperity:['bedcdb','cceeee','a4cccb'],
  inferium:['6e7f13','b4cc23','9eb719'],
  prudentium:['17621d','22cc46','10a82f'],
  tertium:['a54010','fd7b28','d95118'],
  imperium:['135990','149def','117ec9'],
  supremium:['99141c','ed2432','d61b25'],
  awakened_supremium:['b17412','ffb32c','dc931b'],
  soulium:['462c20','ac7258','87513e']
};
for(const [name,[pulp,facet,bar]] of Object.entries(tiers)) {
  if(name==='prosperity')add(name+'_block',c=>{
    const {bevel,polygon}=c.use('core');
    return c.use('panel')({color:pulp,corner:8,rim:16,studs:0})+bevel(31,31,66,66,9,5,bar,-31)+
      bevel(43,43,42,42,6,5,pulp,33)+polygon([[47,60],[61,47],[70,47],[47,70]],'ffffff',0.45);
  });
  else add(name+'_block',c=>c.use('granular')({color:pulp,depth:18,stones:31,segmented:true}),tileChecks);
  add(name+'_ingot_block',c=>foundry(c).stock(bar));
  add(name+'_gemstone_block',c=>c.use('crystal')({habit:'jewel',color:facet,glint:c.use('core').shade(facet,94)}));
  if(!['soulium','prosperity'].includes(name))add(name+'_growth_accelerator',c=>foundry(c).accelerator(bar));
}
for(const [name,seed,glint] of [['soulium',33,'c8976f'],['prosperity',32,'f8ffff'],['inferium',41,'e2f275']]) {
  // The second cube samples this on top of the host. In particular, neither Stone nor Deepslate is baked here.
  cut(name+'_ore',c=>c.use('ore')({seed,host:'',color:tiers[name][2],glint,count:9,scale:1.16}));
}

const soul='4b342b',smooth='705449',wither='221e28';
add('soulstone',c=>c.tile('stone',{color:soul,depth:16}),tileChecks);
add('soulstone_smooth',c=>c.tile('stone',{color:smooth,depth:13}),tileChecks);
add('soulstone_smooth_slab_side',c=>c.tile('stone',{color:smooth,depth:13})+
  c.use('core').rectangle(0,55,128,9,'301818',0.41)+c.use('core').rectangle(0,64,128,8,'f4d7c7',0.29),tileChecks);
add('soulstone_cobble',c=>c.tile('stone',{color:soul,count:13,gap:0.095,rounded:0.17,depth:23}),tileChecks);
for(const cracks of [0,1])add('soulstone_'+(cracks?'cracked_':'')+'bricks',c=>{
  // The brick crossing the cut is drawn twice. Share its fracture clip definition.
  const brick=c.use('masonry')({color:soul,mortar:'23160f',cracks,bounded:true});
  const clips=new Set(brick.match(/<defs>.*?<\/defs>/g));
  return [...clips].join('')+brick.replace(/<defs>.*?<\/defs>/g,'');
},tileChecks);
add('soulstone_chiseled_bricks',c=>{
  const {bevel,spiral,move}=c.use('core');
  const cut=color=>spiral(63,64,29,30,1.87,6,color);
  return c.use('masonry')({rows:1,stagger:0,color:smooth,mortar:'2c1811'})+
    bevel(19,19,90,90,9,9,soul,-26)+move(0,3,cut('89695b'))+cut('342019');
});
add('witherproof_block',c=>c.tile('stone',{color:wither,depth:13,gap:0.1,rounded:0.12,count:10}),tileChecks);
add('witherproof_bricks',c=>c.use('masonry')({color:wither,mortar:'0f0c15',depth:14}),tileChecks);

for(const [name,mode] of [['furnace','furnace'],['harvester','harvester'],['seed_reprocessor','crusher'],
  ['reprocessor','crusher'],['soul_extractor','extractor']]) {
  const key=name+'_front',animated=mode==='harvester';
  const state={other:'block/'+key,regions:[[5,1,11,6],[2,6,14,15]],eachFrame:animated};
  add(key,c=>foundry(c)[mode](false,0));
  if(animated) {
    const animation={frametime:5};
    add(key+'_on',c=>({...c.sheet([0,1].map(step=>[foundry(c).harvester(true,step)])),mcmeta:{animation}}),
      {state,animation,frameCount:2});
  } else add(key+'_on',c=>foundry(c)[mode](true,0),{state});
}
for(const face of ['frame','side'])add('machine_'+face,c=>foundry(c).casework(face));

// The CTM v1 companion is four whole views. The engine assembles quadrants from these and the base.
for(const [name,color,trim,opacity] of [
  ['soul_glass','764431','56392c',85/255],['witherproof_glass','25232e','282333',124/255]
]) {
  function pane(c,edges,inside=false) {
    const {turn,bevel,polygon,shade}=c.use('core');
    let body=c.use('glass')({glazing:'clear',width:7,shine:0.058,edges,color,trim,opacity});
    if(inside)for(const angle of [0,90,180,270])body+=turn(angle,bevel(0,0,7,7,0,1.5,trim));
    const light=shade(trim,57);
    for(const angle of [0,180])body+=turn(angle,polygon([[15,38],[17,27],[35,13],[31,23]],light,0.81)+
      polygon([[24,37],[33,28],[31,34],[23,42]],light,0.78));
    return body;
  }
  const ctm={ctm_version:1,type:'ctm',layer:'TRANSLUCENT',textures:['mysticalagriculture:block/'+name+'_ctm']};
  add(name,c=>({body:pane(c,[1,1,1,1]),mcmeta:{ctm}}),{alpha:'translucent'});
  add(name+'_ctm',c=>c.sheet([
    [pane(c,[0,0,0,0]),pane(c,[0,1,0,1])],
    [pane(c,[1,0,1,0]),pane(c,[0,0,0,0],true)]
  ]),{alpha:'translucent'});
}

function spawner(c,face,on=false) {
  const {bevel,polygon,rectangle}=c.use('core');
  const {strap,bolt}=c.use('hardware');
  const iron='83513c';
  let body=c.use('frame')({color:iron,trim:'97674e',width:8,plates:16});
  for(const x of [22,50,78,106])body+=bevel(x-4,4,8,120,1,2,iron,29);
  for(const y of [26,63,99]) {
    body+=strap(5,y-4,118,9,iron,28);
    for(const x of [22,50,78,106])body+=bolt(x,y,4,'a3785b');
  }
  if(face==='top')return body;
  const base=face==='side'?75:94;
  body+=rectangle(0,base,128,128-base,'645f60')+bevel(0,base,128,128-base,4,5,'868081',28);
  if(face==='side') {
    body+=bevel(22,85,84,31,7,5,'777070',-21)+bolt(12,100,6,'aaa095')+bolt(116,100,6,'aaa095');
  } else {
    const eye=on?'ff36ac':'8a2b63';
    body+=polygon([[34,48],[49,37],[76,36],[95,51],[90,73],[76,91],[51,89],[39,75]],'43292b')+
      bevel(39,42,50,32,9,6,'885339',34)+bevel(49,68,30,19,3,4,'714436')+
      polygon([[60,76],[64,69],[69,76]],'3c2524');
    for(const x of [44,69])body+=bevel(x,53,15,13,4,3,'402128',-24)+bevel(x+2,55,11,9,2,2,eye,39);
    for(const x of [54,62,70])body+=rectangle(x,80,3,6,'392324');
  }
  return body;
}
for(const side of ['side','front','top'])cut('soulium_spawner_'+side,c=>spawner(c,side));
cut('soulium_spawner_front_on',c=>spawner(c,'front',true),{
  state:{other:'block/soulium_spawner_front',regions:[[5,6,8,9],[8,6,11,9]]}
});

// EssenceVesselRenderer applies its own tint to the top and alternate cropped U or V strips.
add('essence_vessel_contents',c=>c.use('granular')({color:'bbbbbb',stones:37,segmented:true,depth:24}),tileChecks);
for(const side of ['top','side'])cut('essence_vessel_'+side,c=>{
  const {rectangle,bevel,polygon}=c.use('core');
  const height=side==='top'?80:56,glass='aed3de';
  let body='';
  for(const y of [0,height-8])body+=rectangle(0,y,80,8,glass)+bevel(0,y,80,8,0,2,glass,22);
  for(const x of [0,72])body+=rectangle(x,0,8,height,glass)+bevel(x,0,8,height,0,2,glass,19);
  body+=polygon([[13,31],[15,22],[26,13],[35,12]],'e5ffff')+polygon([[17,35],[28,23],[26,30]],'e5ffff');
  if(side==='side')body+=c.use('hardware').tube(112,0,16,112,'efc14d',45);
  return body;
});

// Top caps, sides and underside have different cross widths and share the corner stone with the legs.
for(const [name,color,material] of [['infusion','a61e25','79736f'],['awakening','ea7217',soul]]) {
  function altar(c,face) {
    const {turn,bevel,rectangle,polygon,shade}=c.use('core');
    const width=face==='altar_bottom'?80:32;
    const ground=c.tile('stone',{color:material,depth:16});
    const cloth=c.tile('stone',{seed:51,color,depth:9});
    const mask=face==='altar_side'?'M48 0H80V64H89V128H39V64H48Z':
      'M'+(64-width/2)+' 0h'+width+'v'+(64-width/2)+'H128v'+width+'H'+(64+width/2)+
      'V128h-'+width+'V'+(64+width/2)+'H0v-'+width+'H'+(64-width/2)+'Z';
    const seam=(x,y,h)=>rectangle(x,y,6,h,'a36a22')+rectangle(x+1,y,3,h,'ffd16a');
    let body=ground+c.use('surface').compose({body:cloth,mask});
    if(face==='altar_side') {
      for(const x of [42,80])body+=seam(x,0,67);
      for(const x of [33,89])body+=seam(x,64,64);
      for(const x of [33,80])body+=bevel(x,61,15,7,1,2,'e8b847');
      return body+c.use('panel').stud(64,86,12,shade(color,31));
    }
    for(const a of [0,90,180,270]) {
      const x=64-width/2;
      body+=turn(a,seam(x-6,0,x)+seam(128-x,0,x)+
        polygon([[x-6,x-6],[x+5,x-6],[x,x+1],[x-6,x+5]],'ffd16a'));
    }
    if(face==='pedestal_top')body+=turn(45,bevel(47,47,34,34,4,3,'c68837')+bevel(51,51,26,26,4,4,color));
    return body;
  }
  for(const face of ['altar_side','altar_bottom','pedestal_top'])add(name+'_'+face,c=>altar(c,face));
}

for(const side of ['bottom','bottom_2','top','side'])add('tinkering_table_'+side,c=>{
  const {turn,bevel,polygon,rectangle}=c.use('core');
  let body=c.tile('stone',{color:'837e79',depth:12});
  if(side==='bottom_2')return body+bevel(23,23,82,82,5,6,'54453d',-21)+bevel(31,31,66,66,4,4,'746a60');
  if(side==='side') {
    // End caps are reused on the two legs that pick up UV rows 0-3 and 13-16.
    for(const y of [0,104])for(const x of [0,104])body+=bevel(x,y,24,24,1,3,'644838',28);
    for(const y of [40,80])body+=rectangle(0,y,128,8,'443531')+bevel(0,y,128,8,0,2,'685240');
    for(const x of [0,104])body+=bevel(x,16,24,24,1,3,'725442',32);
    return body+bevel(40,53,48,22,4,3,'706861',-25)+c.use('hardware').bolt(64,64,8,'a8906e');
  }
  for(const a of [0,90,180,270]) {
    const corner=side==='top'?34:20;
    body+=turn(a,polygon([[0,0],[corner,0],[0,corner]],'49352c')+
      polygon([[0,0],[corner-5,0],[0,corner-5]],'77583e')+c.use('hardware').bolt(7,7,5,'b29e76'));
  }
  if(side==='top') {
    body+=turn(45,bevel(40,40,48,48,5,3,'736c65',-30)+bevel(46,46,36,36,4,3,'8a8378'));
  }
  return body;
});

// The enchanter uses four pixels per model unit in the stock 64x64 map. UV sizes dictate 512x512 here.
cut('enchanter',c=>{
  const {rectangle,bevel,polygon,move,turn}=c.use('core');
  const {inset,within}=c.use('pilot/flux');
  const {bolt,strap}=c.use('hardware');
  const wood='654634',gold='d7a538',onyx='30233d',robe='951e29';
  const face=rectangle(0,0,128,128,'36221f')+bevel(0,0,128,128,7,6,wood)+
    bevel(15,15,98,98,10,5,'48302a',-30)+bevel(28,28,72,72,9,5,'795038')+
    bevel(38,38,52,52,8,5,'553327',-26);
  const stone=(w,h)=>within(c.tile('stone',{color:onyx,depth:15,count:10,gap:0.1,rounded:0.11}),[[0,0,w,h]]);
  let body=face+move(0,128,face)+inset(128,112,112,112,face);
  let desk=rectangle(0,0,128,128,robe)+bevel(2,2,124,124,9,6,'731325')+
    bevel(14,14,100,100,22,4,gold)+bevel(19,19,90,90,19,4,robe);
  for(const a of [0,90,180,270])desk+=turn(a,bevel(0,0,23,23,1,4,'6fdce0'));
  body+=inset(128,0,112,112,desk);
  for(const [x,y] of [[128,224],[192,224],[240,0],[240,80]]) {
    const column=stone(64,80).replaceAll('cut','island'+x+'_'+y+'cut');
    body+=move(x,y,column+strap(0,0,64,8,'645469',22)+strap(0,72,64,8,'645469',22));
  }
  body+=move(240,160,stone(64,64))+inset(0,256,64,64,face);
  for(let i=0;i<4;i++) {
    body+=move(304,16*i,rectangle(0,0,128,16,wood)+strap(0,0,128,16,wood,26));
    body+=move(256,224+i*24,rectangle(0,0,112,24,'3d2530')+bevel(16,0,80,24,0,4,robe)+
      polygon([[39,0],[76,0],[54,23]],gold)+polygon([[44,0],[71,0],[54,19]],'751520')+
      bevel(0,0,16,24,1,3,'65cbd1')+bevel(96,0,16,24,1,3,'65cbd1'));
  }
  return {body,w:512,h:512};
});

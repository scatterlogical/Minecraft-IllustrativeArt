'use strict';
// Productive Bees 1.21.1-13.14.0
const entries=[];
const add=(key,draw,alpha='opaque',checks={})=>entries.push({key:'block/'+key,draw,alpha,...checks});
function animate(key,count,animation,draw,alpha) {
  add(key,c=>({...c.sheet(Array.from({length:count},(_,i)=>[draw(c,i)])),mcmeta:{animation}}),
    alpha,{frameCount:count,animation});
}
const apiary=c=>c.use('pilot/apiary');
const machine=c=>c.use('pilot/flux');
const prefix='advanced_beehive/';
const tinted=prefix+'tinted/';

// The hive style is independent of the tint supplied by ClientModEventHandler. Keep the blank
// substrates neutral, with honey, rivets and the physical landing board on separate model passes.
const hive=(grain,bays,cap,brace,mouths,lip,seed)=>({grain,bays,cap,brace,mouths,lip,seed});
const styles={
  acacia:hive('vertical',2,'ring','post',[[38,55,32],[91,79,30]],26,13),
  aspen:hive('horizontal',2,'diamond','post',[[32,53,34],[96,53,34],[32,92,32],[96,92,32]],0,15),
  bamboo:hive('vertical',5,'coffer','lattice',[[22,64,22],[84,44,21],[110,66,20],[57,79,21]],0,23),
  birch:hive('horizontal',3,'diamond','rails',[[64,63,39]],92,33),
  cherry:hive('knot',3,'coffer','bow',[[63,60,36]],35,18),
  crimson:hive('vertical',2,'ring','bow',[[64,43,28],[64,93,28]],0,9),
  dark_oak:hive('horizontal',4,'coffer','rails',[[64,61,51]],89,47),
  dead:hive('knot',4,'rails','cross',[[62,62,29]],29,80),
  driftwood:hive('horizontal',4,'coffer','post',[[36,62,30],[91,62,33]],0,52),
  fir:hive('vertical',4,'coffer','truss',[[64,62,44]],31,77),
  grimwood:hive('knot',2,'cross','cross',[[27,57,24],[64,72,31],[100,57,24]],0,29),
  hellbark:hive('vertical',5,'rails','twin',[[64,59,47]],35,38),
  jacaranda:hive('horizontal',2,'rails','post',[[32,69,37],[96,69,37]],31,21),
  jungle:hive('vertical',5,'ring','twin',[[64,65,23]],0,28),
  kousa:hive('knot',3,'diamond','bow',[[36,64,30],[90,64,30],[64,89,52]],0,25),
  magic:hive('knot',2,'coffer','truss',[[64,70,34]],28,98),
  mahogany:hive('vertical',3,'rails','twin',[[30,85,26],[97,85,26]],27,79),
  mangrove:hive('woven',3,'coffer','post',[[29,48,27],[91,48,27],[64,81,36]],0,51),
  maple:hive('woven',2,'rails','rails',[[34,60,27],[65,60,29],[94,60,27]],29,62),
  oak:hive('horizontal',4,'rails','plain',[[64,81,46]],34,45),
  palm:hive('vertical',2,'rails','post',[[31,74,36],[96,74,36]],0,16),
  redwood:hive('vertical',3,'diamond','cross',[[64,65,45]],28,11),
  river:hive('horizontal',2,'cross','bow',[[65,86,38]],0,84),
  rosewood:hive('vertical',3,'coffer','post',[[35,57,38],[92,57,38]],0,60),
  snake_block:hive('horizontal',2,'ring','cross',[[40,82,24],[88,82,24]],0,18),
  spruce:hive('horizontal',5,'coffer','rails',[[64,31,36],[64,63,33],[64,96,31]],0,73),
  umbran:hive('vertical',3,'rails','truss',[[62,64,36]],32,19),
  warped:hive('woven',4,'ring','bow',[[29,49,29],[92,49,29],[60,76,29]],29,26),
  willow:hive('knot',2,'rails','truss',[[62,52,46]],30,86),
  wisteria:hive('vertical',5,'cross','twin',[[24,69,23],[50,79,23],[77,79,23],[102,69,23]],0,12),
  yucca:hive('woven',4,'diamond','lattice',[[29,64,23],[55,64,23],[80,64,22],[104,64,22]],0,78)
};
const directions={end:['','back','front','left','right'],front:['','up','down','left','right'],
  side:['','up','down','left','right']};
function hasPins(species,part,direction) {
  if(part==='end')return ['aspen','dark_oak'].includes(species);
  if(part==='front')return species==='oak'&&!['up','down'].includes(direction);
  return ['oak','spruce','yucca'].includes(species)&&direction!=='down'&&!(species==='yucca'&&direction==='up');
}
for(const [species,style] of Object.entries(styles)) {
  const folder=tinted+species+'/';
  for(const [part,sides] of Object.entries(directions))for(const direction of sides) {
    const name=part+(direction?'_'+direction:'');
    add(folder+name,c=>apiary(c).hive(species,style,part,direction));
    if(hasPins(species,part,direction)) {
      add(folder+name+'_overlay',c=>apiary(c).pins(species,part,direction),'cutout');
    }
    if(species!=='oak')continue;
    const stock=prefix+'oak_beehive_'+name;
    const oak=c=>apiary(c).hive('oak',style,part,direction,'b39061')+
      (part==='end'?'':apiary(c).pins('oak',part,direction));
    add(stock,oak);
    if(part==='front')add(stock+'_honey',c=>oak(c)+apiary(c).hive(species,style,'honey'),
      'opaque',{distinct:['block/'+stock]});
  }
  add(folder+'honey',c=>apiary(c).hive(species,style,'honey'),'cutout');
}
add(prefix+'rainbow_eucalypsus_front',c=>{
  const {rectangle}=c.use('core');
  const colors=['995e59','9d7444','815a87','688348','6a5872','a07a58'];
  const stripes=colors.map((color,i)=>rectangle(i*22,0,22,128,color,0.52)).join('');
  return c.use('timber')({color:'955e48',boards:4})+stripes+apiary(c).mouth(64,81,47,'ae8059');
});
add(tinted+'comb/front',c=>apiary(c).cells('646464','ebebeb',3));
add(tinted+'comb/honey',c=>apiary(c).drip(49,59,30,27)+apiary(c).drip(3,93,34,29)+
  apiary(c).drip(86,93,35,29),'cutout');
for(const face of ['front','side'])add(tinted+'concrete/'+face,c=>c.use('rock')({color:'ededed',count:11,depth:6})+
  (face==='front'?apiary(c).mouth(64,81,35,'dedede'):''));
add(tinted+'concrete/honey',c=>apiary(c).drip(48,81,31,28),'cutout');
for(const part of ['front','side','side_flipped']) {
  add('bamboo_hive/'+part,c=>apiary(c).bamboo(part==='front','64852b',part==='side_flipped'));
}

// Tint index zero on comb/base is multiplied by the registered comb colour. Premixed combs
// have their own wax, cell contents and material (notably ghostly's half opacity).
const waxes={
  base:['8c8c8c','eaeaea'],bauxite:['53412f','7c521d'],blazing:['c54b08','ffb71a'],bone:['cfcdb2','e9e5ce'],
  draconic:['281029','7c218e'],ender:['095148','229b8c'],ghostly:['91a4ae','c6d7df'],glowing:['cf9a0c','ffef77'],
  magmatic:['a32d0c','f99c27'],milky:['96b2c0','e2f7fa'],powdery:['80808a','ccc8c7'],rotten:['58653c','a2a56e'],
  slimy:['629459','aee19b'],withered:['181720','413b42']
};
for(const [name,[cell,rim]] of Object.entries(waxes)) {
  const ghost=name==='ghostly';
  add('comb/'+name,c=>c.use('surface').compose({body:apiary(c).cells(cell,rim),opacity:ghost?128/255:1}),
    ghost?'translucent':'opaque');
}
add('wax',c=>apiary(c).cells('e4a32c','f5cb58',4,15));
const honeyDyes={
  black:'4c4b53',blue:'3d559e',brown:'855b3b',cyan:'489898',gray:'64616b',green:'638546',honey:'f9ad1d',
  light_blue:'87b5cd',light_gray:'a7acb1',lime:'86bd52',magenta:'be68b3',orange:'dd8139',pink:'e8a4b9',
  purple:'8653a5',red:'be5952',white:'e0e1df',yellow:'d4b161'
};
for(const [name,color] of Object.entries(honeyDyes))for(const part of ['bottom','side','top']) {
  add('petrified_honey/'+name+'_'+part,c=>c.use('pilot/ornaments').honey(color,part),'translucent');
}
// The fluid extension supplies the honey tint. Preserve a neutral translucent sprite.
function liquid(c,index,flow) {
  return c.use('fluid')({color:'a7a7a7',glow:'d6d6d6',depth:14,flow,phase:index/32,bands:flow?4:3,bubbles:flow?5:0,
    opacity:180/255});
}
animate('honey/flow',32,{},(c,i)=>liquid(c,i,true),'translucent');
animate('honey/still',32,{frametime:2},(c,i)=>liquid(c,i,false),'translucent');
add('honey/overlay',c=>c.use('core').rectangle(0,0,128,128,'d3d3d3',179/255),'translucent');

// Nest faces are ordinary host materials with a single cavity. WoodNest normally tints just
// the opening pass over a vanilla log. Preserve the optional complete wood faces separately.
function tunnel(c,color,x=64,y=68,r=17) {
  const {regular}=c.use('surface');
  const {facets,shade,polygon}=c.use('core');
  return facets(regular(x,y,r,7,0.25),regular(x+1,y+1,r*0.76,7,0.17),shade(color,-23),-27,shade(color,-54))+
    polygon(regular(x+1,y-2,r*0.58,6,0.14),shade(color,-78));
}
const hosts={
  coarse_dirt:['soil',{color:'795539',pebbles:9,depth:21}],
  end_stone:['rock',{color:'ddd99a',count:18,depth:23,openPlanes:false,bevel:0.24}],
  gravel:['granular',{color:'90858a',stones:42,segmented:true,depth:27}],
  nether_bricks:['masonry',{color:'422026',mortar:'1c111a',rows:4,columns:2,joint:2,depth:16,edge:4}],
  obsidian:['rock',{color:'342640',count:17,depth:21,openPlanes:false,gap:0.09}],
  sand:['granular',{color:'f4e7ae',depth:14,bands:5}],
  snow:['granular',{color:'effdff',depth:11,bands:5}],
  soul_sand:['soil',{color:'674733',depth:21,count:11}]
};
for(const [name,[generator,options]] of Object.entries(hosts))add('nest/'+name,c=>
  c.use(generator)(options)+tunnel(c,options.color));
add('nest/stone',c=>c.tile('stone')+tunnel(c,'827d7a'));
add('nest/glowstone',c=>c.use('ore')({host:c.use('rock')({color:'9b6845'}),color:'ffbf5e',glint:'fff6ac',
  count:14,crossEdges:true})+tunnel(c,'a27645'));
for(const [name,color] of [['gold','e4a248'],['quartz','d4bab0']])add('nest/nether_'+name+'_ore',c=>
  c.use('ore')({host:c.use('rock')({color:'7f3a3c',count:18,depth:23}),color,count:7,aspect:1.6})+tunnel(c,'8a4144'));
const woods={oak:'795d40',spruce:'4b3526',birch:'d0c9bb',jungle:'685131',acacia:'736559',dark_oak:'412e20'};
for(const [name,color] of Object.entries(woods))add('nest/wood/'+name,c=>{
  const birch=name==='birch';
  return c.use('timber')({color,bark:true,boards:5,angle:birch||name==='jungle'?0:90,depth:birch?48:23})+
    tunnel(c,color);
});
add('nest/opening',c=>c.use('hardware').disk(64,68,16,'dcdcdc',7,-28,4),'cutout');
for(const side of [true,false])add('nest/bumble_bee_nest_overlay_'+(side?'side':'top'),c=>{
  const {disk}=c.use('hardware');
  const hole=(x,y)=>disk(x,y,19,'ae7636',8,-27,6)+disk(x,y,12,'654020',7,-22,4);
  return side?hole(48,64)+hole(88,96):hole(64,64);
},'cutout');
for(const inner of [false,true])add('nest/slimy'+(inner?'_inner':''),c=>{
  const {compose}=c.use('surface');
  const body=c.use('fluid')({color:inner?'73b549':'66a546',glow:'8dd75b',bands:4,bubbles:22})+
    tunnel(c,'a5eb83');
  const mask='M48 48H80V80H48Z';
  return compose({body,mask,opacity:(inner?202:139)/255},{body,mask,reverse:true,opacity:(inner?233:180)/255});
},'translucent');
add('nest/sugar_cane',c=>{
  const {tube}=c.use('hardware');
  const {polygon}=c.use('core');
  let body='';
  for(const [x,start] of [[12,23],[45,43],[74,10],[103,33]]) {
    body+=tube(x,0,15,128,'90bd67',32);
    for(let y=start;y<128;y+=51)body+=polygon([[x-2,y],[x+6,y-3],[x+18,y],[x+15,y+5],[x,y+4]],'bce47f');
  }
  return body;
},'cutout');
for(const [name,color] of [['crimson_bee_nest','942734'],['warped_bee_nest','158883'],['sugarbag','a17d36']]) {
  const base='nest/'+name+'_';
  for(const face of ['top','bottom','side','front','front_honey'])add(base+face,c=>{
    const {shade}=c.use('core');
    if(face==='top'||face==='bottom')return c.use('timber')({
      color:shade(color,face==='bottom'?-24:8),endgrain:true,turns:3.6,depth:18
    });
    const {cells,drip}=apiary(c);
    let body=cells(color,shade(color,21),8,14);
    if(face==='side')return body;
    body+=tunnel(c,color,96,45,18)+tunnel(c,color,37,102,12);
    if(face==='front_honey')body+=drip(80,42,31,34)+drip(26,100,21,23);
    return body;
  },'opaque',face==='front_honey'?{distinct:['block/'+base+'front']}:{});
}
for(const entrance of [false,true])add('dragon_egg_'+(entrance?'entrance':'hive'),c=>{
  const {prism}=machine(c);
  return c.use('rock')({color:'1f1729',depth:14,count:14,openPlanes:false})+
    (entrance?tunnel(c,'513467',64,44,15)+prism(62,43,9,'782ca3'):prism(38,81,5,'482066')+prism(92,27,6,'422354'));
});

// Industrial devices share the same 13-unit case and three-unit feet. Their full-UV tops serve as
// activity indicators, with combs or the bottle drawn separately by their block entity renderer.
const steel='85818a',steelShadow='474451',brass='a87a45';
function chassis(c) {
  const {bevel,rectangle,polygon}=c.use('core');
  const {bolt}=c.use('hardware');
  let body=rectangle(0,0,128,128,steelShadow)+bevel(0,0,128,104,6,6,steel,24)+
    bevel(4,11,120,11,3,2,steelShadow,20)+bevel(4,90,120,12,3,2,steelShadow,20)+
    polygon([[8,23],[8,55],[42,23]],'aaa6ad',0.45);
  for(const x of [0,104])body+=bevel(x,104,24,24,2,3,'63626e',25)+bolt(x+12,114,5,steel);
  return body;
}
function deck(c) {
  const {bevel}=c.use('core');
  const {bolt}=c.use('hardware');
  return c.use('surface').fill(steelShadow)+bevel(2,2,124,124,6,6,steel,23)+
    bevel(12,12,104,104,7,6,'a9a4aa',-35)+machine(c).radial(bolt(11,11,5,steel));
}
for(const [key,kind] of [['centrifuge/side','plain'],['centrifuge/powered_side','powered'],['bottler/side','bottle'],
  ['cryo_stasis/side','ice'],['gene_indexer/side','gene']]) {
  add(key,c=>{
    const {socket,prism,duct}=machine(c);
    const {polygon,bevel}=c.use('core');
    const {bolt}=c.use('hardware');
    let body=chassis(c);
    if(kind==='gene') {
      body+=duct(47,0,34,104,'97bed0',31)+bevel(55,17,18,74,3,3,'9b298f',33);
      for(let y=23;y<80;y+=14)body+=polygon([[56,y],[72,y+7],[72,y+11],[56,y+4]],'f89af8');
      return body;
    }
    if(kind==='ice')return body+socket(64,47,35,'8ad8f6',brass)+
      polygon([[58,83],[74,83],[64,99]],'c08e66');
    body+=bevel(13,31,102,44,10,6,'98929a',21)+bolt(24,53,5,steel)+bolt(104,53,5,steel);
    if(kind==='powered')body+=socket(64,53,17,'bc3931');
    if(kind==='bottle')body+=socket(64,53,20,'363746','736f79');
    return body;
  });
}
add('bottler/top',c=>deck(c)+c.use('hardware').disk(64,64,31,'868491',10,-26));
add('gene_indexer/top',c=>deck(c)+machine(c).duct(49,0,30,128,'8dabbd',21));
add('honey_generator/top',c=>deck(c)+machine(c).radial(c.use('hardware').bolt(26,26,6,brass)));
add('centrifuge/inner',c=>deck(c)+c.use('hardware').disk(64,64,52,'44434f',12,-22,8));
add('centrifuge/top',c=>machine(c).within(deck(c),[[24,24,80,80]],true),'cutout');
add('centrifuge/bottom',c=>{
  const {radial}=machine(c);
  const {rectangle}=c.use('core');
  return radial(rectangle(0,0,40,24,steelShadow)+rectangle(0,24,24,16,steelShadow)+
    c.use('hardware').bolt(12,12,8,steel));
},'cutout');
add('centrifuge/heated_top',c=>{
  const {circuit,radial}=machine(c);
  return deck(c)+c.use('hardware').disk(64,64,39,steelShadow,9,-21)+
    radial(circuit([[36,36],[58,60],[65,60]],'9b9395',9));
});
// Centrifuge idle selects the vanilla wheel. Running selects the top left 12x12 here.
// The source uses repeated indices for dwell time. Its nonstandard framerate field is retained.
animate('centrifuge/grindstone_side',4,{framerate:2,frames:[0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3]},(c,i)=>{
  const {turn}=c.use('core');
  const {disk,bolt}=c.use('hardware');
  const {inset,within}=machine(c);
  const stone=c.use('rock')({color:'959095',count:15,depth:17,openPlanes:false});
  const wheel=turn(i*90,stone+disk(64,64,54,'76737a',9,-20,10)+bolt(64,64,17,'5d5964'));
  return within(inset(0,0,96,96,wheel),[[0,0,96,96]]);
},'cutout');
add('breeding_chamber/top',c=>{
  const {polygon}=c.use('core');
  return deck(c)+machine(c).socket(51,78,28,'efb337',brass)+
    polygon([[76,35],[89,21],[105,26],[109,46],[75,79],[43,44],[48,27],[62,22]],'9a2433')+
    polygon([[76,35],[89,21],[104,29],[103,40],[75,70],[47,40],[48,27],[62,22]],'cb3941')+
    polygon([[51,37],[54,29],[65,27],[61,33]],'ffa4a5');
});
add('catcher/top',c=>{
  const {circuit,radial}=machine(c);
  return deck(c)+radial(circuit([[25,25],[62,62]],'79533a',8))+
    c.use('hardware').disk(64,64,27,brass,6,24,8)+c.use('hardware').bolt(64,64,9,'6d4a34');
});
add('incubator/top',c=>{
  const {within}=machine(c);
  return deck(c)+within(apiary(c).cells('ac7920','dab548',5),[[16,16,96,96]]);
});
for(const stage of ['','_full','_on'])add('honey_generator/front'+stage,c=>{
  const {bevel,polygon}=c.use('core');
  let body=chassis(c)+bevel(18,23,92,34,8,5,'262227',-30)+bevel(18,60,92,30,8,5,'262227',-30);
  if(stage)body+=polygon([[24,46],[45,41],[60,45],[83,35],[105,38],[105,52],[24,52]],'dd8519')+
    polygon([[26,46],[47,42],[76,48],[98,41],[91,50],[29,51]],'ffd061');
  if(stage==='_on')for(const x of [32,55,78])body+=polygon([[x,86],[x+4,74],[x+7,78],[x+15,63],
    [x+19,86]],'ee9727')+polygon([[x+4,86],[x+11,77],[x+16,86]],'fff18b');
  return body;
},'opaque',stage?{state:{other:'block/honey_generator/front'+(stage==='_on'?'_full':''),
  regions:[stage==='_on'?[3,7,14,12]:[2,3,14,7]]}}:{});

// Five individual glass faces and the two cork islands on a 32x32 source atlas.
add('jar',c=>{
  const {frame,inset,gleam}=machine(c);
  const {rectangle,bevel}=c.use('core');
  let body=rectangle(112,0,16,24,'865e35')+bevel(112,0,16,8,1,1,'b9945e')+bevel(112,8,16,16,1,2,'af874b');
  for(const [x,y,height] of [[0,0,48],[36,0,48],[0,48,36],[36,48,36],[0,84,36]]) {
    body+=inset(x,y,36,height,frame(15,12,'b2d1d5')+gleam(22,52,31)+gleam(75,104,31));
  }
  return body+inset(8,56,20,20,frame(15,18,'accece'));
},'cutout');
module.exports=entries;

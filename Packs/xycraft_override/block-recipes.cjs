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
// The namespace registers two smooth rocks. XyOverrideClient mounts glass and metal
// as required built-in packs that replace the associated vanilla models.
const dyes={black:'27232a',blue:'3656c3',brown:'7b4b31',cyan:'258b96',gray:'454651',green:'526931',
  light_blue:'68b5ee',light_gray:'acaeb2',lime:'83c932',magenta:'ac4abd',orange:'e68730',pink:'ea82a9',
  purple:'7f4aa8',red:'aa373b',white:'eff5ff'};
for(const [dye,color] of Object.entries(dyes))pair(dye+'_stained_glass','translucent',
  (k,i)=>k.glass(i,color,6,k.shade(color,46),{color,alpha:102,limit:163}));
pair('tinted_glass','translucent',(k,i)=>k.glass(i,'30253a',7,'5e4966',
  {color:'23182c',alpha:110,limit:200,stained:true}));
pair('glass','cutout',(k,i)=>k.glass(i,'8d7044',6,'bec6c0'));
for(const [name,color] of Object.entries({smooth_polished_tuff:'62665d',smooth_smooth_stone:'999393'})) {
  pair(name,'opaque',(k,i)=>k.use('rock')({color,depth:13,count:11})+
    k.joint(i,k.shade(color,-17),6,k.shade(color,2),13));
}
for(const [name,color] of Object.entries({copper:'d47049',diamond:'7ed5db',gold:'e1b92b',
  iron:'999a8c',oxidized_copper:'48815c',redstone:'b0181f'})) {
  pair(name+(name==='oxidized_copper'?'':'_block'),'opaque',(k,i)=>{
    const mineral=name==='redstone';
    const accent=k.shade(color,37);
    const face=mineral?k.use('rock')({color,depth:32,aggregate:true,count:22,gap:0.11,variation:29}):
      name==='oxidized_copper'?k.use('rock')({color,count:14,depth:7,variation:18}):
      name==='iron'?k.fill(color)+k.repeat(4,j=>k.r(0,32*j+15,128,14,'fafafa',0.09)):
      k.fill(color)+k.gleam(4,36,0.13)+k.gleam(51,14,0.09);
    return face+k.joint(i,k.shade(color,-14),name==='iron'?13:8,accent,24);
  });
}
// The tinted cloud is a whole extra quad drawn behind each cutout. Leave the mortar open.
const bonds={
  bricks:['a6533e',4,2],deepslate_bricks:['46464b',2,1],deepslate_tiles:['3a3941',4,2],
  end_stone_bricks:['dadb9e',2,1],mossy_stone_bricks:['7f8673',2,1],mud_bricks:['78594b',2,2],
  nether_bricks:['43171e',4,2],polished_blackstone_bricks:['35303e',2,1],
  quartz_bricks:['efe7db',2,1],red_nether_bricks:['6a1120',4,2],stone_bricks:['78767a',2,1]
};
for(const [name,[color,rows,columns]] of Object.entries(bonds))cut(name,k=>k.bond(color,{
  rows,columns,edge:rows===4?4:7,corner:rows===4?4:8,weather:name.startsWith('mossy')?0.37:0,
  bend:0.78,openMortar:true,joint:name.startsWith('mossy')?3:5,depth:color==='43171e'?15:20
}));
cut('prismarine_bricks',k=>k.repeat(2,i=>{
  const face=[[0,-76],[28,-50],[29,71],[2,49],[-28,73],[-28,-50]];
  return k.wrap(64*i,64*i,k.facets(face,
    face.map(([x,y])=>[x*0.77-2,y*0.83-3]),i?'529e8f':'57b0a1',27),89);
}));
cut('purpur_block',k=>k.bond('af80ae',{rows:2,columns:2,stagger:0,edge:11,openMortar:true}));
for(const wood of [true,false]) {
  const name=wood?'chiseled_wood_pillar':'purpur_pillar';
  const color=wood?'bf9558':'ad78af';
  cut(name+(wood?'_side':''),k=>pillar(k,color,wood));
  cut(name+'_top',k=>wood?k.bond(color,{rows:3,columns:3,stagger:0,openMortar:true,joint:6}):
    k.hole(k.plate(1,1,126,126,color,9)+k.plate(19,19,90,90,'96609b',11,-29),k.box(42,42,44,44)));
}
function pillar(k,color,wood) {
  const timber=wood?k.tile('oak',{color,angle:90,boards:3}):
    k.bond(color,{rows:1,columns:4,stagger:0,openMortar:true,edge:5,corner:3});
  return k.hole(timber,k.box(0,59,128,10))+
    k.hole(k.plate(24,8,80,112,k.shade(color,8),8),k.box(37,21,54,86));
}
for(const magma of [true,false])cut(magma?'magma':'gilded_blackstone',k=>k.use('rock')({
  openMortar:true,openPlanes:false,count:magma?13:10,seed:magma?91:44,gap:magma?0.19:0.077,
  rounded:magma?0.14:0.01,color:magma?'69302a':'302838',variation:21,depth:22,roughness:0.13
}));
cut('crying_obsidian',k=>{
  const {ribbon}=k.carving(18,0.53);
  let body=k.use('rock')({color:'302b43',depth:19,count:10,openPlanes:false,gap:0.1});
  const nodes=[[0,21],[18,21],[35,38],[55,34],[65,14],[83,16],[100,29],[112,21],[128,21]];
  for(const [shift,width] of [[0,10],[42,12],[84,9]]) {
    const path=ribbon(nodes.map(([x,y])=>[x,y+shift]),width,{edge:true});
    body=k.hole(body+path.band(-1.5,1.5,'140e25'),
      k.outline(path.side(-1).concat(path.side(1).reverse())));
  }
  return body;
});
function hewn(k,color,shape,n=9) {
  const base=k.use('rock')({color,count:n,depth:13});
  return k.hole(base+k.plate(8,8,112,112,color,8,-18)+k.move(1,3,k.path(shape,k.shade(color,32))),shape);
}
cut('chiseled_deepslate',k=>hewn(k,'434349','M16 45L50 51 42 73 21 69ZM77 52L111 44 106 68 87 73Z '+
  'M52 81L63 68 77 83 67 94 52 91Z')+k.repeat(4,i=>k.plate(28+19*i,101,14,16,'3b3b40',3)));
cut('chiseled_nether_bricks',k=>hewn(k,'451921','M36 48L53 52 49 62 37 61ZM74 53L92 47 91 61 76 62Z '+
  'M44 83L62 74 84 84 61 81Z')+k.joint(0,'351219',14,'49222a',12));
cut('chiseled_polished_blackstone',k=>hewn(k,'383044','M31 56L48 52 45 68 34 68ZM92 52L99 67 '+
  '84 69 79 55Z')+k.plate(46,65,36,26,'241e31',4,-17)+k.disk(56,77,4,'14121b')+
  k.disk(73,77,4,'14121b'));
cut('chiseled_sandstone',k=>hewn(k,'ecdb9d','M28 30H54V56H28ZM74 30H100V56H74Z '+
  'M34 88V66H56V55H73V66H95V89L80 85 79 77 50 77 49 88Z')+
  k.path('M9 98H117L97 109 74 104 61 115 47 105 27 112Z','c9ac6b'));
cut('chiseled_red_sandstone',k=>hewn(k,'c67e42','M49 39L58 41 57 50 48 48ZM71 41L82 40 79 50 70 50Z')+
  k.path('M12 49L38 42 42 56 84 57 89 42 114 49 105 62 71 68 74 85 65 109 54 91 56 68 23 64Z','a15c2a')+
  k.path('M32 72L94 73 80 80 59 77 43 82ZM36 88L87 89 76 95 45 97Z','e39f5d'));
cut('chiseled_stone_bricks',k=>k.hole(k.use('rock')({color:'797578',depth:12})+
  k.plate(8,8,112,112,'817d7c',10)+k.plate(21,21,86,86,'706c70',8,-27)+k.disk(64,64,35,'686463',7),
  k.outline(k.regular(64,64,23,5,0.21))));
function tuff(k,style) {
  const {ribbon}=k.carving(37,0.43);
  let body=k.use('rock')({color:'65685b',depth:16,count:12});
  const rails=k.repeat(2,i=>k.turn(180*i,k.repeat(5,j=>k.plate(3+25*j,-2,20,j%2?28:18,'62675f',4))));
  if(style!=='top')body=k.hole(body,k.box(0,0,128,21)+' '+k.box(0,107,128,21))+rails;
  if(style==='bricks')return body+k.plate(4,28,120,72,'747569',8,-16);
  const path=style==='top'?[[9,18],[95,15],[112,27],[109,105],[94,115],[21,109],[17,40],
    [80,34],[91,72],[51,85],[42,58],[65,57]]:[[0,64],[17,64],[23,35],[56,32],[66,62],[41,61],[47,47]];
  const curve=ribbon(path,10,{edge:true});
  const mask=k.outline(curve.side(1).concat(curve.side(-1).reverse()));
  if(style==='top')return k.hole(body+curve.band(-1.63,1.5,'353a37'),mask);
  const inner=k.repeat(2,i=>k.turn(i*180,curve.band(-1.72,1.59,'333933')));
  return k.hole(body+inner,mask+' '+k.outline(curve.side(1).concat(curve.side(-1).reverse())
    .map(([x,y])=>[128-x,128-y])));
}
for(const suffix of ['','_top','_bricks'])cut('chiseled_tuff'+suffix,k=>tuff(k,suffix.slice(1)));
for(const on of [false,true])cut('observer_back'+(on?'_on':''),k=>k.hole(k.tile('stone')+
  k.joint(0,'776f65',13)+k.disk(64,64,29,'655a51',5,-33)+k.disk(64,64,20,on?'ef2a1e':'621714',5,21),
  k.outline(k.regular(64,64,11,5))));
solid('matte_temp',k=>k.sheet(['d5d9d8','b6b9b9','9fa3a2'].map(color=>[k.fill(color)+k.plate(0,0,128,128,color,11)+
  k.gloss(-10,0,124,128)])));
module.exports=recipes;

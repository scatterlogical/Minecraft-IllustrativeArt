'use strict';
// The same host material is visible through every opening, regardless of the selected Athena quadrant.
function mineral(use,c,kind) {
  const {rectangle,shade,polygon,group,move,wrap,random,facets}=use('core');
  const {fill}=use('surface');
  const {repeat,plate,sheen}=use('decor/instruments');
  const rock=(count,depth,options={})=>use('rock')({color:c,count,depth,...options});
  const brick=(rows,columns)=>use('masonry')({color:c,mortar:shade(c,-36),rows,columns,edge:4,bounded:true});
  if(kind==='bricks')return brick(4,2);
  if(kind==='stone_bricks')return brick(2,1);
  if(kind==='planks')return use('timber')({color:c,boards:4,depth:21});
  if(kind==='stone')return rock(18,15);
  if(kind==='cobblestone')return rock(20,21,{openPlanes:false,gap:.044,variation:16,rounded:.23});
  if(kind==='quartz')return plate(c)+sheen('ffffe9',.1);
  if(kind.startsWith('redstone_lamp')) {
    const on=kind.endsWith('_on'),trim=shade(c,-76);
    const lattice=on?shade(c,-17):shade(c,-55),glass=shade(c,on?54:-34);
    const lead=polygon([[7,9],[12,9],[58,54],[58,60]],lattice);
    const crossing=lead+group('translate(64 0) scale(-1 1)',lead);
    const lens=rectangle(7,8,50,112,glass)+rectangle(12,13,40,102,'ffefc4',on?.23:.03)+
      polygon([[7,16],[21,8],[32,8],[7,42]],'fff3d1',on?.39:.08)+
      crossing+move(0,29,crossing)+move(0,59,crossing);
    return fill(trim)+lens+move(64,0,lens)+use('hardware').strap(57,0,14,128,'6e5236',24)+
      use('hardware').corners(shade(c,23),7,9);
  }
  if(kind==='glowstone')return rock(52,30,{openPlanes:false,gap:.08,variation:51,coreLight:27,rounded:.1});
  if(kind==='soul_sand') {
    const soil=rock(12,13,{openPlanes:false,rounded:.26,variation:11,gap:.015});
    const face=polygon([[0,-20],[-16,-10],[-14,12],[-6,20],[11,12],[16,-9]],shade(c,-18),.72)+
      polygon([[-12,-3],[-5,-8],[-2,-1],[-4,4],[-9,5],[1,11],[6,8],[8,12],[0,15]],shade(c,-41))+
      polygon([[4,-6],[9,-8],[12,-4],[10,1],[5,2]],shade(c,-48));
    return soil+repeat(6,i=>wrap((27+67*i)%128,(8+45*i)%128,group('rotate('+(i*66-52)+')',face),28));
  }
  if(['redstone_block','lapis_block','coal_block','obsidian'].includes(kind)) {
    const coal=kind==='coal_block',obsidian=kind==='obsidian';
    const roll=random(coal?75:obsidian?24:31);
    const darkDye=c==='2c2738',offset=coal?-33:obsidian?-47:0;
    const pigment=shade(c,darkDye?offset*.46:offset),dark=shade(pigment,-36);
    const scales=({redstone_block:4,lapis_block:5,coal_block:4,obsidian:3})[kind];
    const pitch=128/scales;
    const mosaic=repeat(scales*scales,i=>{
      const side=pitch*(.84+roll()*.24);
      const ink=shade(pigment,(roll()-.4)*31);
      const form=[[-.48,-.3],[-.23,-.5],[.44,-.47],[.51,.29],[.17,.49],[-.46,.35]];
      const crystal=form.map(([x,y])=>[side*(x+.15*roll()),side*(y+.1*roll())]);
      const tile=facets(crystal,crystal.map(([x,y])=>[x*.63,y*.64]),ink,34)+
        polygon([[-side*.27,-side*.17],[side*.15,-side*.27],[0,-side*.16]],shade(ink,26));
      return wrap(i%scales*pitch,Math.floor(i/scales)*pitch,group('rotate('+(roll()*75-44)+')',tile),pitch);
    });
    return fill(dark)+mosaic+(kind==='redstone_block'?use('decor/instruments').frame(c,7):'');
  }
  throw Error(kind);
}
function glass(use,kind,role) {
  const {polygon,move,rectangle,bevel,shade,spiral}=use('core');
  const {radial,repeat,band}=use('decor/instruments');
  const {path}=use('surface');
  const trim={
    carved_glass:'97c1d0',edged_glass:'b4d6da',glass_bricks:'a2c9d9',golden_edged_glass:'dfaa45',
    heart_glass:'e65481',obsidian_glass:'4d3d64',ethereal_glass:'cee0e3',inverted_ethereal_glass:'90b3c2',
    ineffable_glass:'d5e1de',inverted_ineffable_glass:'a4c2cb',patterned_glass:'9dbfcd',redstone_glass:'bd3736',
    swirling_glass:'a2cace',thickened_glass:'b3cdd4',reinforced_dark_glass:'514364',glowing_glass:'ebcf88',
    dark_ineffable_glass:'52525a',block_of_unstable_ingot:'ededff'
  }[kind];
  if(!trim)throw Error(kind);
  const dark=kind.includes('dark'),glow=kind==='glowing_glass';
  const body=dark||glow?rectangle(0,0,128,128,glow?'e4bd64':'161522',(glow?150:177)/255):'';
  const glyph=d=>path(d,trim);
  const loop=pos=>move(pos,0,glyph('M15 28L29 14L53 18L60 40L42 59L18 54ZM22 31L25 48L40 52L53 39L48 24L31 21Z')
    .replace('<path','<path fill-rule="evenodd"'));
  let mark='';
  if(kind==='heart_glass')mark=glyph('M62 36L43 22L24 29L18 53L32 81L65 108L104 68L110 42L94 24L77 23Z '+
    'M63 45L81 30L92 30L104 44L98 65L65 99L36 75L24 52L29 34L42 29Z').replace('<path','<path fill-rule="evenodd"');
  if(kind==='glass_bricks')mark=move(0,57,band(trim,12))+rectangle(59,66,10,62,trim)+rectangle(0,0,8,61,trim)+
    rectangle(120,0,8,61,trim)+move(0,123,rectangle(0,0,128,5,trim))+rectangle(0,0,128,5,trim);
  if(kind==='block_of_unstable_ingot')mark=glyph('M24 62L41 44L82 42L105 62L85 82L42 84ZM33 62L45 76L80 74'+
    'L96 62L79 49L43 51Z').replace('<path','<path fill-rule="evenodd"')+use('hardware').disk(64,63,12,trim,7);
  if(kind==='carved_glass')mark=loop(0)+loop(57)+glyph('M58 38L70 38L67 65L92 84L92 106L83 95L83 84L64 74'+
    'L42 85L42 102L33 97L35 80L59 66Z');
  if(kind==='patterned_glass')mark=radial(4,glyph('M0 62L60 0H68L0 70Z'));
  if(kind==='swirling_glass')mark=radial(4,spiral(19,20,34,31,1.7,5,trim,.53));
  if(kind==='ethereal_glass')mark=radial(4,spiral(31,31,29,26,1.72,5,trim,.91)+
    polygon([[9,33],[17,29],[27,38],[19,43]],shade(trim,19)));
  if(kind==='inverted_ethereal_glass'&&role==='standalone')mark=spiral(64,64,50,51,2.1,5,trim);
  if(kind==='ineffable_glass'&&role==='particle')mark=radial(4,glyph('M0 38L16 37L25 22L15 9L5 10L4 15L15 16L16 23'+
    'L12 29H0Z'));
  const w=kind.includes('edged')||kind.includes('obsidian')||kind.includes('reinforced')?14:8;
  let side=band(trim,w),corner=bevel(0,0,w,w,1,2,trim);
  if(kind==='inverted_ethereal_glass'&&role!=='standalone') {
    side+=move(0,16,band(trim,7))+move(0,31,band(trim,7));
    corner+=spiral(21,23,22,24,1.6,5,trim,2.1);
    if(role==='particle')return radial(4,repeat(3,i=>{
      const inset=[0,16,31][i],line=i===0?8:7;
      return glyph('M'+inset+' 64V'+(inset+7)+'L'+(inset+7)+' '+inset+'H64V'+(inset+line)+'H'+
        (inset+11)+'L'+(inset+line)+' '+(inset+11)+'V64Z');
    }));
  }
  if(kind==='edged_glass') {
    side+=move(0,19,band(trim,6));
    corner+=bevel(17,17,9,9,1,2,trim);
  }
  if(kind==='redstone_glass'||kind==='inverted_ineffable_glass'||kind==='dark_ineffable_glass') {
    const tooth=polygon([[8,6],[18,6],[18,22],[25,22],[19,32],[8,29]],trim);
    side+=repeat(4,i=>move(32*i,0,tooth));
    corner+=tooth+polygon([[4,6],[31,8],[29,19],[6,17]],trim);
  }
  return body+mark+edges(use,role,side,corner);
}
function edges(use,role,side,corner) {
  const {turn}=use('core');
  const {radial}=use('decor/instruments');
  const pair=side+turn(180,side);
  switch(role) {
    case 'standalone':
    case 'particle':return pair+turn(90,pair);
    case 'center':return radial(4,corner);
    case 'vertical':return turn(90,pair);
    case 'horizontal':return pair;
    case 'empty':return '';
    default:throw Error(role);
  }
}
function connected(use,kind,role,time) {
  if(kind.includes('glass')||kind==='block_of_unstable_ingot')return glass(use,kind,role);
  const {shade,turn,rectangle,bevel,polygon,move,group}=use('core');
  const {band,repeat,rainbow,sheen,radial}=use('decor/instruments');
  const c={
    block_of_evil_infused_iron:'34303a',border_stone:'949197',crossed_stone:'918e91',diagonal_wood:'c49656',
    edged_stone_bricks:'89848a',eminence_stone:'6e518a',ender_infused_obsidian:'282038',ender_sand_alloy:'ded398',
    frosted_stone:'80a2d5',gravel_bricks:'968580',gravel_road:'958887',magical_planks:'c49253',
    polished_stone:'969299',quartzburnt:'282b37',rainbow_stone:'aa669d',stoneburnt:'56515b'
  }[kind];
  if(!c)throw Error(kind);
  let field,edge=shade(c,-27),w=10;
  if(kind==='rainbow_stone')return rainbow(time)+
    edges(use,role,rectangle(0,0,128,8,'211d36',.18),rectangle(0,0,8,8,'211d36',.18));
  if(kind==='block_of_evil_infused_iron') {
    field=rectangle(0,0,128,128,c)+sheen('fff3f8',.045);
    edge='d6be77';
  } else if(kind==='diagonal_wood') {
    // Each tile step crosses one full period along and across the 45-degree grain.
    const boards=use('timber')({color:c,boards:3,grain:2});
    const period=repeat(4,i=>move(i%2*128,Math.floor(i/2)*128,
      '<g clip-path="url(#boards)">'+boards+'</g>'));
    field='<defs><clipPath id="boards"><rect width="128" height="128"/></clipPath></defs>'+
      rectangle(0,0,128,128,c)+turn(45,group('translate(-26.51 -26.51) scale(.707106781)',period));
    const key=polygon([[0,22],[22,22],[22,0],[34,0],[34,34],[0,34]],'765025')+
      polygon([[0,25],[25,25],[25,0],[31,0],[31,31],[0,31]],'ebd28a');
    field+=radial(4,key);
  } else if(kind==='magical_planks')field=use('timber')({color:c,boards:4,grain:2});
  else if(kind==='edged_stone_bricks'||kind==='gravel_bricks')field=mineral(use,c,'bricks');
  else if(kind==='eminence_stone')field=rectangle(0,0,128,128,shade(c,-35))+
    repeat(4,i=>move((i%2)*64,Math.floor(i/2)*64,bevel(1,1,62,62,6,6,c)+bevel(13,13,38,38,4,5,c,-25)));
  else if(kind==='ender_infused_obsidian')field=use('rock')({color:c,depth:17,openPlanes:false,gap:.05})+
    repeat(4,i=>turn(90*i,polygon([[0,48],[22,31],[32,33],[35,13],[44,0],[43,26],[29,42]],'1d716e')));
  else if(kind==='ender_sand_alloy'||kind==='gravel_road')field=use('granular')({color:c,segmented:true,
    stones:kind==='gravel_road'?56:0,grit:kind==='gravel_road'?0:24});
  else if(kind==='polished_stone')field=use('rock')({color:c,count:13,depth:6});
  else if(kind==='quartzburnt')field=rectangle(0,0,128,128,c)+
    repeat(4,i=>move(32*i,0,polygon([[-128,128],[0,0],[9,0],[-119,128]],'fffee8',.046)))+
    repeat(5,i=>move(32*i,0,polygon([[0,128],[128,0],[137,0],[9,128]],'fffee8',.046)));
  else field=mineral(use,c,'stone');
  if(kind==='frosted_stone')edge='9cdae3';
  if(kind==='polished_stone'||kind==='quartzburnt') {
    edge=shade(c,-7);
    w=6;
  }
  if(kind==='border_stone')w=41;
  if(kind==='gravel_road'||kind==='gravel_bricks') {
    const stone=use('decor/geometry');
    const edge=stone.ashlar(stone.ramp('766865'),0,0,128,30);
    return field+edges(use,role,edge,stone.ashlar(stone.ramp('766865'),0,0,35,30));
  }
  if(kind==='crossed_stone')return field+edges(use,role,move(0,18,band(edge,11)),
    polygon([[0,18],[18,18],[18,0],[29,0],[29,29],[0,29]],edge));
  if(kind==='magical_planks')edge='cb9029';
  const trim=band(edge,w);
  const gilding=kind==='magical_planks'?radial(4,bevel(0,0,13,13,2,3,'ffda55')):'';
  return field+edges(use,role,trim,bevel(0,0,w,w,2,2,edge))+
    (['particle','center'].includes(role)?gilding:'');
}
function compressed(use,level) {
  const {regular,path}=use('surface'),{outline}=use('hardware');
  const {rectangle}=use('core');
  const {radial}=use('decor/instruments');
  const ink='0d0c11';
  if(level<3) {
    return use('surface').compose({body:radial(4,rectangle(0,0,level===1?43:128,7,ink)+
      (level===1?rectangle(85,0,43,7,ink):'')),opacity:150/255});
  }
  const radius=63-(level-3)*2.18;
  const opening=r=>outline(regular(64,64,r,12,Math.PI/12));
  const shade=(r,opacity)=>path('M0 0H128V128H0Z '+opening(r),ink,opacity)
    .replace('<path','<path fill-rule="evenodd"');
  const darkness=[212,212,212,237,248,248,248,248,252,252,254,254,255,255][level-3];
  return (level===16?rectangle(0,0,128,128,ink,150/255):'')+shade(radius+3,darkness/255)+
    path(opening(radius+3)+' '+opening(radius),ink,.58).replace('<path','<path fill-rule="evenodd"');
}
module.exports={connected,mineral,compressed};

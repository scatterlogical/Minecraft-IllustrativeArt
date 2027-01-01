'use strict';
const ores={
  coal:['27202e','a59eac',12,6,.99],copper:['b26a44','ffcf9b',15,5,1.34,'51aa91'],
  diamond:['38c9c4','cafff4',9,5,1],emerald:['1abe63','aeffb2',7,6,.76],
  gold:['f5b125','fff37c',10,5,1.14],iron:['c29883','f7e6c8',11,5,1.22],
  lapis:['2353be','7fc7ff',13,6,.9],redstone:['bf1624','ff8581',12,5,1.14]
};
function substrate(ctx,blue) {
  return ctx.use('rock')({color:blue?'10313a':'30262a',depth:blue?9:12,stretch:blue?1.3:1.22,
    count:14,seed:blue?61:93,chipping:.83,variation:6});
}
function chisel(ctx,blue) {
  const {polygon,move,shade,spiral}=ctx.use('core');
  const color=blue?'1a4750':'403239';
  const cut=ctx.use('cut')({color,depth:18,width:10,seed:26});
  const ip=blue?'072328':'1c151c';
  function motif(c) {
    if(blue)return spiral(63,65,42,43,1.77,11,c,.32)+
      polygon([[19,37],[26,20],[61,20],[37,27]],c);
    const half=polygon([[23,34],[42,26],[54,39],[53,61],[48,84],[29,76],[23,59],[39,65],
      [43,47],[30,43]],c);
    return half+'<g transform="translate(128 0) scale(-1 1)">'+half+'</g>'+
      polygon([[53,78],[63,52],[76,79],[65,100]],c);
  }
  return cut+move(0,4,motif(shade(color,22)))+motif(ip);
}
module.exports=function register(face) {
  for(const blue of [false,true]) {
    const k=blue?'sculk_stone':'gloomslate',color=blue?'173740':'372d2f';
    const mortar=blue?'071d25':'130e12';
    face(k,'opaque',ctx=>substrate(ctx,blue));
    for(const [name,[tone,glint,count,sides,aspect,patina]] of Object.entries(ores)) {
      face(k+'_'+name+'_ore','opaque',ctx=>ctx.use('ore')({host:substrate(ctx,blue),count,
        color:tone,glint,sides,aspect,patina,seed:count*9+sides,scale:1.12,tilt:blue?12:-12}));
    }
    face('cobbled_'+k,'opaque',ctx=>ctx.use('rock')({color,seed:43,count:19,depth:15,openPlanes:false,
      rounded:.15,roughness:.41,gap:.048,bevel:.33,variation:11}));
    face('polished_'+k,'opaque',ctx=>ctx.use('cut')({color,width:6,depth:13}));
    face('smooth_'+k,'opaque',ctx=>ctx.use('rock')({color,count:7,stretch:1.65,depth:5}));
    face('chiseled_'+k,'opaque',ctx=>chisel(ctx,blue));
    for(const [key,rows,columns,stagger,edge] of [[k+'_bricks',4,2,.5,4],
      [k+'_tiles',4,4,.5,3],['cut_'+k,2,2,0,6]]) {
      face(key,'opaque',ctx=>ctx.use('masonry')({color,rows,columns,stagger,edge,mortar,seed:blue?68:37,
        corner:4,variation:9,depth:15,joint:2,bend:.59}));
    }
  }
  face('enriched_gloomslate_bricks','opaque',ctx=>{
    const {polygon,move}=ctx.use('core');
    const fissure=[[0,63],[42,61],[65,65],[69,30],[95,25],[97,0],[105,0],[101,33],[75,37],[72,64],
      [98,61],[128,63],[128,70],[96,69],[66,73],[53,70],[49,107],[45,123],[45,96],[42,70],[0,70]];
    return ctx.use('masonry')({color:'38292c',rows:2,columns:2,edge:5,mortar:'160e13',depth:14})+
      move(0,3,polygon(fissure,'07474e'))+polygon(fissure,'50cfcd');
  });
  face('echo_soil','opaque',ctx=>ctx.use('rock')({color:'292144',count:30,seed:113,depth:15,
    openPlanes:false,gap:.048,variation:17,rounded:.27}));
  face('sculk_grime','opaque',ctx=>ctx.use('composition/colony').colony({rim:'143640',eye:'102838',
    flash:'234152',rows:4}));
  face('sculk_grime_bricks','opaque',ctx=>ctx.use('masonry')({color:'244249',rows:2,columns:2,
    mortar:'0b2027',corner:7,weather:.3,depth:19}));
  face('gloomy_sculk','opaque',(ctx,i)=>ctx.use('composition/colony').colony({
    base:'1c1414',rim:'311c19',eye:'47251a',flash:'ee8f23',power:[0,.3,1,.55][i]}));
  face('glooming_sculk_top','opaque',ctx=>ctx.use('composition/colony').colony({rim:'0e2631',flash:'17434d'}));
  face('glooming_sculk','opaque',ctx=>{
    const {polygon}=ctx.use('core');
    return substrate(ctx,false)+polygon([[0,0],[128,0],[128,45],[104,37],[81,61],[77,97],[66,84],[60,53],
      [34,63],[21,43],[0,45]],'08202b')+polygon([[0,0],[128,0],[128,33],[91,28],[73,62],[65,35],
      [34,45],[27,33],[0,33]],'10404a');
  });
  for(const k of ['blooming_moss_block','blooming_sculk_stone_top','blooming_sculk_stone'])face(k,'opaque',ctx=>{
    const moss=k==='blooming_moss_block';
    const field=ctx.use('composition/colony').colony({base:moss?'11999e':'0b8a9a',rim:moss?'2accca':'13b2bf',
      eye:'25c3c6',flash:'66eddb',rows:moss?6:5});
    if(k!=='blooming_sculk_stone')return field;
    return substrate(ctx,true)+ctx.use('surface').compose({body:field,
      mask:'M0 0H128V46L109 60L100 52L91 70L82 63L79 38L60 45L48 73L36 51L18 60L9 43L0 46Z'});
  });
};

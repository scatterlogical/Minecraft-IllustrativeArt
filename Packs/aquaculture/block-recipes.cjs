'use strict';

// The composter model samples a two-unit ledge and the same central opening at eight fill heights.
const aperture='M16 16H112V112H16Z';
const timber='44634d';
const entries=[];
const add=(key,alpha,draw,checks={})=>entries.push({key:'block/'+key,alpha,draw,...checks});

add('worm_farm_top','cutout',({use})=>{
  const {compose}=use('surface');
  const {polygon,turn}=use('core');
  const {bolt}=use('hardware');
  let body=use('frame')({color:timber,width:16,plates:0,chipping:0.38});
  for(let i=0;i<4;i++)body+=turn(i*90,polygon([[17,5],[45,7],[67,4],[50,9]],'71906a')+
    bolt(8,8,4,'817f60'));
  return compose({body,mask:aperture,reverse:true});
});

add('worm_farm_bottom','opaque',({use,tile})=>use('frame')({
  fill:tile('oak',{color:timber,boards:3,grain:2,depth:15,angle:90}),
  color:'304f3d',width:12,plates:0,chipping:0.41
}));

add('worm_farm_side','opaque',({use,tile})=>{
  const {rectangle,polygon,move}=use('core');
  const {bolt}=use('hardware');
  let body=rectangle(0,0,128,128,'241d16');
  for(let i=0;i<4;i++) {
    const board=tile('oak',{seed:86+i,boards:1,color:timber,depth:19,grain:3,groove:14});
    const plank='<svg width="128" height="25" viewBox="0 0 128 128" preserveAspectRatio="none" '+
      'overflow="hidden">'+board+'</svg>';
    body+=move(0,i*34,plank+polygon([[0,1],[52,1],[34,4],[12,3]],'749672')+
      bolt(8,11,4,'949278')+bolt(120,11,4,'949278'));
  }
  return body;
});

add('worm_farm_compost','cutout',({use})=>{
  const {compose}=use('surface');
  const {polygon}=use('core');
  const soil=use('soil')({color:'402b1a',seed:71,count:20,depth:12});
  const worm=(x,y,angle)=>use('core').group('translate('+x+' '+y+') rotate('+angle+')',
    polygon([[0,2],[4,-3],[11,-5],[16,-4],[24,4],[30,4],[26,9],[19,8],[12,1],[6,1],[2,5]],'85435c')+
    polygon([[0,2],[5,-3],[12,-5],[17,-3],[8,-2],[3,2]],'d49284')+
    polygon([[17,0],[23,3],[27,4],[22,6]],'cd7885'));
  return compose({body:soil+worm(29,42,15)+worm(88,49,56)+worm(45,95,-43),mask:aperture});
});

// Neptunium uses the same framed jewel construction as the mineral storage blocks, with a wave incision.
add('neptunium_block','opaque',({use,tile})=>{
  const {facets,octagon,polygon,move,turn}=use('core');
  const {bolt}=use('hardware');
  let body=tile('oak',{color:'68492c',depth:11,boards:2,grain:1,seed:73});
  for(let i=0;i<4;i++)body+=turn(i*90,
    use('core').bevel(0,0,24,24,0,3,'67624d')+bolt(12,12,7,'a79c72'));
  body+=facets(octagon(12,12,104,104,21),octagon(24,24,80,80,12),'33dfba',59,'2fdfbc')+
    polygon([[15,35],[33,13],[94,13],[82,17],[35,18],[28,29],[36,25],[28,40],[25,83]],'97ffe9')+
    polygon([[35,103],[90,102],[102,87],[102,53],[106,90],[91,106]],'16a797');
  const wave=[[32,77],[47,70],[59,50],[76,44],[92,52],[79,51],[68,59],[76,73],[90,69],
    [79,81],[62,79],[51,73],[44,78]];
  return body+move(0,3,polygon(wave,'13af9c'))+polygon(wave,'80ffe2');
});

// The JAR ships this trap sprite without a corresponding block model. Preserve all 25 openings.
add('fish_trap','cutout',({use})=>{
  const {rectangle,turn}=use('core');
  const {bolt}=use('hardware');
  let slats='';
  for(let x=0;x<128;x+=24)slats+=rectangle(x,0,8,128,'28252a')+
    rectangle(x+1,0,5,128,'54483b')+rectangle(x+1,0,2,128,'77634c');
  let body=slats+turn(90,slats);
  for(let i=4;i<128;i+=24)for(let j=4;j<128;j+=24)body+=bolt(i,j,3.5,'85847a',5);
  return body;
});
module.exports=entries;

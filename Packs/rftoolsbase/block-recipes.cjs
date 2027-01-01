'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');

function hosts(ctx,dimension) {
  if(dimension==='overworld')return ctx.use('rock')();
  if(dimension==='end')return ctx.use('rock')({seed:56,count:19,color:'eee9af',depth:39,openPlanes:false,
    chipping:0.3,variation:8,bevel:0.25,roughness:0.18,gap:0.015});
  if(dimension!=='nether')throw Error(dimension);
  // Lobed folds of dark red stone. Continue the same height and tangent at both boundaries.
  const {rectangle,group,move}=ctx.use('core');
  let body=rectangle(0,0,128,128,'330d10');
  for(let i=-1;i<=3;i++) {
    const curl=i%2?
      'M0 -1 C0 25 -29 26 -14 47 S21 43 12 68 S-24 75 -9 99 Q0 110 0 129':
      'M0 -1 C0 25 -25 15 -14 34 S20 31 12 57 S-25 63 -9 86 Q0 101 0 129';
    const ribbon=(w,c)=>'<path d="'+curl+'" fill="none" stroke="#'+c+'" stroke-width="'+w+'"/>';
    body+=move(32+i*64,0,ribbon(32,'4e1111')+ribbon(22,'641918')+group('translate(-2 0)',ribbon(9,'77201f')));
  }
  return body;
}

function infuser(ctx) {
  const {housing,socket,teeth}=ctx.use('composition/rftools');
  const {polygon,turn,facets}=ctx.use('core');
  const shard=facets([[24,39],[48,22],[54,42],[44,49],[26,47]],
    [[28,40],[46,28],[50,41],[43,45],[29,44]],'52babd',47,'96efe8')+
    polygon([[28,40],[46,28],[43,40]],'edfffe')+polygon([[43,40],[50,41],[43,45]],'72c9d1');
  return housing('open')+socket(15,15,98,75,'173139')+
    [0,90,180,270].map(a=>'<g transform="translate(10.88 -0.12) scale(0.83)">'+turn(a,shard)+'</g>').join('')+teeth();
}

const skins={'base/machinebottom':'bottom','base/machineside':'side','base/machinesidec':'top',
  'base/machinetop':'top',top:'top'};
const dimensions=['overworld','end','nether'];
const oreKey=d=>'ores/dimensionalshard_'+d;
const keys=[...Object.keys(skins),'information_screen','infuser',...dimensions.map(oreKey)];
module.exports=collection({keys},face=>{
  for(const [name,side]of Object.entries(skins))face(name,'opaque',ctx=>
    ctx.use('composition/rftools').housing(side,name.endsWith('sidec')?'563652':undefined));
  face('information_screen','opaque',ctx=>ctx.use('composition/rftools').housing('open')+
    ctx.use('core').bevel(9,9,110,110,5,3,'080911',-17));
  face('infuser','opaque',infuser);
  for(const d of dimensions)face(oreKey(d),'opaque',ctx=>ctx.use('ore')({
    seed:756,host:hosts(ctx,d),color:'9ef3fa',glint:'ffffff',count:10,aspect:1.28,tilt:-30,scale:0.93
  }));
});

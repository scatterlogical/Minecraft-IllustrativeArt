'use strict';
const {canopy}=require('./garden.cjs');

function glass(ctx,shape) {
  const {polygon,rectangle,turn}=ctx.use('core');
  let body=rectangle(0,0,128,128,'af9944',88/255);
  const gold='d4b857';
  const rim=rectangle(0,0,128,7,gold,0.50);
  if(shape==='corners') {
    for(const a of [0,90,180,270])body+=turn(a,polygon([[0,0],[14,0],[6,6],[0,14]],gold,0.59));
  } else {
    if(shape==='full'||shape==='horizontal')body+=rim+turn(180,rim);
    if(shape==='full'||shape==='vertical')body+=turn(90,rim)+turn(270,rim);
  }
  return body+polygon([[11,48],[13,38],[35,12],[50,11],[19,44]],'fff3aa',0.42)+
    polygon([[32,42],[54,17],[54,26],[38,42]],'fff8c5',0.29)+
    polygon([[89,118],[110,92],[117,91],[108,105]],'fff0aa',0.33);
}

module.exports=function skyroot(ctx,n) {
  const wood='726d47',dark='4a452b';
  const {rectangle,bevel,move}=ctx.use('core');
  const {shelf,hatch,sapling}=ctx.use('composition/grove');
  const {bolt,strap}=ctx.use('hardware');
  const timber=ctx.use('timber');
  const {compose}=ctx.use('surface');
  const book=(left,right)=>shelf(wood,18)+(left?bevel(0,0,9,128,0,2,wood,17):'')+
    (right?bevel(119,0,9,128,0,2,wood,17):'');
  const proxy='aether:block/construction/';
  switch(n) {
    case 'skyroot_log':return timber({bark:true,angle:90,boards:6,depth:23,color:'555034'});
    case 'skyroot_log_top':return timber({endgrain:true,color:'959061',depth:25});
    case 'skyroot_leaves':return canopy(ctx,n);
    case 'skyroot_sapling':return sapling(9,dark,'709441','98b450');
    case 'skyroot_planks':return timber({color:wood,boards:2,depth:23});
    case 'skyroot_trapdoor':return hatch(wood,'8f835b');
    case 'skyroot_door_top':
    case 'skyroot_door_bottom': {
      const top=n.endsWith('_top');
      let body=timber({color:wood,angle:90,boards:4});
      const y=top?17:0,end=top?128:111;
      for(const x of [0,108])body+=bevel(x,0,20,128,0,3,wood,17);
      if(top)body=compose({body,mask:'M20 24H108V91H20Z',reverse:true})+
        bevel(59,20,10,75,0,2,wood)+strap(18,53,92,9,wood,18);
      else body+=bevel(20,12,88,99,1,6,dark,-22)+bevel(27,19,74,86,1,3,wood);
      body+=strap(0,top?0:end,128,17,wood,22)+strap(0,top?91:y,128,13,wood,22);
      body+=strap(0,top?y:93,19,9,'564539',22)+bolt(7,top?21:97,4,'95826e');
      return body+(top?'':bolt(112,17,9,'c69643'));
    }
    case 'skyroot_bookshelf':return {body:book(true,true),mcmeta:{
      ctm:{ctm_version:1,proxy:proxy+'skyroot_bookshelf-ctmh'}}};
    case 'skyroot_bookshelf-ctmh':return {...ctx.sheet([[book(true,true),book(false,false)],
      [book(true,false),book(false,true)]]),companion:true,mcmeta:{ctm:{ctm_version:1,type:'ctmh',layer:'CUTOUT'}}};
    case 'quicksoil_glass':return {body:glass(ctx,'full'),mcmeta:{ctm:{ctm_version:1,type:'ctm',
      layer:'TRANSLUCENT',textures:[proxy+'quicksoil_glass-ctm']}}};
    case 'quicksoil_glass-ctm':return {...ctx.sheet([[glass(ctx,'open'),glass(ctx,'vertical')],
      [glass(ctx,'horizontal'),glass(ctx,'corners')]]),companion:true};
    case 'quicksoil_glass_pane_top':return move(56,0,rectangle(0,0,16,128,'cbaf53',0.62)+
      rectangle(1,0,4,128,'fff4be',0.32));
    default:throw Error(n);
  }
};

'use strict';

function torch(ctx) {
  const {rectangle,polygon}=ctx.use('core');
  const {bolt,tube,strap}=ctx.use('hardware');
  let body=tube(56,32,16,96,'59482a',22)+rectangle(52,40,24,25,'ebbf39')+
    polygon([[48,51],[57,30],[67,26],[81,44],[76,57],[65,61]],'f5da46')+
    polygon([[53,45],[62,32],[68,39],[64,52],[54,52]],'fff599')+
    polygon([[64,52],[68,39],[77,45],[68,54]],'fffbe0');
  for(let i=0;i<3;i++)body+=polygon([[53,65+i*6],[75,62+i*6],[75,68+i*6],[53,72+i*6]],
    ['af8137','845b23','765329'][i]);
  const models=ctx.use('composition/torch').models('aether','ambrosium_torch','ambrosium_wall_torch',
    'block/utility/ambrosium_torch');
  return {body:body+strap(53,79,22,5,'997439',24)+bolt(64,70,5,'dab545'),models};
}

module.exports=function altar(ctx,n) {
  const {bevel,rectangle,shade,polygon}=ctx.use('core');
  const {disk,bolt,strap}=ctx.use('hardware');
  const {fill}=ctx.use('surface');
  const wood='746d49',metal='a7a2a4',iron='696268';
  const board=()=>ctx.use('timber')({color:wood,boards:2,depth:21});
  const plate=(color,edge=6)=>fill(shade(color,-39))+bevel(1,1,126,126,4,edge,color,25);
  const half=(y,color)=>rectangle(0,y,128,64,shade(color,-43))+bevel(2,y+2,124,60,3,5,color,23);
  switch(n) {
    case 'ambrosium_torch':return torch(ctx);
    case 'altar_bottom':return board();
    case 'altar_side':return board()+rectangle(0,37,128,55,iron)+bevel(0,40,128,49,1,5,metal,24)+
      polygon([[12,78],[40,46],[58,46],[29,78]],'ede8ea',0.23);
    case 'freezer_side':return half(0,metal)+half(64,wood)+strap(0,58,128,9,iron,21);
    case 'freezer_top':return plate(metal)+bevel(12,12,104,104,1,6,'635e44',-30)+
      bevel(17,17,94,94,1,5,'929259',23)+bevel(36,52,56,24,5,5,'615733',-24)+
      strap(40,59,48,9,'c2b470',19);
    case 'incubator_side':return half(0,wood)+half(64,metal)+bevel(19,19,90,39,7,5,'433b2e',-22)+
      rectangle(26,26,76,24,'201918')+strap(0,59,128,7,iron,21);
    case 'incubator_top':return board()+disk(64,64,55,'524b33',12,-31,7)+disk(64,64,47,'201b18',12,13,4);
    case 'sun_altar_side':return ctx.use('masonry')({rows:2,columns:2,stagger:0,bounded:true,
      color:'97453d',mortar:'582424',depth:19})+strap(0,0,128,20,metal,24);
    case 'sun_altar_top': {
      let result=plate(metal)+bevel(12,12,104,104,7,6,iron,-31)+disk(64,64,44,'7e3926',10,22)+
        disk(64,64,36,'ee7c28',10,47)+disk(64,64,25,'5c3323',10,-28)+disk(64,64,18,'2c2423',8,-20);
      for(const x of [11,117])for(const y of [11,117])result+=bolt(x,y,6,'979296');
      return result;
    }
    default:throw Error(n);
  }
};

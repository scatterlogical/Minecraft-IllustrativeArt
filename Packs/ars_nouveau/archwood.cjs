'use strict';
const species={
  red:{bark:'513438',lit:'bd4939',vein:'ac5d4b',peeled:'886462',leaf:'bf3b2f',petal:'ff8234'},
  green:{bark:'333936',lit:'3bad55',vein:'438959',peeled:'726b7a',leaf:'3ca93e',petal:'b7dd4c'},
  blue:{bark:'363644',lit:'4585b7',vein:'4e7997',peeled:'766d87',leaf:'2854b2',petal:'79cdfc'},
  purple:{bark:'3e2e47',lit:'9555a5',vein:'855b94',peeled:'7f6f83',leaf:'8431a3',petal:'d262e1'}
};
const crops={blazing:'red',flourishing:'green',cascading:'blue',vexing:'purple'};

function botanical(ctx,key,i,t) {
  const {bevel,move,shade,polygon,spiral}=ctx.use('core');
  const {leaf,fruit,branch,sapling}=ctx.use('composition/grove');
  const {floret}=ctx.use('composition/fieldcrops');
  const {frame,boards}=ctx.use('composition/openings');
  const {strap,bolt}=ctx.use('hardware');
  const {fill}=ctx.use('surface');
  const chalk='88808f',bark='534854';
  const wood=key.match(/^(stripped_)?(red|blue|green|purple)_archwood_(log|leaves|sapling)(?:_(\d))?$/);
  if(wood) {
    const [,peeled,name,type,number]=wood;
    const index=Number(number||0),hues=species[name];
    if(type==='log')return ctx.use('composition/archwood')(ctx,index,!!peeled,t,{...hues,seed:49});
    if(type==='sapling')return sapling(31,bark,hues.leaf,hues.petal);
    return ctx.use('foliage')({form:'maple',color:hues.leaf,density:5,seed:index*23+15,size:0.94,variation:38});
  }
  if(key.startsWith('archfruit/')) {
    const [name,,,stage]=key.slice(10).split('_');
    const c=species[crops[name]],level=Number(stage);
    const w=[32,28,36][level],h=[32,48,64][level],cap=[32,24,32][level];
    const pod=bevel(0,0,w,h,4,4,c.leaf,25)+
      polygon([[5,9],[w*0.36,3],[w-3,6],[w-9,h*0.49],[4,h-5]],shade(c.leaf,22))+
      polygon([[5,9],[w*0.34,4],[w-9,7],[8,h*0.52]],c.petal);
    const stalk=bevel(0,0,w,h,2,2,c.vein,18)+polygon([[0,0],[w,0],[w/2,h*0.6]],c.petal);
    const core=level===0?move(0,32,pod):move(cap,h,bevel(0,0,cap,cap,3,3,c.leaf,27)+
      fruit(cap/2,cap/2,c.petal,cap*0.31));
    const sides=level===0?move(32,64,stalk)+move(64,32,stalk):move(0,0,stalk)+move(w,0,stalk);
    return fill(c.bark)+sides+core;
  }
  const berry=key.match(/^sourceberry\/sourceberry(\d)$/);
  if(berry) {
    const growth=Number(berry[1]);
    const green='236352';
    let body=leaf(55,128,green,-55,1.14)+leaf(58,128,'398259',47,1.23);
    if(growth)body+=branch(22,[[58,131],[65,105],[48,76],[43,51],[60,24],[90,21],
      [101,42],[86,54],[75,40,0.18]],6,green)+leaf(54,99,'307556',71,0.85);
    if(growth>=2)body+=move(83,42,spiral(0,1,19,19,1.37,6,'5bb784',0.2))+
      leaf(46,65,green,-54,0.85);
    if(growth===3)body+=fruit(83,55,'88239f',16)+fruit(42,80,'b446c5',11)+fruit(62,108,'6b2d96',9);
    return body;
  }
  const bloom=key.match(/^manabloom\/(?:manabloom_)?stage([1-4])(?:[_.]([12]))?$/);
  if(bloom) {
    const n=Number(bloom[1]),lean=[0,-1,1][Number(bloom[2]||0)];
    const center=63+lean*10,y=126-24*n;
    let body=branch(23,[[64,130],[58,117],[65+lean*6,129-n*14],[center,y]],5,'238276')+
      leaf(64,126,'399588',-65,0.74)+leaf(61,120,'327571',54,0.84);
    if(n>1)body+=leaf(center,y+17,'369989',45-lean*12,0.9)+fruit(center,y,'7c54b5',9);
    if(n>=3)body+=floret(center,y,'9861cc','e3c6ff',1.67);
    if(n===4)body+=branch(48,[[61,114],[36,82],[29,64]],4,'398779')+
      branch(73,[[62,103],[76,96],[90,78]],4,'398779')+
      floret(30,60,'8751ba','dec8ff',1.21)+floret(90,78,'b77cdb','f5ccff',1.05);
    return body;
  }
  switch(key) {
    case 'archwood_log':case 'stripped_archwood_log':return ctx.use('timber')({
      color:key.startsWith('stripped')?chalk:bark,bark:true,angle:90,boards:7,grain:2,depth:17});
    case 'archwood_log_top':case 'stripped_archwood_log_top':case 'log_oak_top':return ctx.use('timber')({
      color:key==='log_oak_top'?'b58253':chalk,endgrain:true,depth:20,seed:key.startsWith('stripped')?49:7});
    case 'archwood_planks':return ctx.tile('oak',{color:chalk,boards:4,grain:2});
    case 'archwood_door_bottom':case 'archwood_door_top': {
      const door=ctx.use('extension/furniture').door({style:'Manor',color:chalk,boards:4,depth:25,
        seed:17,trim:'665869'});
      return door[key.endsWith('top')?0:1][0];
    }
    case 'archwood_trapdoor':return boards(chalk,true)+frame('7a7081')+
      strap(0,22,44,14,bark,24)+strap(0,90,44,14,bark,24)+bolt(100,63,11,'c49c58');
    case 'sourceberry_sack_top':return ctx.use('composition/orchard').bin('berry','7f256e',82)+frame('641f52',128,9);
    case 'sourceberry_sack_bottom':return ctx.use('textile')({fabric:'canvas',color:'561e44',density:4});
    case 'sourceberry_sack_side':return ctx.use('textile')({fabric:'canvas',color:'731e54',density:4})+
      frame('4d204d',128,9)+leaf(65,58,'68538e',60,1.3)+fruit(64,75,'b150a8',26);
    default:throw Error(key);
  }
}
module.exports=botanical;

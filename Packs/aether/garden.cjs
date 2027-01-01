'use strict';
const pots=require('./pots.cjs');
const ores={
  ambrosium_ore:['f0ce32','fffdb4',9],gravitite_ore:['d56db9','ffd1f2',6],zanite_ore:['7543be','ecbeff',8]
};
const crowns={
  crystal_leaves:['6fc1d8','spear',7],crystal_fruit_leaves:['6fc1d8','spear',7],
  holiday_leaves:['57588a','spear',16],decorated_holiday_leaves:['57588a','spear',16],
  golden_oak_leaves:['e1af30','oak',18],skyroot_leaves:['739a48','broad',11]
};
function canopy(ctx,n) {
  const {fruit}=ctx.use('composition/grove');
  const [color,form,seed]=crowns[n];
  let body=ctx.use('foliage')({seed,form,color,density:6,spread:form==='spear'?130:360,angle:163,variation:43});
  if(n==='decorated_holiday_leaves'||n==='crystal_fruit_leaves') {
    const colors=n==='decorated_holiday_leaves'?['c63245','ecc852','38889c']:['bbf4ff'];
    for(const [i,[x,y]] of [[22,27],[74,101],[97,53]].entries()) {
      body+=fruit(x,y,colors[i%colors.length],i===1?11:8);
    }
  }
  return body;
}

function bush(ctx,potted,stem) {
  const {leaf,branch,fruit}=ctx.use('composition/grove');
  const {move,group,shade}=ctx.use('core');
  if(!stem) {
    let crown=ctx.use('foliage')({seed:19,form:'broad',density:5,size:0.98,color:'709445',variation:49});
    for(const [x,y] of [[21,21],[96,39],[42,80],[89,102]]) {
      crown+=leaf(x+7,y+1,'4e762e',62,0.7)+fruit(x,y,'395685',11)+fruit(x+7,y+9,'375d97',7);
    }
    if(!potted)return crown;
    return ctx.use('surface').compose({body:move(24,24,group('scale(0.625)',crown)),mask:'M24 24H104V104H24Z'});
  }
  const wood='504527';
  let body=branch(7,[[64,136,1.2],[63,103,1],[70,76,0.9],[61,48,0.75],[69,21,0.4]],8,wood);
  for(const [i,[x,y,dx,dy]] of [[64,111,-36,-21],[66,97,33,-25],[68,82,-38,-33],
    [62,59,31,-30],[63,43,-22,-22],[62,43,7,-23]].entries()) {
    const sign=Math.sign(dx),u=x+dx,v=y+dy;
    body+=branch(31+i,[[x,y,1],[x+dx*0.54,y+dy*0.35,0.7],[u,v,0.36]],5,wood);
    for(const a of [-31,14,65,102])body+=leaf(u,v,shade('80a64b',14*Math.sin(i+a)),a*sign,0.7);
    body+=leaf(x+dx*0.49,y+dy*0.33,'5f8a3e',-22*sign,0.78);
  }
  return potted?pots(ctx,body):body;
}

module.exports=function garden(ctx,n) {
  const {rectangle,polygon,shade}=ctx.use('core');
  const {sapling,fruit}=ctx.use('composition/grove');
  const {fill,compose}=ctx.use('surface');
  const {bolt}=ctx.use('hardware');
  const soil='66818a',stone=()=>ctx.use('rock')({color:'a09da4',seed:23,depth:17});
  if(Object.hasOwn(ores,n)) {
    const [color,glint,count]=ores[n];
    return ctx.use('ore')({host:stone(),color,glint,count,seed:10*count,aspect:1.1});
  }
  if(Object.hasOwn(crowns,n))return canopy(ctx,n);
  if(n.includes('berry_bush'))return bush(ctx,n.startsWith('potted'),n.endsWith('_stem'));
  if(n.startsWith('aether_grass')||n.startsWith('enchanted_aether_grass')) {
    const snow=n.endsWith('_snow'),enchanted=n.startsWith('enchanted');
    const color=snow?'d4e6eb':enchanted?'b7a443':'689e70';
    return ctx.use('cover')({seed:37,color,ground:soil,growth:snow?'snow':'grass',top:n.endsWith('_top'),
      density:28,height:23,thickness:12});
  }
  if(n.endsWith('_aercloud')||n==='aerogel') {
    const color={cold_aercloud:'f2f5ff',blue_aercloud:'a9deec',golden_aercloud:'f4ca73',aerogel:'9ca6c7'}[n];
    const glass=n==='aerogel';
    const wisps=glass?ctx.use('rock')({seed:17,color,count:9,depth:13}):
      ctx.use('surface').ripples(color,9,3,0.68,0.73,1);
    return compose({body:wisps,opacity:(glass?188:225)/255});
  }
  switch(n) {
    case 'holystone':return stone();
    case 'mossy_holystone':return stone()+ctx.use('cover')({color:'6b957b',growth:'moss',overlay:true,height:34});
    case 'icestone':return ctx.use('rock')({color:'cadce1',depth:25,variation:15,count:10,openPlanes:false});
    case 'holystone_bricks':return ctx.use('masonry')({color:'9c979b',mortar:'605a61',joint:3,bounded:true});
    case 'aether_dirt':return ctx.use('soil')({color:soil,seed:42});
    case 'aether_dirt_path_top':return ctx.use('soil')({color:'777e65',seed:27,depth:14});
    case 'aether_dirt_path_side': {
      const ground=ctx.use('soil')({color:soil,seed:42});
      const edge=polygon([[0,8],[128,8],[128,34],[102,28],[84,43],[55,31],[42,36],[14,28],[0,34]],'777e65');
      return rectangle(0,0,128,8,soil,41/255)+compose({body:ground+edge,mask:'M0 8H128V128H0Z'});
    }
    case 'aether_farmland':
    case 'aether_farmland_moist':return ctx.use('granular')({farmland:true,seed:17,depth:21,
      color:n.endsWith('moist')?'3b525d':'788993',stones:52});
    case 'quicksoil':return ctx.use('granular')({color:'edd58c',depth:14,bands:4});
    case 'golden_oak_log': {
      let trunk=ctx.use('timber')({color:'645434',boards:6,bark:true,angle:90,depth:25});
      for(const [x,y,r] of [[15,35,8],[60,18,6],[92,84,10],[57,98,7]])trunk+=fruit(x,y,'db8c22',r);
      return trunk;
    }
    case 'golden_oak_sapling':return sapling(8,'655139','c69d23','f2cf42');
    case 'stripped_skyroot_log':return ctx.use('timber')({color:'969267',bark:true,boards:5,grain:0,
      angle:90,depth:8,bend:0.46});
    case 'stripped_skyroot_log_top':return ctx.use('timber')({color:'a8a378',endgrain:true,depth:19});
    case 'white_flower':
    case 'purple_flower':return ctx.use('vegetation')({plant:'flower',petals:n==='white_flower'?8:5,
      color:'44753d',bloom:n==='white_flower'?'f6eeef':'8353b6',heart:n==='white_flower'?'deb448':'402166'});
    case 'ambrosium_block':
    case 'enchanted_gravitite':
    case 'zanite_block': {
      const c={ambrosium_block:'ead849',enchanted_gravitite:'cc48b3',zanite_block:'6031ad'}[n];
      const {bevel}=ctx.use('core');
      let body=fill(shade(c,-64))+bevel(3,3,122,122,8,8,c,28)+bevel(14,14,100,100,12,8,shade(c,20),40);
      body+=polygon([[22,62],[62,22],[88,22],[22,88]],'fff8e8',0.18);
      if(n==='zanite_block')for(const x of [11,117])for(const y of [11,117])body+=bolt(x,y,7,'b0a1c8');
      if(n==='ambrosium_block')body+=fruit(64,64,'fae668',36);
      return body;
    }
    default:throw Error(n);
  }
};
module.exports.canopy=canopy;

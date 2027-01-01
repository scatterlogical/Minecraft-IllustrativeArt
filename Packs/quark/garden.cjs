'use strict';
const flora={ancient:'ddba3b',blue_blossom:'4ea4dc',lavender_blossom:'b282c9',orange_blossom:'df7f37',
  red_blossom:'d75a62',yellow_blossom:'ebba31'};
const harvest={apple:'bd292e',golden_apple:'e6a72e',golden_carrot:'e7aa39',carrot:'db782b',potato:'c49b53',
  beetroot:'942338',berry:'cd333c',gunpowder:'66656b',cocoa_beans:'633725',nether_wart:'90242f',glowberry:'e79928'};
function mushroom(ctx,x,y,r,c) {
  const {move,polygon,shade,group}=ctx.use('core');
  const {tube}=ctx.use('hardware');
  return move(x,y,group('scale('+r+')',tube(-5,-39,10,39,'8e9985',30)+
    polygon([[-25,-30],[-20,-45],[-7,-54],[12,-53],[25,-37],[24,-29],[5,-25],[-15,-27]],shade(c,-53))+
    polygon([[-23,-34],[-18,-45],[-6,-54],[12,-53],[23,-34],[7,-30]],c)+
    polygon([[-15,-45],[-6,-54],[9,-52],[3,-42]],shade(c,58))));
}
function garden(ctx,key) {
  const {move,shade,rectangle,polygon,bevel,turn}=ctx.use('core');
  const {slots,scale}=ctx.use('composition/workcase');
  const {frame,boards}=ctx.use('composition/openings');
  const {leaf,branch,fruit,sapling}=ctx.use('composition/grove');
  const {floret}=ctx.use('composition/fieldcrops');
  const {compose}=ctx.use('surface');
  const {strap,tube,bolt,disk}=ctx.use('hardware');
  const {bin,produce}=ctx.use('composition/orchard');
  const wood='8c6036',green='467731';
  const tree=key.match(/^(.+)_(sapling|leaves)$/);
  if(tree) {
    const c=flora[tree[1]];
    if(!c)throw Error(key);
    if(tree[2]==='sapling')return sapling(77,'69452c',c,shade(c,22));
    return ctx.use('foliage')({color:c,form:tree[1]==='ancient'?'oak':'maple',density:6,seed:24});
  }
  const box=key.match(/^(.+)_(crate|sack)(?:_(top|bottom))?$/);
  if(box) {
    const c=harvest[box[1]];
    if(!c)throw Error(key);
    const crate=box[2]==='crate';
    const cloth=ctx.use('textile')({color:'997242',fabric:'wool'});
    const topping=box[1]==='gunpowder'?ctx.use('soil')({color:c,depth:13,count:28}):bin(box[1],c,415);
    const contents=box[1].endsWith('carrot')?topping+slots(4,i=>slots(3,j=>produce('pear',c,21+i*29,24+j*39,
      1.06,-22+i*18)+leaf(23+i*29,18+j*39,green,14,0.45))):topping;
    if(!crate) {
      const base=box[3]==='top'?contents:cloth;
      const seam=frame('795533',128,10);
      return base+seam+(box[3]?'':strap(10,17,108,9,'d3a76e',22)+produce(box[1],c,64,72,1.84));
    }
    if(box[3]==='bottom')return boards(wood,false)+frame(wood,128,12);
    if(box[3]==='top')return contents+frame(wood,128,11);
    return contents+slots(3,i=>strap(0,6+i*51,128,19,wood,23))+frame(wood,128,12);
  }
  if(key.startsWith('glow_shroom')) {
    const c='66dec1';
    switch(key) {
      case 'glow_shroom_block':return ctx.use('rock')({color:c,openPlanes:false,depth:14,count:14});
      case 'glow_shroom_block_inside':return ctx.use('rock')({color:'a4ab8a',depth:13,count:18});
      case 'glow_shroom_stem':return ctx.use('timber')({color:'8e9578',boards:4,bark:true,angle:90,depth:14});
      case 'glow_shroom_big':return mushroom(ctx,64,128,1.93,c)+mushroom(ctx,32,128,0.95,'63bb96');
      case 'glow_shroom_ring':return slots(4,i=>mushroom(ctx,18+i*31,128,0.55+i%2*0.24,'ccc68c'));
      case 'glow_shroom_small':return slots(3,i=>mushroom(ctx,29+i*37,128,i===1?1.24:0.77,c));
      case 'glow_shroom':return mushroom(ctx,65,128,1.53,c);
      default:throw Error(key);
    }
  }
  const sprig=(height,c=green)=>branch(74,[[60,132,1.1],[64,107],[57,124-height*0.63],[65,128-height,0.42]],4,c)+
    leaf(61,113,c,56,0.72)+leaf(63,119,c,-52,0.88);
  if(key.startsWith('potted/')) {
    const crop=body=>compose({body,mask:'M0 0H128V128H0Z'});
    const name=key.slice(7);
    const petals={lilac:'ab6dc9',peony:'ee94b1',rose:'bf1e32',pitcher_plant:'61acb5'};
    if(name==='sunflower') {
      const stem=branch(6,[[62,130],[66,97],[64,61]],6,green)+leaf(64,106,green,64,0.65);
      return stem+floret(112,80,'efb823','794324',1.45)+floret(112,112,'e3a02f','85943b',1.45);
    }
    if(petals[name]) {
      const c=petals[name];
      return sprig(83)+floret(65,45,c,'f8bd68',name==='lilac'?1.25:2.35)+
        (name==='lilac'?floret(47,61,c,'e98aae',1.02)+floret(73,28,c,'e9b7e0',0.94):'');
    }
    if(['carrot','potato','beetroot'].includes(name)) {
      const c=harvest[name];
      return sprig(32)+leaf(63,113,green,4,1.2)+produce(name==='carrot'?'pear':name,c,64,117,1.05);
    }
    if(['grass','tall_grass','wheat'].includes(name))return scale(28,23,72,105,crop(ctx.use('vegetation')({
      plant:name==='wheat'?'crop':'grass',bloom:'cfac4b',color:name==='wheat'?'ac973c':'78905b',
      density:name==='wheat'?5:7,stage:name==='grass'?2:6})));
    // Fruit on the right occupies independent model faces. Only cocoa uses crossed stems.
    if(name==='pumpkin'||name==='melon') {
      const c=name==='pumpkin'?'ea862f':'5c8934';
      return bevel(88,48,40,40,0,3,c,19)+disk(108,68,8,'765832',5,25,3)+
        rectangle(88,88,40,40,shade(c,-32))+slots(4,i=>tube(88+i*10,88,10,40,shade(c,i%2*19),25));
    }
    if(name==='cocoa_bean')return branch(19,[[34,72],[45,81],[66,81],[62,110]],6,'87512c')+
      leaf(61,86,'835b27',66,0.8)+bevel(104,72,24,24,0,3,'b16f37')+tube(104,96,24,32,'945526',28);
    if(name==='sea_pickle')return require('./pots.cjs')(ctx,
      tube(104,88,24,40,'79923a',25)+bevel(104,64,24,24,0,4,'758733')+
      disk(116,76,6,'52612d',6,18,2)+rectangle(96,120,8,8,'c5eb84'));
    if(['sugar_cane','nether_sprouts','nether_wart'].includes(name)) {
      const c={sugar_cane:'92bb51',nether_sprouts:'198679',nether_wart:'a1273c'}[name];
      return slots(3,i=>{
        const h=(name==='sugar_cane'?66:36)+[4,23,-3][i];
        return tube(40+i*16,128-h,14,h,c,26)+(name==='nether_wart'?fruit(46+i*16,127-h,c,11):
          strap(40+i*16,132-h,14,5,shade(c,36),21));
      });
    }
    if(name==='cave_vines'||name==='berries')return sprig(68)+slots(5,i=>leaf(59+6*i,79,green,i*61,0.83))+
      slots(3,i=>fruit(45+20*i,92-21*(i%2),name==='berries'?'c92235':'e9a42d',10));
    if(name==='glow_lichen')return scale(28,56,72,72,garden(ctx,'glow_lichen_growth'));
    const endStone=bevel(96,0,32,32,0,4,'d8c795',15)+disk(119,11,4,'b39174',5,15,1);
    if(name==='chorus_twist')return endStone+scale(21,27,86,101,garden(ctx,'chorus_twist'));
    if(name==='chorus_weeds')return endStone+scale(24,36,80,92,crop(garden(ctx,'chorus_weed1')));
    if(name==='chorus')return endStone+sprig(64,'5c355b')+
      leaf(56,94,'5d355f',-54,0.9)+fruit(65,55,'996699',15);
    throw Error(key);
  }
  if(key.startsWith('chorus_weed'))return ctx.use('vegetation')({plant:'grass',density:6,
    stage:[5,3,1][Number(key.at(-1))],color:'875675',bend:1.3});
  switch(key) {
    case 'chorus_twist':return branch(71,[[62,130],[56,105],[79,91],[90,61],[77,34],[47,28],[30,48],
      [33,75],[56,81],[66,64,0.2]],6,'8d5a79')+leaf(57,97,'935384',68,0.77);
    case 'cut_vine':return ctx.use('vegetation')({plant:'vine',density:4,seed:38,color:'808f70'});
    case 'glow_lichen_growth': {
      const gray='9cae9e';
      return branch(2,[[5,93],[22,97],[42,74],[61,66],[66,38],[94,21],[111,24,0.22]],7,gray)+
        branch(9,[[46,72],[30,56],[32,35],[17,23,0.25]],5,gray)+
        branch(17,[[61,66],[90,68],[104,98],[91,111,0.2]],7,gray)+
        branch(14,[[87,72],[109,61],[116,48,0.3]],4,gray)+
        slots(5,i=>fruit([29,67,43,90,104][i],[51,36,75,71,98][i],'c0d6ac',6));
    }
    case 'cactus_block':return rectangle(0,0,128,128,'2f5722')+slots(4,i=>
      tube(i*32,0,31,128,shade('54843a',i%2*8),24)+slots(3,j=>move(12+i*32,j*42+(i%2?27:14),
        disk(0,0,5,'3f6327',5,14,2)+polygon([[-2,1],[6,-9],[2,3]],'e3c887'))));
    case 'stick_block':return ctx.use('timber')({bark:true,angle:90,boards:9,color:wood,grain:3});
    case 'sugar_cane_block':return rectangle(0,0,128,128,'475e21')+slots(6,i=>
      tube(i*21.34,0,21,128,shade('85b240',i%3*6),31)+strap(i*21.34,22+(i%3)*33,21,8,'accc6f',18));
    case 'sugar_cane_block_top':case 'cactus_block_top':case 'stick_block_top': {
      const c={cactus_block_top:'658c34',sugar_cane_block_top:'8bbc39',stick_block_top:'915736'}[key];
      return rectangle(0,0,128,128,shade(c,-34))+slots(5,i=>slots(5,j=>disk(i*25.6+13,j*25.6+13,
        13.5,c,6,27,3)+bolt(i*25.6+13,j*25.6+13,5,shade(c,38))));
    }
    case 'chorus_fruit_block':return ctx.use('timber')({bark:true,boards:5,color:'694267',depth:17});
    case 'chorus_fruit_block_top':return bin('berry','734e6e',54);
    case 'thatch':return ctx.use('timber')({bark:true,boards:14,color:'c5994c',depth:27,angle:90});
    case 'cloud':return compose({opacity:204/255,body:compose({mask:'M24 24H104V104H24Z',
      body:rectangle(24,24,80,80,'e2ebf5')+slots(6,i=>disk([32,68,93,43,61,90][i],[53,82,66,96,39,27][i],
        [23,26,20,26,28,27][i],['edf4fc','d5e2ef','cfddea'][i%3],8,6,4))})});
    default:throw Error('Growing '+key);
  }
}
module.exports=garden;

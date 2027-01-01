'use strict';
const placed=require('./placed-textures.json');
const marks={
  brittle:'M35 100L33 85L50 64L60 62L61 53L78 31L93 33L96 46L73 67L65 68L61 78L46 98Z',
  dark_heart:'M64 98L26 59L29 36L48 31L63 45L82 29L99 39L101 58L78 82L58 57L64 74L74 85Z',
  listener:'M79 33L64 27L33 45L30 70L52 91L76 97L99 79L89 69L64 77L49 60L54 47Z',
  snapper:'M95 30L87 47L61 44L45 56L50 61L80 60L60 71L91 88L73 100L54 79L46 88L25 67L31 43L56 27Z',
  temple:'M36 98L38 59L48 48L36 48L53 27H84L96 48H78L71 58L89 62L90 97L75 91L69 73L55 82L55 96Z',
  transmission:'M30 67L61 34L87 27L98 34L90 41L75 42L103 69L70 98L58 96L83 69L63 49L42 69L52 83L44 95L25 80Z',
  ward:'M34 85L26 48L37 32L47 64L61 49L78 61L91 31L102 41L92 83L77 93L64 81L49 99Z',
  wayfinder:'M22 55L39 32L83 31L104 51L96 80L77 97L43 95L31 76L58 82L84 72L87 51L62 45L39 57L47 73L23 74Z'
};
function glyph(ctx,pattern) {
  const {polygon,rectangle,move}=ctx.use('core');
  const {path,compose}=ctx.use('surface');
  let artwork=ctx.use('rock')({color:'735346',count:9,depth:9,stretch:1.3,variation:8});
  if(pattern!=='gloomslate_pot_side') {
    const symbol=marks[pattern.replace('_pottery_pattern','')];
    if(!symbol)throw Error(pattern);
    const rim=polygon([[8,6],[120,6],[120,16],[101,15],[91,21],[43,20],[33,16],[8,17]],'b67953')+
      rectangle(8,6,112,3,'cb906c');
    artwork+=rim+'<g transform="translate(0 128) scale(1 -1)">'+rim+'</g>';
    artwork+=move(0,3,path(symbol,'bd8b66'))+path(symbol,'311e1d')+
      compose({mask:symbol,body:move(0,4,path(symbol,'402d2c'))});
  }
  return compose({body:artwork,mask:'M8 0H120V128H8Z'});
}
function neck(ctx) {
  const {rectangle,bevel,group}=ctx.use('core');
  let body=rectangle(0,8,32,3,'86533d')+rectangle(0,11,24,1,'533428');
  for(const x of [8,16])body+=rectangle(x,0,8,8,'a77355')+bevel(x+.78,.78,6.44,6.44,.23,.44,'432b25',-19);
  for(const x of [0,8,16,24])body+=bevel(x,8,8,3,0,.37,'a06a4e',20);
  for(const x of [0,14])body+=rectangle(x,13,14,14,'6c4639')+bevel(x,13,14,14,.6,.68,'865945',18);
  return group('scale(4)',body);
}
function vase(ctx) {
  const {rectangle,bevel,group,move,polygon}=ctx.use('core');
  const panel=(x,y,w,h,c)=>rectangle(x,y,w,h,'36313e')+bevel(x,y,w,h,.68,.46,c,14);
  let clay='';
  for(const x of [0,12,24,36])clay+=move(x,0,panel(0,0,12,12,'55505d')+
    polygon([[0,4],[3,3],[6,5],[9,3],[12,4],[12,7],[9,6],[6,8],[3,6],[0,7]],'35313e')+
    polygon([[0,7],[3,6],[6,8],[9,6],[12,7],[12,8],[9,7],[6,9],[3,7],[0,8]],'74717d'));
  for(const x of [0,12])clay+=panel(x,12,12,12,'565463');
  for(const x of [0,10])clay+=panel(x,28,10,2,'403b48')+panel(x,30,10,10,'585464');
  for(const x of [32,40])clay+=panel(x,16,8,3,'464150')+panel(x,19,8,3,'464150')+panel(x,22,8,8,'605c68');
  return group('scale('+128/48+')',clay+bevel(33,23,6,6,.4,.52,'24202a',-18));
}
function recipe(key) {
  return {key,composition:true,alpha:'cutout',draw(ctx) {
    const name=key.split('/').at(-1);
    if(key.startsWith('entity/signs/')) {
      const echo=name==='echo';
      return ctx.use('composition/signboard')({color:echo?'bbc29a':'71969d',post:echo?'686778':'204f56',
        hanging:key.includes('/hanging/'),seed:echo?16:31});
    }
    return name==='gloomslate_pot_base'?neck(ctx):glyph(ctx,name);
  }};
}
module.exports={vase,placed:Object.keys(placed).map(recipe)};

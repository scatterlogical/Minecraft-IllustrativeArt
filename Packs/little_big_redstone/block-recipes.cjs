'use strict';

// The three faces share one 24-tick power cycle. The side feeds the top from two terminals
// on either side. The second pulse travels through the foot and into the underside.
const palette={
  black:['5b486b','484767'],blue:['203edb','2d5ebc'],brown:['99512d','a5663b'],cyan:['0aaeb2','3694b8'],
  gray:['81849a','727077'],green:['248d2e','638629'],light_blue:['4baaf8','89b8fa'],
  light_gray:['b6c1d4','aeaebb'],lime:['85ca0c','94d02a'],magenta:['df3dc9','d146c7'],
  orange:['ff7814','ed9840'],pink:['fb8cbb','eb88b3'],purple:['b025f2','973cd2'],red:['ed171b','d73f4c'],
  white:['e3ebff','f6f4f5'],yellow:['ffd121','fbdc2e']
};
const directions={down:'ffd800',east:'ff0000',north:'4cff00',south:'0094ff',up:'ffffff',west:'ff6a00'};

function signal(context,on) {
  const {disk}=context.use('hardware');
  const {polygon}=context.use('core');
  const phase=-Math.PI/2;
  const housing=disk(64,64,34,'363239',8,23,4,Math.PI/8)+disk(64,64,30,'929192',8,33,6,Math.PI/8);
  const ring=disk(64,64,23,'51484a',6,-34,5,phase);
  const lens=disk(64,64,17,on?'e71512':'550d10',6,29,5,phase);
  const shine=polygon([[55,58],[63,52],[70,54],[61,56],[58,60]],on?'ffb899':'90433c');
  return housing+ring+lens+shine;
}

function focus(context,color) {
  const {octagon}=context.use('core');
  const {outline}=context.use('hardware');
  // Full-bright, translucent hit test overlay. Axis-dependent UV flips leave this frame unchanged.
  const outer=outline(octagon(16,16,96,96,6)),inner=outline(octagon(32,32,64,64,0));
  return '<path fill-rule="evenodd" d="'+outer+inner+'" fill="#'+color+'" opacity="0.78431"/>';
}

function note(context,color) {
  const {polygon,shade,group}=context.use('core');
  // Two 7 by 7 texel samples from one 16 by 16 texture. The reverse is mirrored and unmarked.
  const paper=[[0,0],[56,0],[56,39],[38,56],[0,56]];
  function leaf(back) {
    const tone=shade(color,back?-32:0);
    return polygon(paper,tone)+polygon([[0,0],[56,0],[56,4],[17,5],[0,4]],shade(tone,21))+
      polygon([[0,0],[4,4],[4,53],[0,56]],shade(tone,10))+
      polygon([[0,56],[4,52],[23,51],[32,49],[39,38],[36,56]],shade(tone,-21))+
      polygon([[36,56],[35,39],[56,37],[56,39],[38,56]],shade(tone,-39))+
      polygon([[38,55],[38,40],[55,39]],shade(tone,back?-9:32))+
      polygon([[4,34],[26,5],[34,5],[4,43]],'fff9e3',0.08);
  }
  return leaf(false)+group('translate(56 56) scale(-1 1)',leaf(true))+
    polygon([[24,2],[34,2],[35,8],[31,12],[25,10]],shade(color,-38))+
    polygon([[23,1],[30,0],[34,4],[29,8],[23,6]],'fffbe1');
}

function writing(context) {
  // StickyNoteEntityBakedModel multiplies these white strokes by the selected text dye.
  const {polygon}=context.use('core');
  return polygon([[8,17],[20,16],[33,18],[48,16],[46,22],[31,23],[21,21],[9,23]],'ffffff')+
    polygon([[8,34],[17,31],[24,33],[35,32],[33,38],[25,39],[19,37],[9,40]],'ffffff');
}

const entries=[];
function add(key,alpha,draw) {
  entries.push({key:'block/'+key,alpha,draw,composition:true});
}
const circuit=require('./circuit.cjs');
for(const [name,[light,paper]]of Object.entries(palette)) {
  for(const face of ['top','side','bottom']) {
    add('microchip/'+face+'/'+name,'opaque',context=>circuit(context,face,light));
  }
  add('sticky_note/'+name,'cutout',context=>note(context,paper));
}
for(const [name,color]of Object.entries(directions)) {
  add('microchip/overlay_'+name,'translucent',context=>focus(context,color));
}
for(const state of ['on','off']) {
  add('microchip/signal_'+state+'_overlay','cutout',context=>signal(context,state==='on'));
}
add('sticky_note/text','cutout',writing);
module.exports=entries;

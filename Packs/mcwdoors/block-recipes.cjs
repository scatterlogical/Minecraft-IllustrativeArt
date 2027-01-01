'use strict';
const inputs=require('./model-inputs.json');
const collection=require('../../Workshop/blocks/collection.cjs');

function parse(key,types) {
  const stem=key.split('/').pop();
  const top=/_(top|upper)$/.test(stem);
  const name=stem.replace(/(_door)?_(bottom|top|lower|upper)$/,'');
  if(name.startsWith('japanese_'))return {wood:name.slice(9),style:'shoji_trim',top};
  const wood=Object.keys(types).find(w=>name.startsWith(w+'_'));
  return {wood,style:wood?name.slice(wood.length+1):name,top};
}

function gate(ctx,name) {
  const {species,iron,reflection,sparAt,cut,box,divided,brace,arch,hinge,latch,frame,shoji,insert,slats,
    boards,bamboo,tracery}=ctx.use('composition/openings');
  const {rectangle,polygon,shade,move,bevel,group}=ctx.use('core');
  const {strap,tube,bolt,disk}=ctx.use('hardware');
  const {compose}=ctx.use('surface');
  const {wood,style,top}=parse(name,species);
  const c=wood?species[wood]:'573823';
  const trim=['spruce','dark_oak','warped','crimson'].includes(wood)?'474045':'796453';
  // One drawing in door space. Only the viewport changes at the split.
  const half=body=>move(0,top?0:-128,body);
  const glints=reflection(31,30)+reflection(77,78,0.72);
  if(name==='bamboo_log')return boards('848932',true,128,4);
  if(name==='glass')return cut(box(8,8,112,112),rectangle(0,0,128,128,'a8d0d9'))+glints;
  if(style==='shoji_trim')return boards(c,false)+shoji(c,9,5,110,top?116:75,3,top?3:2)+
    sparAt(0,0,8,128,c)+sparAt(120,0,8,128,c);
  if(style==='japanese') {
    const opacity=wood==='acacia'?0.59:1;
    return half(shoji(c,0,0,128,256,2,6,opacity)+frame(c,256,8));
  }
  if(style.startsWith('garage_')) {
    const paint={black:'36323c',gray:'696769',silver:'aba8a3',white:'e0dcd6'}[style.slice(7)];
    let plate=rectangle(0,0,128,128,paint);
    if(!top)return plate+insert(8,10,112,108,paint);
    for(const y of [8,68])plate+=bevel(6,y,116,52,4,6,paint,-25)+
      bevel(13,y+7,102,38,3,3,'2b344f',-23)+move(14,y+8,reflection(2,2,0.68));
    return plate;
  }
  if(['iron_portcullis','wooden_portcullis'].includes(style)) {
    const metal=style==='iron_portcullis';
    const material=metal?'504b4d':'914732';
    let grill='';
    for(const x of [16,80]) {
      grill+=metal?tube(x,0,32,232,material,33):sparAt(x,0,32,232,material);
      grill+=rectangle(x+8,231,16,17,material)+rectangle(x+16,248,8,8,material);
      grill+=polygon([[x,231],[x+32,231],[x+17,256]],shade(material,-19))+
        polygon([[x,231],[x+15,232],[x+17,256]],shade(material,16));
    }
    for(const y of [16,80,144]) {
      grill+=rectangle(0,y,128,32,material)+strap(0,y,128,32,material,31);
      for(const x of [32,96])grill+=bolt(x,y+16,6,shade(material,-16));
    }
    return half(grill);
  }
  if(style==='jail')return half(tube(0,0,8,256,iron,30)+tube(120,0,8,256,iron,30)+
    slats(16,0,96,256,4,iron,true,true)+[0,61,181,246].map(y=>strap(0,y,128,10,iron,25)).join('')+
    bevel(109,115,19,25,2,3,iron)+latch(118,127,'514947'));
  if(['glass','sliding_glass','store'].includes(style)) {
    const edge=style==='sliding_glass'?16:24;
    const paint=wood?c:style==='store'?'dadad6':'526571';
    let body=frame(paint,256,edge,!wood)+reflection(edge+7,32)+reflection(77,203,0.75);
    if(style==='store')body+=bevel(89,111,18,41,2,3,iron)+tube(93,105,9,51,'bcb9b5',27);
    return half(body);
  }
  if(style.startsWith('metal')) {
    const paint={metal:'747278',metal_hospital:'b2b1ad',metal_reinforced:'424046',
      metal_warning:'74716f',metal_windowed:'6a6667'}[style];
    if(!paint)throw Error('Unknown door '+name);
    let sheet=rectangle(0,0,128,256,paint)+frame(paint,256,16,true);
    if(style==='metal_reinforced')sheet+=divided(16,16,96,224,paint,2,4);
    if(style==='metal_hospital')sheet+=bevel(16,151,96,84,3,5,paint,-20);
    if(style==='metal_warning')sheet+=strap(0,170,128,17,'3a3633',20)+
      [0,32,64,96].map(x=>move(x,170,polygon([[1,1],[16,1],[30,15],[15,15]],'f8cc45'))).join('');
    for(const x of [8,120])for(const y of [8,80,177,248])sheet+=bolt(x,y,4,'b9b4ab');
    sheet+=latch(94,142,'a4a299');
    if(!top)return half(sheet);
    if(style==='metal_hospital')return cut(arch(80,32,24,88,3),sheet+bevel(74,26,36,100,5,4,paint,-24));
    if(style==='metal_warning')return cut(box(48,24,32,104),sheet)+reflection(52,55,0.72);
    if(style==='metal_windowed')return cut(arch(24,24,80,80,5),sheet+bevel(18,18,92,92,8,5,paint,-29))+glints;
    return sheet;
  }
  if(!wood&&style!=='doornew')throw Error('Unknown wood '+name);
  const long=['cottage','whispering'].includes(style);
  const fittings=hinge(37,trim,long)+hinge(213,trim,long)+latch(94,style==='tropical'?128:138,trim);
  const raw=boards(c,true,256);
  const joinery=frame(c,256);
  const waist=strap(11,119,106,18,c,26);
  const complete=raw+joinery;
  const pocket=insert(19,141,90,97,c);
  switch(style) {
    case 'bamboo':
      return top?cut(box(30,31,68,88),raw)+slats(28,25,72,97,2,c,true)+bamboo(c,256)+fittings:
        half(raw+pocket+bamboo(c,256)+fittings);
    case 'barn':
    case 'doornew':return half(raw+brace(c)+joinery+waist+fittings);
    case 'barn_glass':return cut(arch(24,24,80,80,5),complete+waist+fittings)+glints;
    case 'beach':return top?cut(arch(32,26,64,64,18),complete+fittings)+sparAt(59,21,10,75,c)+
      strap(29,56,70,10,c,26)+waist:half(complete+waist+pocket+fittings);
    case 'classic':return top?cut(box(24,24,80,78),complete+waist+fittings)+sparAt(57,19,14,89,c)+
      strap(21,57,86,12,c,24):half(complete+waist+divided(18,137,92,102,c,2,2)+fittings);
    case 'cottage':return half(raw+fittings);
    case 'four_panel':return half(raw+divided(16,15,96,225,c,2,2)+joinery+fittings);
    case 'modern':return top?cut('M104 23L104 106L68 101L78 65L90 37Z',complete+fittings):
      cut('M68 22L104 18L104 104L89 87L77 56Z',half(complete+fittings));
    case 'mystic':return half(complete+group('scale(1 2)',tracery(shade(c,9)))+fittings);
    case 'nether':return half(boards(c,false,256,8)+strap(0,62,128,21,c,28)+
      strap(0,174,128,21,c,28)+fittings);
    case 'paper':return half(raw+shoji(shade(c,38),20,20,88,128,3,4)+strap(18,144,92,10,c,26)+joinery+fittings);
    case 'swamp':return half(raw+insert(17,17,94,222,c)+disk(64,111,35,c,8,-31)+
      disk(64,111,24,shade(c,6),8,24)+joinery+fittings);
    case 'waffle': {
      const opening='M30 51L48 32H80L98 51V110L90 128H80L64 119L48 128H38L30 110Z';
      return top?cut(opening,complete+fittings)+brace(c)+slats(24,21,80,99,2,c,true):
        cut('M38 0H48L43 8Z M80 0H90L85 8Z',half(complete+strap(19,128,90,12,c,25)+fittings));
    }
    case 'whispering':return half(complete+fittings+hinge(73,trim,true)+hinge(177,trim,true));
    case 'tropical':return cut(box(24,top?24:10,80,94),half(complete+fittings))+slats(24,top?21:8,80,99,2,c,true);
    case 'stable':return top?cut(box(24,24,88,96),raw)+slats(26,20,84,102,3,iron,true,true):
      boards(c)+brace(c)+frame(c);
    case 'stable_head':return cut('M24 16H112V96L92 111L39 100L24 78Z',boards(c))+
      polygon([[23,12],[35,13],[44,62],[63,96],[92,57],[100,12],[112,12],[101,69],[65,110],[34,72]],iron);
    case 'western':return half(boards(c,false,256,9)+strap(7,114,121,24,c,23)+
      strap(7,193,121,20,c,23)+sparAt(108,30,20,192,c)+strap(16,162,100,9,shade(c,-13),24)+
      tube(0,104,8,24,iron,31)+tube(0,184,8,24,iron,31));
    default:throw Error('Unbound door '+name);
  }
}
const open=['glass','sliding_glass','jail','iron_portcullis','wooden_portcullis','western','tropical',
  'modern','stable_head','store'];
const apertures=['bamboo','barn_glass','beach','classic','metal_hospital','metal_warning','metal_windowed',
  'stable','waffle'];
module.exports=collection(inputs,face=>{
  for(const name of inputs.keys) {
    const partial=name==='acacia_japanese_door_lower'||name==='acacia_japanese_door_upper';
    const cutout=name.endsWith('_waffle_door_lower')||
      open.some(s=>name.startsWith(s+'_')||name.includes('/'+s+'_')||name.includes('_'+s+'_'))||
      apertures.some(s=>name.endsWith(s+'_door_upper'))||name==='glass';
    face(name,partial?'translucent':cutout?'cutout':'opaque',ctx=>gate(ctx,name));
  }
});

'use strict';
const {rectangle,polygon,bevel,shade,move,group,turn}=require('../core.cjs');
const {disk,bolt,strap,corners}=require('../hardware.cjs');
const {fill}=require('../surface.cjs');
const timber=require('../timber.cjs');
const vegetation=require('../vegetation.cjs');
const textile=require('../textile.cjs');
const masonry=require('../masonry.cjs');
const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const iron='605d69',copper='ac6544',brass='bf8e4a',oak='815235',linen='dacdab',slate='424451';
const paper=fill('ac9261')+bevel(2,3,62,122,6,6,'fbecc4')+bevel(64,3,62,122,6,6,'f5dcab')+
  repeat(2,j=>move(j*64,0,repeat(5,i=>rectangle(14,22+18*i,i%3?35:28,4,'614633'))));
const pot=color=>fill(shade(color,-32))+bevel(0,0,128,128,3,8,color)+strap(0,4,128,21,shade(color,16),27)+
  polygon([[15,29],[37,29],[17,104]],shade(color,39));
const glass=color=>fill(shade(color,27))+rectangle(0,61,128,67,color)+
  strap(0,57,128,9,shade(color,20),26)+rectangle(13,7,10,105,'f7fffe',.63);
const light=polygon([[64,0],[90,27],[82,42],[108,32],[124,75],[101,115],[43,128],[15,103],[5,65],[37,78]],
  'ee7631')+polygon([[65,29],[72,68],[95,63],[99,100],[60,125],[21,99],[53,84]],'ffda50')+
  polygon([[75,72],[77,116],[45,117]],'fffbe1');
const needle=polygon([[5,121],[71,38],[99,26],[121,3],[107,42],[82,66],[57,64]],'d9dce5')+
  polygon([[5,121],[61,48],[90,37],[60,66]],'8b8a94');
const hammer=turn(43,strap(55,19,18,102,oak,22)+strap(18,13,86,29,iron,27)+bolt(64,28,8,brass));
const saw=polygon([[0,114],[2,74],[17,73],[18,45],[38,45],[44,18],[64,21],[78,6],[104,26],[104,44],
  [123,65],[115,87],[128,99],[128,128],[0,128]],'8e9096')+disk(64,115,39,'b7babd')+bolt(64,113,15,iron);
const winding=fill('fff2dd')+repeat(2,j=>move(8+j*73,7,strap(0,0,33,115,brass,29)))+
  repeat(5,j=>rectangle(2,36+j*13,124,8,'a8abb5'));
function prop(role,color) {
  switch(role) {
    case 'timber': return timber({color,boards:4,depth:22,groove:4,grain:2});
    case 'post': return turn(90,timber({color,boards:2,depth:20,groove:4,grain:2}));
    case 'beam': return fill(shade(color,-30))+strap(0,0,128,128,color,26);
    case 'apron': return fill(shade(color,-36))+strap(0,0,128,128,color,28)+corners(brass,7,16);
    case 'steel': return fill(slate)+bevel(0,0,128,128,4,10,iron)+corners('aaa29c',7,15);
    case 'brass': return fill(iron)+bevel(0,0,128,128,4,10,brass);
    case 'mould': return fill(iron)+bevel(8,8,112,112,8,9,slate,-25)+disk(64,64,45,iron,8)+bolt(64,64,16,slate);
    case 'brick': return masonry({color:'9d5340',mortar:'633831',bounded:true,rows:4,columns:2,edge:4});
    case 'kiln': return prop('brick')+bevel(14,22,100,95,16,7,'352324',-24)+
      polygon([[21,108],[37,71],[54,83],[80,41],[86,81],[104,61],[108,106]],'e15318')+
      polygon([[36,109],[47,87],[62,91],[77,65],[95,110]],'ffb138');
    case 'kilnTop': return prop('brick')+bevel(21,22,86,84,9,7,'482828',-28);
    case 'pot': return pot(copper);
    case 'potTop': return fill(copper)+bevel(9,10,110,108,10,8,'523727',-26);
    case 'cover': return fill('612a23')+bevel(2,2,124,124,4,7,color)+strap(1,6,126,16,brass,23);
    case 'page': return fill(linen)+repeat(4,i=>rectangle(0,22+27*i,128,4,'96734e'));
    case 'book': return paper;
    case 'feather': return needle;
    case 'flower': return vegetation({bloom:'6e75f0',heart:'f6dd7e',petals:5,seed:5});
    case 'bloom': return vegetation({bloom:'4d9af5',heart:'e8d066',petals:7,seed:10});
    case 'tincture': return glass('638848');
    case 'herbal': return textile({fabric:'satin',color:'48a9c5',density:4,depth:22,bend:.4})+
      rectangle(3,0,6,128,'90dded')+rectangle(120,0,6,128,'90dded');
    case 'herbalEdge': return prop('herbal')+repeat(8,i=>rectangle(2+16*i,84,9,44,'237c9e'));
    case 'leafBook': return fill('416437')+bevel(5,3,119,122,7,7,'739243')+
      polygon([[28,81],[33,54],[87,31],[89,56],[53,80],[42,75],[26,98]],'b0ce65');
    case 'thread': return fill('8a7b63')+repeat(7,i=>rectangle(3+18*i,0,8,128,linen))+
      rectangle(0,47,128,81,linen)+repeat(5,i=>rectangle(0,54+i*14,128,7,'afa281'));
    case 'spool': return winding;
    case 'sash': return strap(0,36,128,58,linen,24);
    case 'cloth': return textile({fabric:'satin',color,density:5,depth:24,bend:.3})+
      rectangle(8,0,5,128,brass)+rectangle(114,0,5,128,brass);
    case 'fringe': return strap(0,0,128,29,color,24)+repeat(7,i=>strap(4+17*i,21,15,i%2?56:92,color,21));
    case 'hammer': return hammer;
    case 'saw': return saw;
    case 'candle': return fill('c58029')+rectangle(11,1,19,128,'f8cc87')+rectangle(103,0,25,128,'8e4c2a');
    case 'flame': return light;
    case 'inlay': return move(40,0,group('scale(.4 1)',disk(64,64,35,'9a2917',6)+disk(64,64,23,'ef3821',6)));
    case 'shelf': return repeat(3,i=>strap(0,i*50,128,24,color,23));
    case 'brace': return turn(28,bevel(5,39,59,18,2,3,color))+turn(-28,bevel(64,39,59,18,2,3,color));
    case 'threadEnd': return polygon([[8,53],[37,21],[71,89],[104,39],[122,49],[67,119],[31,45]],'d9d6cc');
    case 'unused': return '';
    default: throw Error('Unknown workbench element '+role);
  }
}
module.exports=function bench(rectangles,roles,color) {
  const slots=new Map();
  for(const [role,indices] of Object.entries(roles)) {
    for(const index of indices) {
      if(slots.has(index))throw Error('Repeated workbench element '+index);
      slots.set(index,role);
    }
  }
  return rectangles.map(([x,y,w,h],index)=>{
    const role=slots.get(index);
    if(!role)throw Error('No drawing for workbench island '+index);
    const id='island'+index;
    const viewport='<defs><clipPath id="'+id+'"><rect width="128" height="128"/></clipPath></defs>';
    return move(x,y,group('scale('+w/128+' '+h/128+')',
      viewport+'<g clip-path="url(#'+id+')">'+prop(role,color)+'</g>'));
  }).join('');
};

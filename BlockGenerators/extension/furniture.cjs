const {bevel,rectangle,polygon,shade,group,move,random}=require('../core.cjs');
const {bolt,strap,disk}=require('../hardware.cjs');
const timber=require('../timber.cjs');
const {compose}=require('../surface.cjs');
function panel(x,y,w,h,color,d) {
  return bevel(x,y,w,h,2,4,shade(color,-19),-d)+bevel(x+5,y+5,w-10,h-10,2,3,color,d);
}
function plank(p,h=128) {
  return group('scale(1 '+h/128+')',timber({...p,angle:90,groove:3,grain:1,depth:p.depth*0.62}));
}
function handle(x,y,p) {
  return move(x,y,rectangle(-6,-4,14,13,'120d09',0.4)+disk(0,0,8,shade(p.trim,-32),5,22,2)+
    bolt(-1,-1,6,p.trim));
}
function door(p) {
  const {style,color,trim,depth:d}=p;
  const iron=style==='Prison', arch=style==='Gothic', glass=iron||arch||style==='Glazed';
  let body=iron?rectangle(0,0,128,256,color):plank(p,256);
  const opening=arch?'M24 140V58L31 43L64 20L97 43L104 58V140Z':'M23 23H105V132H23Z';
  if(glass) {
    body=compose({body,mask:'M0 0H128V256H0Z '+opening});
    for(const x of iron?[42,79]:[60]) body+=bevel(x,arch?31:17,iron?10:8,122,1,2,color,d);
    body+=strap(18,85,92,9,color,d);
  }
  for(const x of [0,109]) body+=bevel(x,0,19,256,1,3,color,d);
  for(const y of [0,238]) body+=strap(0,y,128,18,color,d);
  if(style==='Manor') body+=panel(19,18,90,103,color,d)+strap(14,119,100,16,color,d);
  if(glass||style==='Manor') body+=panel(19,142,90,96,color,d);
  if(style==='Barn'||iron) for(const sign of [-1,1]) {
    const angle=sign*22;
    body+=group('rotate('+angle+' 64 128)',bevel(56,13,16,230,1,3,color,d));
  }
  if(style==='Barn'||iron) body+=bolt(64,128,6,trim);
  for(const y of [32,206]) {
    if(glass||style==='Manor') {
      const plate=bevel(0,-11,17,22,4,2,trim,d)+bevel(0,-12,5,24,1,1,shade(trim,-13),d);
      body+=move(0,y,rectangle(0,-8,18,22,'160e09',0.35)+plate+bolt(10,-5,3,trim)+bolt(10,5,3,trim));
      continue;
    }
    body+=move(0,y,polygon([[0,-10],[23,-10],[37,-5],[74,-4],[85,1],[73,7],[32,7],[21,12],[0,12]],
      shade(trim,-35))+strap(0,-7,30,16,trim,d)+strap(17,-4,56,8,trim,d)+bolt(11,0,5,trim)+bolt(62,0,4,trim));
  }
  body+=handle(p.handleX??99,145,p);
  if(p.flip) body=group('translate(128 0) scale(-1 1)',body);
  return [[body],[move(0,-128,body)]];
}
function cabinet(p) {
  const {style,color,trim,depth:d}=p;
  const cols=style==='Twin'||style==='Apothecary'?2:1;
  const rows=style==='Apothecary'?3:style==='Drawers'?p.rows:style==='File'?2:1;
  let body=plank(p)+bevel(5,5,118,118,4,5,shade(color,-43),-d);
  const w=108/cols,h=108/rows;
  for(let j=0;j<rows;j++) for(let i=0;i<cols;i++) {
    const tone=shade(color,(i+j)%2?-6:3);
    let front=panel(0,0,w-2,h-2,tone,d);
    if(style==='Slatted') for(let k=0;k<8;k++) front+=strap(10,9+11*k,86,11,tone,d);
    if(style==='File') front+=bevel(31,7,44,14,2,2,trim,d)+rectangle(35,10,36,8,'c1a982');
    if(rows===1) {
      for(const y of [16,83]) front+=strap(i?w-19:0,y,17,9,trim,d)+bolt(i?w-7:5,y+4,3,trim);
      front+=handle(i?13:w-15,h/2,p);
    } else {
      const y=style==='File'?32:h/2-4;
      front+=rectangle(w/2-16,y+5,32,8,'211408',0.6)+strap(w/2-17,y,34,8,trim,d)+
        bolt(w/2-13,y+4,3,trim)+bolt(w/2+13,y+4,3,trim);
    }
    if(p.open&&i===0&&j===0) front=rectangle(0,0,w-2,h-2,'23150f')+
      polygon([[0,h-2],[10,h-15],[w-12,h-15],[w-2,h-2]],shade(color,-29))+
      (rows>1?strap(0,h-13,w-2,11,tone,d):strap(0,h/2,w-2,6,tone,d));
    body+=move(11+i*w,11+j*h,front);
  }
  return body;
}
module.exports={door,cabinet};

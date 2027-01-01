'use strict';
const {rectangle,turn,polygon,bevel,spiral,shade}=require('../core.cjs');
const {fill,regular}=require('../surface.cjs');
const {disk,corners}=require('../hardware.cjs');
const glass=require('../glass.cjs');
const masonry=require('../masonry.cjs');
const mesh=require('../mesh.cjs');
const panel=require('../panel.cjs');
const rock=require('../rock.cjs');
const relief=require('../relief.cjs');
const {fit}=require('./components.cjs');
const spectrum=('dedad6 e2d355 acd142 75b745 45ad80 43abb8 4194df 495bc1 7435b7 b337ab db5273 '+
  'd14532 ce733d 896847 51505e 919399').split(' ');
const industrial=('cbcbd0 827b53 8ba549 428644 326663 337c85 476781 454674 675d8e 78476a 9e5e66 '+
  '8a4339 ab744d 795847 484850 939298').split(' ');
const tone={
  azur:'3f72b5',jelt:'e5a82e',korp:'545357',kryp:'8f857b',lair:'70413e',lave:'b8c6de',mint:'a6ba93',
  reds:'bd3627',reed:'84c65c',roen:'bbae78',sols:'e8ab48',sync:'84bf48',tank:'727578',vect:'525256',
  vena:'478a8c',ztyl:'65676b'
};
const dark='252429';
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const four=body=>repeat(4,i=>turn(i*90,body));
const slab=(color,r=8)=>fill(shade(color,-26))+bevel(0,0,128,128,r,5,color,22);
const border=(color,w)=>four(rectangle(0,0,128,w,shade(color,-23))+rectangle(0,2,128,w-4,color));
const grid=(c,pitch,bars=false)=>mesh({weave:bars?'bars':'square',pitch,wire:6,border:false,color:c});
const cut=(color,r=9)=>bevel(r,r,128-2*r,128-2*r,6,4,color,-25);
function skull(color) {
  const bone=polygon([[9,86],[11,47],[33,14],[93,12],[116,37],[122,81],[88,111],[41,108]],color);
  const hole=(x,y)=>polygon(regular(x,y,21,6,.22),dark);
  const teeth=repeat(4,i=>bevel(34+15*i,99,14,23,2,3,color));
  return bone+hole(38,70)+hole(90,70)+polygon([[64,75],[73,91],[57,91]],dark)+teeth+
    polygon([[16,51],[37,19],[78,18],[47,25]],shade(color,37));
}
function chromatic(name,i) {
  const c=spectrum[i],muted=industrial[i];
  const framed=(width,color=muted)=>slab(dark)+border(color,width);
  const stud=bevel(4,4,15,15,3,3,c,36);
  switch(name) {
    case 'agon': return panel({color:c,rim:8,studs:4});
    case 'bitt': return framed(9)+grid(shade(dark,12),8);
    case 'cray': return rock({color:muted,count:18,depth:8,seed:6});
    case 'fort': return panel({color:muted,rim:6,studs:0,depth:14});
    case 'glaxx': return glass({glazing:'stained',color:c,opacity:.2,shine:.18});
    case 'iszm': return slab(shade(c,-12),1);
    case 'myst': return relief({motif:'stone',color:c,depth:10,width:5});
    case 'zane': return rock({color:c,count:10,depth:17,seed:73});
    case 'zech': return framed(15)+cut(dark,22)+four(stud)+disk(64,64,22,shade(dark,13),8);
    case 'zest': return masonry({color:c,rows:4,columns:2,bounded:true,edge:3,mortar:shade(c,-40)});
    case 'zeta': return slab('4b4850',7)+bevel(24,24,80,80,12,7,dark,-30)+four(stud);
    case 'zion': return fill(dark)+disk(64,64,44,'1c1c24',10)+four(stud);
    case 'zkul': return fill(dark)+skull(c);
    case 'zoea': return slab(c)+four(polygon([[0,18],[18,0],[59,57],[46,64]],shade(c,43)))+disk(64,64,25,c);
    case 'zome': return slab(dark)+disk(64,64,36,c,8)+four(disk(7,7,7,c,6));
    case 'zone': return framed(14,c)+cut('1c1c20',22);
    case 'zorg': return slab('757377')+four(rectangle(3,3,51,5,muted)+rectangle(3,3,5,33,muted));
    case 'zyth': return fill(dark)+four(rectangle(30,0,4,33,c)+rectangle(30,30,65,4,c))+disk(64,64,28,muted,8);
    default: throw Error('Missing decorative family '+name);
  }
}

// The ordinal selects a design in this family. In the chromatic families above it selects a dye.
const forms={
  azur:'aabpfhveclgdxntz',jelt:'aaanctggdmwffepg',korp:'rraavvgnpancgggh',kryp:'rrgaapavvhqqqffm',
  lair:'rarbbpapctbhmffg',lave:'appagvhgtaptpaaa',mint:'arnbagfqpcmaqfvh',reds:'aprnnbhfcvgsgfga',
  reed:'apbzcheacnqpfavh',roen:'aagpfgfcqfcsnraq',sols:'aarapqsgvmmavaab',sync:'afnpcqhcsnggrraa',
  tank:'vpqpfhvgnnrgraab',vect:'pffcfhvsggggggla',vena:'pffchhvsgggggrra',ztyl:'pgnffqcpaaubrzgl'
};
function industrialFace(name,i) {
  const motif=forms[name][i],base=tone[name];
  const c=shade(base,(i%3-1)*7);
  const frame=shade(c,18);
  const ground=shade(c,-47);
  const square=side=>bevel(64-side/2,64-side/2,side,side,5,5,c);
  const n=i%4+3;
  const ribs=()=>grid(c,n,true);
  const pattern=()=>{
    switch(motif) {
      case 'a': return panel({color:c,rim:6,depth:13,studs:0,seed:i});
      case 'b': return masonry({color:c,mortar:ground,bounded:true,rows:4,columns:i%2+2,edge:3});
      case 'c': return relief({motif:'scroll',color:c,seed:i});
      case 'd': return mesh({color:c,weave:'diamond',pitch:n,border:false});
      case 'e': return relief({motif:'quartz',color:c,width:4,seed:i});
      case 'f': return slab(c)+cut(ground,6+i%4*3)+corners(frame,4,7);
      case 'g': return grid(name==='korp'&&i>11?'77dfec':c,n);
      case 'h': return turn(90,ribs());
      case 'l': return slab(c)+spiral(64,64,57,57,2.7,5,ground,1.3);
      case 'm': return mesh({color:c,weave:'diamond',pitch:n,border:true});
      case 'n': return four(disk(32,32,26,c,6,23,4,i*.2))+disk(64,64,14,frame,6);
      case 'p': return panel({color:c,studs:4,seed:i});
      case 'q': return relief({motif:'stone',color:c,depth:27,seed:i});
      case 'r': return rock({color:c,count:11+i,seed:38+i,depth:19});
      case 's': return square(114)+cut(ground,19)+square(73)+cut(ground,38)+square(25);
      case 't': return grid(c,2)+bevel(2,2,60,60,4,4,c);
      case 'u': return skull(frame);
      case 'v': return ribs();
      case 'w': return four(bevel(3,4,85,26,4,4,c))+square(57);
      case 'x': return four(bevel(51,0,26,44,4,3,c))+square(53);
      case 'z': return border(c,11)+four(disk(6,6,7,frame,7));
      default: throw Error(name+' '+i);
    }
  };
  return fill(ground)+fit(0,0,128,128,pattern());
}
module.exports=key=>{
  const [,name,variant]=key.split('/');
  if(name==='xtone_tile') return panel({color:'88828b'});
  if(name==='lamp_flat') {
    if(variant==='lamp_down') return fill(dark)+grid('5b5860',5);
    if(variant==='lamp_side') return fill(dark)+grid('827a73',4,true);
    return slab(dark)+cut(variant.endsWith('off')?'656369':'ffdc88',7);
  }
  const i=name==='agon'?Number(variant.split('_')[2]):Number(variant);
  return forms[name]?industrialFace(name,i):chromatic(name,i);
};

'use strict';
const {rectangle,turn,polygon,bevel,spiral,shade,move}=require('../core.cjs');
const {fill,regular}=require('../surface.cjs');
const {disk,corners}=require('../hardware.cjs');
const glass=require('../glass.cjs');
const masonry=require('../masonry.cjs');
const mesh=require('../mesh.cjs');
const panel=require('../panel.cjs');
const rock=require('../rock.cjs');
const relief=require('../relief.cjs');
const {fit}=require('./components.cjs');
const military=('574934 383535 4f6326 356131 b7a74b 50472d 303033 424154 565454 867e7b f2e8cf '+
  'c6ae83 98332e 591b1e 6a3642 49251d').split(' ');
const solid=('b4bab6 dcded9 323235 283658 aac31e ba2a18 f98722 20cdb9 a2a811 887756 662131 '+
  '3e6334 635427 243b79 564377 3b5442').split(' ');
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
    case 'fort': return panel({color:military[i],rim:6,studs:0,depth:14});
    case 'glaxx': return glass({glazing:'stained',color:c,opacity:(i?48:46)/255,shine:.058});
    case 'iszm': return slab(solid[i],1);
    case 'myst': return rock({color:spectrum[(i+1)%16],depth:10,count:14,openPlanes:true,seed:8});
    case 'zane': return rock({color:c,count:10,depth:17,seed:73});
    case 'zech': return framed(15)+cut(dark,22)+four(stud)+disk(64,64,22,shade(dark,13),8);
    case 'zest': return masonry({color:c,rows:4,columns:2,bounded:true,edge:3,mortar:shade(c,-40)});
    case 'zeta': return fill('353339')+four(rectangle(0,26,32,8,'5b575e')+rectangle(26,0,8,32,'5b575e'))+
      rectangle(0,59,128,10,'232329')+rectangle(59,0,10,128,'232329')+four(stud);
    case 'zion': return fill(dark)+disk(64,64,44,'1c1c24',10)+four(stud);
    case 'zkul': return fill(dark)+skull(c);
    case 'zoea': return slab(c)+four(polygon([[0,18],[18,0],[59,57],[46,64]],shade(c,43)))+disk(64,64,25,c);
    case 'zome': return slab(dark)+disk(64,64,36,c,8)+four(disk(7,7,7,c,6));
    case 'zone': return framed(14,c)+cut('1c1c20',22);
    case 'zorg': return slab(dark)+border(muted,7)+bevel(10,10,108,108,16,7,'686369',-27)+
      four(polygon([[4,4],[50,4],[42,13],[14,16],[12,39],[4,48]],shade(muted,15)));
    case 'zyth': return fill(dark)+four(rectangle(30,0,4,33,c)+rectangle(30,30,65,4,c))+disk(64,64,28,muted,8);
    default: throw Error('Missing decorative family '+name);
  }
}

// These rows use the variant number for geometry. A column has no global meaning between families.
const drawings={
  azur:'brick recess bigBrick rough socket slotH slotV chaseH chaseV maze duct weave sockets cable flat mesh',
  jelt:'plain polish scatter rough spiral sockets dots grid hMesh vMesh cross maze tile cornerCable recess flat',
  korp:'rough gravel flat ribV ribH mesh bubbles dull sockets studded pins maze litH litV seamH seamV',
  kryp:'rough gravel flagStone scatter polish goldPanel rosette ribH ribV lattice '+
    'medallion inset etched hollow eye flat',
  lair:'rough slash flat crazy tile leather corner recess studs cross plain wheel inset hFrame vFrame dull',
  lave:'plain floor hFrame vFrame dots ribV ribH grid quarter tile framed recess shine frost azure navy',
  mint:'plain etch polish tile goldPanel check frame cross rim flare spiral boltFrame hFrame vFrame granite slate',
  reds:'plain recess mesh maze tile vFrame hFrame cross scatter check clover lattice '+
    'darkTile darkRough darkSteel darkPlate',
  reed:'plain frame bigBrick etch maze elbowH elbowV spiral cross rim scatter recess polish dull ribV ribH',
  roen:'plain dull slash diagonal frame hFrame vFrame quarter flare recess hArrows vArrows gravel tile rough crazy',
  sols:'plain shine rough polish frame rosette spiral hRail vRail slash cornerStripe quarter warm orange maze recess',
  sync:'plain recess scatter cross corner cable flare grid maze holes slit slash streak code graphite brushed',
  tank:'plain intake port hFrame recess ribH ribV mesh rough slash weave hWheel vWheel studs brick tile',
  vect:'plain recess corner cross vFrame hFrame check concentric dots slash hMesh vMesh grid lattice maze pins',
  vena:'flat frame recess corner cross hFrame vFrame maze sockets grid lattice cable cornerCable tile plain dull',
  ztyl:'frame sockets recess port ring corner cable hollow shine grey skull tile rough cross flare cornerCable'
};
function industrialFace(name,i) {
  const motif=drawings[name].split(' ')[i];
  const late=name==='sols'&&i>=12;
  const c=late?'ae4624':name==='azur'&&i===14?'30323a':tone[name],hi=shade(c,29);
  const ground=shade(c,-47),deep=shade(c,-78);
  const ink=['sync','jelt','vect','azur'].includes(name)?'1d1d24':ground;
  const patina=name==='kryp'?'c2a460':hi;
  function cutout(width,trim=ground) {
    return slab(c)+bevel(width,width,128-2*width,128-2*width,9,4,trim,-27);
  }
  const ribs=(horiz,n=5,tint=c)=>turn(horiz?90:0,repeat(n,j=>{
    const width=128/n;
    return rectangle(j*width,0,width,128,shade(tint,-30))+
      rectangle(j*width+2,0,width-5,128,tint)+rectangle(j*width+3,0,3,128,shade(tint,24));
  }));
  const bars=(horiz,n=4,tint=hi)=>turn(horiz?90:0,repeat(n,j=>rectangle((j+.5)*128/n-3,0,6,128,tint)));
  const hatch=(rows,columns,tint,depth=20)=>masonry({color:tint,mortar:ground,bounded:true,rows,columns,
    edge:3.6,corner:3,stagger:rows===columns?0:.5,depth});
  const set=(n,fn)=>repeat(n,y=>repeat(n,x=>move((x+.5)*128/n,(y+.5)*128/n,fn(x,y))));
  const checker=(n,tint)=>set(n,(x,y)=>x%2===y%2?rectangle(-64/n,-64/n,128/n,128/n,tint):'');
  const ribbed=(horizontal,tint)=>bars(horizontal,8,tint)+bars(!horizontal,3,ground);
  const beam=bevel(0,0,128,16,2,3,c);
  const line=rectangle(0,0,128,8,hi)+rectangle(0,8,128,4,ground);
  const cable=(horizontal,tint)=>turn(horizontal?90:0,rectangle(26,0,76,128,ink)+
    rectangle(29,0,6,128,tint)+rectangle(93,0,6,128,tint)+rectangle(42,0,44,128,c));
  const star=polygon([[0,0],[52,35],[64,11],[81,37],[128,0],[91,63],[128,128],[68,87],
    [0,128],[36,64]],hi);
  const diag=repeat(9,j=>polygon([[-128+j*32,0],[-115+j*32,0],[13+j*32,128],[j*32,128]],ink));
  const point=()=>disk(64,64,41,ground,8,30,6)+disk(64,64,25,patina,7,28,6);
  const spiralCut=spiral(64,63,59,60,2.65,5,ink,.37);
  const bent=four(polygon([[0,0],[40,0],[40,10],[10,10],[10,37],[0,37]],patina));
  const stone=(count,depth=19)=>rock({color:c,count,depth,seed:12});
  const engraving=(motif,depth=22)=>relief({color:c,motif,depth,width:5,seed:47});
  const item=()=>{
    switch(motif) {
      case 'plain': return stone(12,9);
      case 'polish': return panel({color:hi,rim:6,studs:0,shine:.18});
      case 'dull': return slab(shade(c,-19),1);
      case 'flat': return stone(8,9)+rectangle(0,0,128,128,deep,.52);
      case 'warm': return slab('b73d1b');
      case 'orange': return slab('b54e23');
      case 'grey': return slab('9c9a9f');
      case 'frost': return slab('7889a9')+polygon([[0,81],[77,0],[99,0],[0,105]],hi,.18);
      case 'azure': return slab('426080');
      case 'navy': return slab('203454');
      case 'granite': return rock({color:'878785',count:12,depth:9});
      case 'slate': return slab('60666c');
      case 'darkTile': return hatch(2,2,'362731')+grid(c,1);
      case 'darkRough': return rock({color:'74362e',count:24,depth:30,variation:30,openPlanes:false});
      case 'darkSteel': return slab(dark)+four(bevel(2,2,22,7,1,2,c));
      case 'darkPlate': return slab(dark)+rectangle(0,0,128,128,c,.17);
      case 'graphite': return rock({color:'27252a',count:16,depth:9});
      case 'brushed': return slab(dark)+polygon([[0,0],[128,0],[128,124],[82,54],[30,64]],'60575f',.24);
      case 'intake': return slab(c)+bevel(23,23,82,82,7,6,ground,-28)+fit(25,25,78,78,grid(c,4,true));
      case 'medallion': return engraving('rosette')+disk(64,64,23,patina,7)+disk(64,64,13,hi,6);
      case 'floor': return slab(c,1)+border(c,5);
      case 'socket': return slab(c)+border(hi,10)+disk(64,64,54,ink,8,-32);
      case 'slotH': case 'slotV': return turn(motif==='slotH'?0:90,fill(c)+
        rectangle(0,25,128,78,ink)+disk(64,64,53,ink,10,12));
      case 'chaseH': case 'chaseV': return turn(motif==='chaseH'?0:90,fill(ink)+
        rectangle(0,21,128,86,c)+disk(64,64,55,ink,10));
      case 'seamH': case 'seamV': return turn(motif==='seamH'?0:90,slab(ground)+
        rectangle(0,47,128,32,ink)+rectangle(0,52,128,22,deep));
      case 'elbowH': case 'elbowV': return turn(motif==='elbowH'?0:90,fill(c)+
        repeat(4,i=>rectangle(0,i*16,128-i*16,7,ground)+rectangle(121-i*16,i*16,7,128-i*16,ground))+
        repeat(4,i=>rectangle(0,64+i*16,64-i*16,7,ground)+rectangle(57-i*16,64+i*16,7,64-i*16,ground)));
      case 'holes': return fill(c)+set(4,()=>bevel(-8,-8,16,16,2,3,dark));
      case 'slit': return fill(ink)+repeat(6,i=>rectangle(8+i*20,0,5,128,c));
      case 'streak': return fill(ink)+polygon([[0,0],[17,0],[128,111],[128,128],[111,128],[0,17]],c)+
        four(disk(26,16,5,c,6));
      case 'code': return grid('3d3a41',4)+set(4,()=>disk(0,0,4,c,5));
      case 'shine': return slab(shade(c,48))+polygon([[0,0],[105,0],[68,54],[14,62],[0,122]],'fffeed',.23);
      case 'brick': return hatch(4,2,c);
      case 'bigBrick': return hatch(2,1,c);
      case 'tile': return hatch(4,4,c,14);
      case 'flagStone': return hatch(6,3,c,28);
      case 'leather': return slab(c)+four(beam)+corners(hi,4,9);
      case 'rough': return rock({color:c,count:24,depth:32,variation:36,openPlanes:false,seed:18});
      case 'crazy': return rock({color:hi,count:17,roughness:.42,variation:30,openPlanes:false,seed:27});
      case 'gravel': return rock({color:ground,count:38,depth:23,openPlanes:false,seed:27});
      case 'scatter': return stone(16,26)+four(disk(31,18,8,patina,5)+disk(46,49,10,ink,5));
      case 'check': return checker(6,hi);
      case 'weave': return mesh({color:c,weave:'diamond',pitch:5,border:false});
      case 'mesh': return grid(c,6);
      case 'grid': return grid(c,3);
      case 'litH': return ribbed(true,'7beaec');
      case 'litV': return ribbed(false,'7beaec');
      case 'hMesh': return ribbed(true,c);
      case 'vMesh': return ribbed(false,c);
      case 'lattice': return grid(c,4)+set(4,()=>disk(0,0,6,patina,5));
      case 'ribV': return ribs(false);
      case 'ribH': return ribs(true);
      case 'rail': return cable(false,c)+rectangle(0,49,128,8,hi);
      case 'hRail': return cable(true,hi)+bars(true,6);
      case 'vRail': return cable(false,hi)+bars(false,6);
      case 'vFrame': return rectangle(15,0,98,128,c)+turn(90,line+turn(180,line));
      case 'hFrame': return rectangle(0,15,128,98,c)+line+turn(180,line);
      case 'cross': return rectangle(0,46,128,36,c)+rectangle(46,0,36,128,c)+disk(64,64,20,hi,6);
      case 'quarter': return hatch(2,2,c)+grid(hi,1);
      case 'bubbles': return set(5,()=>disk(0,0,9,c,8,32));
      case 'sockets': return set(3,()=>bevel(-16,-16,32,32,5,4,c,25));
      case 'pins': return four(disk(31,31,9,hi,6,34))+disk(64,64,7,c,5);
      case 'dots': return set(6,()=>disk(0,0,5,hi,5));
      case 'studs': return stone(12)+set(4,()=>disk(0,0,6,hi,5));
      case 'studded': return hatch(2,2,c)+set(2,()=>disk(0,0,7,hi,5));
      case 'clover': return checker(4,c)+set(4,()=>disk(0,0,9,hi,6));
      case 'diagonal': return slab(c)+polygon([[0,0],[12,0],[128,116],[128,128],[116,128],[0,12]],ground);
      case 'slash': return fill(c)+diag;
      case 'cornerStripe': return fill(c)+diag+bent;
      case 'maze': return fill(c)+spiralCut+spiral(61,59,59,60,2.65,5,hi,.37)+corners(patina,5,11);
      case 'spiral': return slab(c)+move(2,4,spiralCut)+spiral(64,63,59,60,2.65,5,hi,.37);
      case 'goldPanel': return slab(c)+border(patina,11)+corners(patina,5,8);
      case 'corner': return slab(ground)+bent;
      case 'frame': return slab(c)+border(hi,9);
      case 'framed': return slab(c)+border(hi,12)+corners(ground,5,9);
      case 'boltFrame': return slab(c)+bent+corners(ground,5,12);
      case 'flare': return star+disk(64,64,26,c,8);
      case 'recess': return cutout(12);
      case 'concentric': return cutout(16)+bevel(36,36,56,56,6,4,c)+bevel(50,50,28,28,4,4,ink);
      case 'inset': return cutout(26,shade(c,-14))+corners(patina,5,11);
      case 'eye': return cutout(17)+point();
      case 'wheel': return slab(c)+point()+corners(patina,5,11);
      case 'hWheel': return cable(true,c)+point();
      case 'vWheel': return cable(false,c)+point();
      case 'ring': return disk(64,64,54,c,10)+disk(64,64,41,deep,10);
      case 'rim': return fill(c)+disk(64,64,42,ground,10)+disk(64,64,31,hi,10);
      case 'port': return slab(c)+disk(64,64,31,deep,8,-25);
      case 'cable': return four(rectangle(48,0,32,24,c))+point();
      case 'cornerCable': return bent+grid(c,2);
      case 'duct': return rectangle(0,28,128,72,c)+cable(true,hi);
      case 'hollow': return cutout(16,deep)+border(ground,8);
      case 'etch': return engraving('scroll',15);
      case 'etched': return engraving('border',16);
      case 'rosette': return engraving('rosette');
      case 'skull': return skull(hi);
      case 'hArrows': case 'vArrows': {
        const arrows=repeat(4,i=>move(0,32*i,polygon([[0,0],[64,19],[128,0],[128,12],[64,31],[0,12]],ink)));
        return fill(c)+turn(motif==='hArrows'?90:0,arrows);
      }
      default: throw Error('Unknown motif '+name+' '+i);
    }
  };
  return fill(ink)+fit(0,0,128,128,item());
}
module.exports=key=>{
  const [,name,variant]=key.split('/');
  if(name==='xtone_tile')return panel({color:'88828b'});
  const i=name==='agon'?Number(variant.split('_')[2]):Number(variant);
  return drawings[name]?industrialFace(name,i):chromatic(name,i);
};

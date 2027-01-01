'use strict';
const {shade,polygon,rectangle,bevel,move,group,random}=require('../core.cjs');
const {bolt,strap}=require('../hardware.cjs');
const {compose}=require('../surface.cjs');
const timber=require('../timber.cjs');
const {fruit}=require('./grove.cjs');
const metal='817570';

function bounds(shape) {
  const left=['single','left'].includes(shape)?10:0;
  const right=['single','right'].includes(shape)?118:128;
  return {left,right};
}
function rail(color,y,height) {
  return rectangle(0,y,128,height,shade(color,-30))+rectangle(0,y,128,height-3,color)+
    rectangle(0,y,128,2,shade(color,23))+polygon([[26,y+height],[39,y+height-5],[47,y+height]],shade(color,-24));
}
function face(color,shape,seed) {
  const {left,right}=bounds(shape);
  let body=timber({color:shade(color,-25),seed,boards:3,grain:1});
  if(left)body+=bevel(0,0,10,128,1,2,color);
  if(right!==128)body+=bevel(118,0,10,128,1,2,color);
  return body+rail(color,0,17)+rail(color,117,11);
}

function front(color,shape,style,seed) {
  const {left,right}=bounds(shape);
  let body=face(color,shape,seed);
  function leaf(x,y,w,h,mode) {
    const sub=bevel(0,0,w,h,4,4,color,22)+bevel(6,6,w-12,h-12,3,3,shade(color,-7),-21);
    const lever=(u,v,flip)=>move(u,v,group('rotate('+(flip?90:0)+')',
      bevel(-14,-4,28,10,2,2,'3d3431',-18)+strap(-12,-3,24,6,metal,28)+bolt(-11,0,3,metal)+bolt(11,0,3,metal)));
    let detail='';
    if(mode==='left'||mode==='right')detail=lever(mode==='left'?w-10:10,h*0.5,true);
    else if(mode==='pair')detail=lever(w/2,h/2,false);
    else if(mode==='knob')detail=bolt(w/2,h/2,6,metal);
    else throw Error('Unknown hardware '+mode);
    return move(x,y,sub+detail);
  }
  const w=right-left-4;
  const split=(mode,y,h)=>{
    body+=leaf(left+2,y,w/2-1,h,mode||'left')+leaf(left+w/2+3,y,w/2-1,h,mode||'right');
  };
  switch(style) {
    case 'cupboard_1':split(null,20,94);break;
    case 'front_3':
      body+=rail(color,17,11);
      split(null,30,84);
      break;
    case 'cupboard_2':body+=leaf(left+2,20,w,94,'right');break;
    case 'front_1':
      split('knob',19,30);
      for(const y of [51,84])body+=leaf(left+2,y,w,31,'pair');
      break;
    case 'front_2':
      for(const y of [19,68])body+=leaf(left+2,y,w,46,'pair');
      break;
    case 'front_4':
      for(const y of [19,51,83])body+=leaf(left+2,y,w,30,'pair');
      break;
    default:throw Error('Unknown cabinet '+style);
  }
  return body;
}

function shelf(color,shape,seed) {
  const {left,right}=bounds(shape);
  let body=face(color,shape,seed);
  const div=bevel(59,18,10,100,1,2,color);
  for(const y of [18,70]) {
    body+=rectangle(left,y,right-left,46,shade(color,-83))+
      polygon([[left,y],[right,y],[right,y+8],[left+6,y+5],[left,y+34]],'211510',0.42);
  }
  return body+div+rail(color,62,9);
}

function prop(kind,index,color,seed) {
  const hue=['993c38','83af6d','b28849','428491','96538b'][index%5];
  if(kind==='books') {
    let body='',x=-19;
    const roll=random(seed);
    for(let i=0;i<4;i++) {
      const h=24+roll()*11,c=[hue,'b9a55d','558664','5d739b'][i];
      const book=bevel(0,-h,8,h,1.5,1.5,c)+rectangle(1,-h+4,6,2,'efd288')+
        rectangle(1,-6,6,1.5,'d5bb84');
      body+=move(x,0,group('rotate('+(i===3?10:0)+')',book));
      x+=9;
    }
    return body;
  }
  if(kind==='cobwebs') {
    const web='<path d="M0 0V34M0 0H41M0 0L37 28M0 0L15 34M0 0L41 10'+
      'M0 15Q5 12 7 15Q9 9 15 11Q14 5 20 5Q18 3 20 0'+
      'M0 30Q9 24 13 29Q17 17 29 22Q29 11 36 9Q30 5 33 0" '+
      'stroke="#ece2cd" stroke-width="2.6" fill="none"/>';
    return index%2?move(21,-38,group('scale(-1 1)',web)):move(-21,-38,web);
  }
  if(kind==='pots')return bevel(-16,-20,32,20,5,3,color)+bevel(-19,-24,38,7,2,2,shade(color,17))+
    rectangle(-12,-13,24,3,shade(color,54));
  if(kind==='potions')return bevel(-7,-31,13,14,2,2,'939aa9')+fruit(0,-13,hue,13)+
    bevel(-9,-35,17,6,1,1,'bf976e')+rectangle(-6,-19,3,6,'ffffff',0.62);
  throw Error('Unknown shelf contents '+kind);
}

function overlay(kind,shape) {
  const {left,right}=bounds(shape);
  const phase={left:1,right:2,single:3,middle:4}[shape];
  let body='';
  for(const [i,x]of [(left+59)/2,(69+right)/2].entries())for(const [j,y]of [61,115].entries()) {
    const index=i+2*j+phase;
    const paint=['d5cebd','9c6652','7893ad','907557'][index%4];
    body+=move(x,y,prop(kind,index,paint,78+index*43));
  }
  return body;
}

function oven(ctx,name) {
  const wall=ctx.use('masonry')({color:'9f5441',mortar:'704439',rows:4,columns:2,depth:22,seed:39});
  const lit=name.endsWith('_on');
  const inner=(x,y,w,h)=>{
    if(!lit)return '';
    const base=rectangle(0,0,100,64,'913d27')+
      polygon([[0,64],[0,29],[16,41],[13,23],[25,10],[37,27],[46,5],[66,30],[74,11],[92,30],
        [93,46],[100,37],[100,64]],'ec7022')+
      polygon([[0,64],[19,53],[23,34],[34,45],[43,33],[49,14],[61,42],[70,37],[72,23],
        [86,47],[84,57],[100,64]],'ffc237')+
      polygon([[18,64],[27,50],[35,55],[54,36],[52,48],[72,58],[78,45],[84,64]],'fff5b4')+
      polygon([[63,19],[70,9],[69,19],[65,24]],'ffd858');
    return move(x,y,group('scale('+w/100+' '+h/64+')',base));
  };
  if(name==='oven_bottom')return wall;
  if(name==='oven_side')return wall+bevel(0,38,128,52,2,5,'504b52')+bevel(9,45,110,37,4,4,'655e63');
  if(name.startsWith('oven_front')) {
    const opening='M19 91V65L30 49L52 42H79L103 53L110 67V91Z';
    return wall+bevel(0,29,128,73,4,6,'464047')+bevel(10,35,108,64,13,6,'796f69')+
      compose({body:rectangle(12,38,103,61,'211a1d')+inner(15,41,98,50),mask:opening})+
      bevel(11,89,106,8,2,2,metal)+bolt(8,61,4,metal)+bolt(120,61,4,metal);
  }
  if(!name.startsWith('oven_top'))throw Error(name);
  let body=wall+bevel(17,14,94,100,8,6,'514b4f',-28);
  for(const x of [28,55,82])body+=bevel(x,24,18,80,4,3,'18151b',-26)+inner(x+2,27,14,74);
  return body;
}
module.exports={front,shelf,overlay,oven,rail};

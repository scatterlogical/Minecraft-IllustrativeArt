'use strict';
const {rectangle,polygon,facets,move,turn,group,shade,bevel,spiral}=require('../core.cjs');
const {regular,compose,fill,path}=require('../surface.cjs');
const {bolt,tube,disk,strapFace,outline}=require('../hardware.cjs');
const {frame,star,jewel}=require('./runestone.cjs');
const {atlas,slab}=require('./monument.cjs');
const {carving}=require('../ribbon.cjs');
const timber=require('../timber.cjs');
const rock=require('../rock.cjs');
const brass='ce9037',clay='753d20',leather='572127',bone='d6bc8b';
function glass(color,gold) {
  let body=frame(0,0,128,128,color,7,24);
  for(const angle of [0,180])body+=turn(angle,
    polygon([[0,0],[19,0],[4,14],[0,26]],color)+
    polygon([[15,54],[22,36],[52,13],[48,25]],gold?'ffeab4':'dbe3ff',gold?0.86:0.69)+
    polygon([[29,55],[36,44],[54,33],[50,41]],gold?'ffe4a3':'dbe3ff',0.56)+
    (gold?polygon([[0,0],[56,0],[35,19],[11,48],[0,57]],'eab24d',0.73):''));
  return body;
}
function jar(face) {
  const glass='b2d9e1';
  if(face==='side')return strapFace(40,8,48,16,clay,23)+frame(24,24,80,104,glass,7,31)+
    path('M35 67L38 44L53 35L69 34Z M39 80L39 73L55 58Z M88 109L95 87V108L81 116Z','e3ffff',0.91);
  let body=frame(24,24,80,80,glass,8,28)+polygon([[29,48],[31,29],[60,29]],'edfdfa',0.87);
  if(face==='top')body+=move(40,40,slab(48,48,'86401f',21)+spiral(24,24,20,21,2,5,'5b2b18'));
  return body;
}
function chain() {
  const link=frame(0,0,24,32,brass,7);
  let body='';
  for(let j=0;j<=3;j++) {
    const y=j*128/3;
    body+=move(0,y-16,link)+move(24,y-128/6-16,link);
    if(j<3)body+=tube(8,y+8,8,26,brass,31);
    body+=tube(32,y-13,8,26,brass,31);
  }
  return body;
}
function lantern(soul,i) {
  const color=soul?'5fd9ed':'ffb43d',core=soul?'c8ffff':'fff99a';
  const light=shade(color,[0,18,-11][i]);
  let body=strapFace(8,0,32,16,brass,29)+rectangle(0,16,48,56,light)+
    disk(24,44,21,shade(light,16),7,34)+jewel(24,44,13+i,core)+
    strapFace(0,16,48,7,brass,39)+strapFace(0,65,48,7,brass,31);
  for(const angle of [-44,44])body+=group('rotate('+angle+' 24 44)',tube(22,13,4,62,'925122',24));
  body=compose({body,mask:'M0 16H48V72H0Z M8 0H40V16H8Z'});
  // Hanging and standing lanterns share the loop. The BD parent also reads UV 12..16 for its lid.
  return body+move(0,72,slab(48,48,brass,34)+jewel(24,24,18,light))+
    frame(88,8,24,32,brass,7)+frame(88,48,24,32,brass,7)+tube(96,72,8,24,brass,31)+
    move(96,96,slab(32,32,'a87131',27));
}
function mortar() {
  return move(0,16,slab(64,48,'201e31',19)+strapFace(0,0,64,11,'454357',25))+
    frame(64,0,64,64,'373444',8)+move(0,64,slab(64,64,'1c1b28',13))+
    move(64,64,slab(64,64,'151226',18)+disk(32,32,29,'221f31',8,-23));
}
function egg(top) {
  const mask=top?'M16 16H112V112H16Z':
    'M40 0H88V8H96V24H104V40H112V104H104V120H96V128H32V120H24V104H16V40H24V24H32V8H40Z';
  const body=rock({color:'4a291a',depth:19,count:14,openPlanes:false,seed:top?27:32})+
    jewel(44,49,9,'d79037')+jewel(81,75,12,'e6a344')+jewel(54,94,5,'b1782c');
  return compose({mask,body});
}

function desk(part) {
  if(part==='top')return timber({seed:19,boards:3,grain:1,color:'8d4925',groove:4,depth:20});
  if(part==='bottom')return strapFace(8,8,24,112,clay,16)+strapFace(96,8,24,112,clay,16)+
    strapFace(32,8,64,24,clay,16);
  const inside=part==='inside',back=part.endsWith('back');
  let body=inside?'':strapFace(0,32,128,24,'995332',29);
  if(part==='front'||back) {
    for(const x of [8,96])body+=tube(x,56,24,48,clay,23);
    body+=move(32,56,slab(64,72,back?'683417':'552f20',16,5));
    for(const x of [8,96])body+=strapFace(x,104,24,24,clay,23);
  }else{
    body+=move(8,56,slab(88,48,inside?'62331f':clay,16));
    body+=tube(96,56,24,48,clay,24)+strapFace(8,104,112,24,'7a3f21',20);
  }
  if(part==='research_desk_back')body+=path('M45 95L47 67L79 66L81 96L73 94L72 73L54 74L53 94Z','e5a349');
  if(part==='research_desk_side')body+=spiral(52,79,21,19,1.6,5,'dda34c');
  return body;
}
function cover(front,inside) {
  let body=slab(96,128,inside?'42232d':leather,26,5);
  if(inside)return body+frame(4,6,88,116,'522831',4);
  for(const x of [0,80])for(const y of [0,109])body+=strapFace(x,y,16,19,brass,30);
  body+=frame(11,11,74,106,'77332c',5);
  if(front)body+=disk(48,64,31,'351924',8,-27)+
    path('M21 55L26 42L71 45L75 54L67 53L70 80L60 85L57 52L40 51L37 81L27 76L32 54Z',brass)+
    jewel(49,77,7,'e9b24f');
  else for(const y of [36,53,69,90])body+=strapFace(22,y,51,7,'43212a',12);
  return body;
}
function bookEnd(part) {
  if(part!=='side')return move(16,0,cover(part==='front',part==='inside'));
  let body=fill(leather);
  for(const [x,y,w] of [[8,8,80],[8,40,112]])body+=strapFace(x,y,w,16,bone,28)+
    rectangle(x,y+7,w,2,'b08b55');
  for(const x of [16,96])body+=strapFace(x,96,16,32,brass,28);
  return body+strapFace(96,0,16,24,brass,30)+rectangle(112,0,16,24,'ad1830');
}
function page(index) {
  let body=slab(80,112,'ead39d',19,3);
  for(let i=0;i<10;i++) {
    const end=52+(index*13+i*31)%20;
    if(index===2&&i<5)continue;
    const x=18+((i*17+index)%14);
    body+=polygon([[9,i*10+7],[x,i*10+8],[x-1,i*10+13],[9,i*10+12]],'b1895c')+
      polygon([[x+4,i*10+7],[end,i*10+8],[end-1,i*10+11],[x+5,i*10+12]],'bb956b');
  }
  return body+(index===2?spiral(38,30,24,23,2,6,'926c46'):'');
}
function book() {
  const {box,finish}=atlas(64,64);
  // Deliberately absent inward edges belong to the hinges. Only the exposed page sides receive paper.
  box(26,0,4,16,1,(w,h,s)=>s===2||s===4?'':slab(w,h,leather,15)+
    (s===5?strapFace(0,19,w,10,brass,25)+strapFace(0,99,w,10,brass,25):''));
  for(const [u,hidden] of [[0,4],[36,2]])box(u,0,12,16,1,(w,h,s)=>
    s===hidden?'':s===3||s===5?cover(!u,s===3):slab(w,h,'75332b'));
  for(const [u,w] of [[56,4],[50,3]])box(u,18-w,0,3,w,(a,b,s)=>s===4?slab(a,b,brass,26):'');
  box(22,17,2,14,1,(w,h,s)=>[0,1,3].includes(s)?slab(w,h,bone):'');
  for(const [u,edge] of [[0,2],[28,4]])box(u,17,10,14,1,(w,h,s)=>
    s===3?page(u?2:1):s===edge||s<2?slab(w,h,bone):'');
  box(50,21,2,4,0,(w,h,s)=>s===3?polygon([[0,0],[16,0],[15,25],[8,19],[1,28]],'9c1d28'):'');
  for(const u of [0,20])box(u,32,10,14,0,(w,h,s)=>page(u+s));
  box(0,47,13,13,0,(w,h,s)=>s===3?path('M12 88L23 48L42 41L48 27L63 23L77 5L99 6L89 34L66 42L75 46'+
    'L47 62L45 74Z','fff6d9')+path('M13 89L90 13L51 62L38 65L12 102L5 99Z','ccaa75'):'');
  return finish();
}
function skull(kind) {
  const gold=kind==='aurealic',ancient=kind==='eternal',decay=['','cracked','fragmented','fading'].indexOf(kind);
  const {box,finish}=atlas(gold||ancient?64:32,16);
  const accent=gold?'f9ba4a':'9bbb57';
  box(0,0,8,8,8,(w,h,s)=>{
    const front=s===3;
    if(s===1)return frame(0,0,64,64,'30263d',8);
    let body=slab(64,64,front?'3d2f58':'302640',18,7)+
      polygon([[3,26],[17,9],[35,8],[21,20],[22,30],[12,42]],'78629a',0.32);
    if(decay>0){
      const cut=[
        [[9,12],[28,18],[21,31],[31,34],[29,52],[25,64]],
        [],
        [[64,44],[51,38],[48,49],[32,53],[27,64]],
        [[25,0],[43,23],[39,29],[43,37],[27,50],[28,60]],
        [[0,49],[23,45],[33,54],[47,40],[64,36]],
        [[0,36],[14,35],[27,16],[25,7]]
      ][s];
      const fold=carving(42+s,0.61).ribbon(cut,decay*4);
      body+=fold.band(-1,1,'a09bab')+fold.band(0,0.53,'dedacd');
      if(decay>1){
        const [x,y]=cut[2];
        body+=move(x,y,group('rotate('+s*54+')',polygon([[4,0],[-11,-9],[-26,5],[-9,-3],[3,7]],'b6b0b1')));
      }
      if(decay>2)body+=polygon([[0,43],[11,31],[21,42],[28,37],[42,47],[52,35],[64,39],[64,64],[0,64]],'9f9aa4');
    }
    if(front) {
      for(const x of [19,45])body+=disk(x,35,12,'201523',6,-28)+disk(x,35,8,gold||ancient?'ffe9ae':'0b0713',5);
      body+=polygon([[27,49],[32,41],[36,49]],'1e1420')+bevel(18,52,28,7,2,2,'21172c',-21);
      if(gold||ancient)body+=disk(32,13,9,'221530',6)+jewel(32,12,7,accent);
    }
    return body;
  });
  if(gold||ancient)box(32,0,8,8,8,(w,h,s)=>{
    if(s<2)return ancient&&s===0?disk(32,32,14,'636459',7)+jewel(32,32,9,accent):'';
    if(s===5&&gold)return '';
    if(gold&&s!==3)return move(s===2?8:32,9,frame(0,0,24,24,brass,6));
    const band=gold?'c9842a':'849377';
    let body=path('M0 29L12 27L30 19L47 27L64 29V34L42 31L31 27L19 31L0 34Z',band);
    if(s===3)body+=polygon([[28,25],[32,2],[36,25],[48,21],[33,36],[14,20]],band)+jewel(32,21,5,accent);
    else body+=jewel(32,23,6,accent);
    return body;
  });
  return finish();
}
function soul() {
  const {box,finish}=atlas(64,32);
  box(0,0,8,8,8,(w,h,s)=>slab(w,h,'ece9ff',17,8)+
    polygon([[0,31],[15,5],[43,9],[25,24]],'ffffff',0.43));
  box(0,6,3,1,1,(w,h,s)=>slab(w,h,'474657',19,2)+(s===3?rectangle(4,1,4,4,'eeeeff'):''));
  for(const u of [22,34])box(u,17,2,5,4,(w,h)=>slab(w,h,'efefff',15,4));
  for(const [v,w,h,d] of [[16,6,5,5],[26,3,3,3]])box(0,v,w,h,d,(a,b,s)=>{
    if(s===5||s===3&&v===16)return '';
    return polygon([[0,0],[a,0],[a*0.8,b*0.54],[a*0.61,b*0.42],[a*0.5,b],[a*0.37,b*0.63],[0,b*0.82]],
      'e3e3ff')+polygon([[0,0],[a*0.37,0],[a*0.21,b*0.65]],'fffffb');
  });
  return finish();
}
function quantum(n,light) {
  return slab(64,64,n%2?'5f607e':'696989',21,6)+
    move(3,3,spiral(30,30,24,23,1.9,5,'8c8fa9',n*1.6))+
    spiral(30,30,24,23,1.9,5,light?'c0ceff':'44415e',n*1.6);
}
function injector(layer) {
  const {box,place,finish}=atlas(64,64);
  for(let j=0;j<4;j++) {
    if(!layer)box((j%2)*32,(j>>1)*16,8,8,8,(w,h,s)=>quantum(j+s,false));
    else place(0,32+j*8,16,8,move(46,3,group('rotate('+(90*j)+' 19 28)',
      spiral(18,27,20,24,1.7,5,'e9eeff')+polygon([[10,17],[2,1],[16,11]],'ffffff'))));
  }
  return finish();
}
module.exports={glass,jar,chain,lantern,mortar,egg,desk,bookEnd,book,skull,soul,quantum,injector};

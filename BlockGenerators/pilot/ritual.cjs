'use strict';
const {rectangle,polygon,bevel,facets,move,turn,group,shade,spiral}=require('../core.cjs');
const {path,regular,fill,compose,tau}=require('../surface.cjs');
const {bolt,tube,disk,strapFace,outline}=require('../hardware.cjs');
const {stone,jewel,star,frame}=require('./runestone.cjs');
const {slab}=require('./monument.cjs');
const {carving}=require('../ribbon.cjs');
const rock=require('../rock.cjs');
const dark='252432',iron='706e63',ink='110d1d',gold='c68b39';

function radial(count,art){
  let body='';
  for(let i=0;i<count;i++)body+=turn(i*360/count,art(i));
  return body;
}
function frieze(color=iron) {
  return radial(4,()=>frame(20,6,24,22,color,5,25)+frame(84,6,24,22,color,5,25)+
    polygon([[41,15],[53,15],[64,4],[77,15],[88,15],[89,19],[74,19],[63,11],[54,21],[41,20]],color));
}
function center(top) {
  const body=stone(true)+frieze();
  return body+(top?disk(64,64,40,'252432',10,-29)+polygon(regular(64,64,33,10),ink):
    frame(36,36,56,56,iron,7)+bevel(43,43,42,42,4,7,dark,-28));
}
const fire={fire:['c43716','ff8126','ffec96'],soul_fire:['26759a','30dae0','d3ffff'],
  enchanted_fire:['4440a9','787bff','d2e6ff']};
function furnace(kind,i) {
  const light=fire[kind],a=tau*i/8;
  let body=stone(true)+frieze()+rectangle(29,22,70,88,ink)+frame(24,16,80,96,iron,9);
  if(light) {
    const [low,mid,high]=light;
    for(const x of [8,111])for(const y of [20,87])body+=jewel(x+5,y+8,8,mid);
    for(const y of [12,116])for(const x of [32,96])body+=jewel(x,y,7,low);
    body+=rectangle(33,47,62,55,low,0.37);
    for(let j=0;j<6;j++) {
      const x=41+j*9,y=47+10*Math.sin(a+j*1.93)+Math.abs(j-2.5)*9;
      const d=Math.cos(a*2+j*4.4)*6;
      body+=polygon([[x-8,102],[x-8,y+22],[x+d,y+15],[x+d-2,y],[x+7,y+12],[x+11,y+30],[x+11,102]],low)+
        polygon([[x-7,102],[x-5,y+30],[x+d,y+15],[x+6,y+33],[x+10,102]],mid);
    }
    body+=polygon([[42,102],[57,82+dance(a)],[60,84],[70,60+dance(-a)],[73,85],[88,102]],high);
    function dance(t){return 6*Math.cos(t-1.5);}
  }
  return body+strapFace(21,103,86,10,'817d6a',27)+bolt(26,26,5,iron)+bolt(102,26,5,iron);
}
function channel(kind,i) {
  const light=fire[kind],a=tau*i/5;
  const body=stone(true)+path('M0 45L16 57L27 87H102L113 60L128 45V87L103 112H22L0 86Z',ink)+
    bevel(33,0,62,74,6,8,'24222e',23)+bevel(43,6,42,55,6,5,dark,-23);
  const lip=path('M0 56L12 60L25 84L31 93H97L113 67L128 56V83L100 106H27L0 83Z',light?light[0]:'313844');
  const sockets=path('M14 82L43 94L39 128H24L22 106Z M114 82L85 94L89 128H104L106 106Z',ink);
  if(!light)return body+sockets+lip;
  let stream='';
  for(const side of [0,1]) {
    const x=12+4*Math.cos(a+side*3),y=62+6*Math.sin(a+side*3);
    const glow=polygon([[0,y],[x,y+6],[15,81],[33,95],[55,98],[24,99],[0,80]],light[1])+
      polygon([[0,y+3],[x-6,y+7],[9,83],[0,74]],light[2]);
    stream+=side?group('translate(128 0) scale(-1 1)',glow):glow;
  }
  const tongues=path('M19 81L39 98L37 128H27L26 106Z M109 81L89 98L91 128H101L102 106Z',light[0])+
    path('M32 115L27 95L34 99Z M96 115L101 95L94 99Z',light[1]);
  return body+sockets+lip+tongues+stream;
}
function corner() {
  // The corner's north UV flips V. Its east face flips both axes.
  return stone(true)+path('M45 0H87L90 26L108 39L128 41V83L96 81L65 64L49 37Z',ink)+
    path('M56 0H83L88 24L103 37L128 45V72L104 67L77 51L58 35Z','313844')+
    polygon([[54,37],[79,65],[116,75],[89,74],[71,67]],'46444e');
}

const palette=[
  ['402320','714546','865167','ffc45d'],['53321a','af6528','812040','9fbafe'],
  ['201c29','ce8e34','aa1d38','afdeff'],['262639','898671','541743','cf579b'],
  ['242335','979780','302145','6684b3']];
function fabric(tier,lower) {
  const [,border,color]=palette[tier-1];
  const hem=tier===4?'ebc7a8':border;
  if(lower) {
    const length=[0,14,24,32,54][tier-1],y=64+length;
    let body=polygon([[42,64],[86,64],[82,y-7],[64,y],[45,y-6]],hem)+
      polygon([[46,64],[82,64],[77,y-9],[64,y-5],[48,y-9]],color)+
      polygon([[49,64],[54,64],[62,y-6],[51,y-8]],shade(color,17));
    for(const x of [0,121])body+=rectangle(x,64,7,Math.ceil(length*0.64),hem);
    if(tier===5)for(const x of [46,75])body+=tube(x,99,6,21,hem,24);
    return body;
  }
  const x=tier===1?34:42;
  return polygon([[x,8],[128-x,8],[128-x,64],[x,64]],hem)+
    polygon([[x+4,8],[124-x,8],[124-x,64],[x+4,64]],color)+
    polygon([[x+4,8],[55,8],[59,64],[x+5,64]],shade(color,14))+
    polygon([[78,10],[80,64],[68,64]],shade(color,-19))+
    (tier===1?path('M34 57L65 65L94 56V64H34Z',border):'');
}
function forge(tier,part,i=0) {
  const [base,trim,cloth,gem]=palette[tier-1];
  const cast=tier>3?'67685e':tier===1?'583033':base;
  if(part==='side_layer'||part==='top_layer'){
    let layer='';
    for(const x of [0,104])for(const y of part==='top_layer'?[0,104]:[0]){
      const color=shade(gem,28*i);
      layer+=move(x,y,slab(24,24,color,57,5)+polygon([[2,15],[2,2],[18,2],[7,7]],'ffffff',0.77));
    }
    return layer;
  }
  if(part==='cloth_side')return fabric(tier,true);
  if(part==='bottom')return move(8,8,slab(112,112,base,17,7)+frame(6,6,100,100,trim,7));
  if(part==='side') {
    const body=strapFace(8,104,112,24,base,24)+strapFace(16,96,96,8,trim,24)+
      tube(32,64,64,32,base,23)+strapFace(0,8,128,56,cast,27)+strapFace(0,56,128,8,trim,21)+
      fabric(tier,false);
    return body+disk(64,31,16,trim,6)+jewel(64,31,12,gem)+bolt(17,42,5,trim)+bolt(111,42,5,trim);
  }
  return slab(128,128,cast,22,8)+radial(4,()=>polygon([[23,0],[104,0],[99,13],[82,14],[65,28],
    [44,15],[29,13]],trim)+polygon([[30,0],[98,0],[94,10],[79,10],[65,21],[44,11],[34,11]],cloth)+
    jewel(64,10,8,gem))+disk(64,64,40,shade(cast,-8),8,-18)+spiral(64,64,31,31,1.8,5,shade(cast,22));
}
function pedestal(magnet,top=false) {
  const trim=magnet?'888e8c':gold;
  if(top)return move(16,16,slab(96,96,dark,24,7)+frame(0,0,96,96,trim,9)+
    (magnet?disk(48,48,28,trim,8,-30)+disk(48,48,19,'51576a',7):disk(48,48,26,'30343c',7,13)));
  return strapFace(8,96,112,32,dark,21)+strapFace(24,80,80,16,magnet?trim:'43404e',25)+
    tube(32,40,64,40,'282737',16)+strapFace(16,16,96,24,trim,32)+
    (magnet?disk(64,54,14,'1a1623',7)+jewel(64,53,10,'7450a4'):bolt(64,28,7,gold));
}
function spire(cursed,stage) {
  const color=cursed?'383b7e':'8fc8f6',light=cursed?'72afcf':'d5ffff',shadeColor=cursed?'241457':'808fee';
  if(stage==='top')return move(8,8,slab(112,112,color,42,9)+frame(13,13,86,86,light,6)+jewel(56,56,32,color));
  const [x,y,h]={upper:[24,16,112],middle:[16,0,128],lower:[8,0,64]}[stage],w=128-2*x;
  return move(x,y,rectangle(0,0,w,h,color)+polygon([[1,0],[w*0.45,0],[w*0.16,h],[0,h]],light,0.58)+
    polygon([[w*0.67,0],[w,0],[w,h],[w*0.48,h],[w*0.69,h*0.61]],shadeColor,0.6)+
    polygon([[0,h*0.76],[w*0.68,0],[w*0.88,0],[0,h*0.92]],light,0.65)+
    polygon([[w*0.28,h],[w,h*0.31],[w,h*0.74],[w*0.6,h]],light,0.57)+frame(0,0,w,h,color,5));
}
function socket() {
  return strapFace(0,64,128,64,dark,23)+strapFace(0,112,128,16,gold,34)+
    polygon([[8,47],[39,64],[64,37],[89,64],[120,47],[118,71],[90,89],[64,75],[33,87],[9,73]],gold)+
    polygon([[12,53],[39,69],[64,43],[88,69],[115,54],[92,75],[64,50],[39,75]],'f9c25a')+
    disk(64,81,19,gold,6)+jewel(64,81,14,'6d5aa5');
}
function aura(i) {
  const body=disk(64,64,43,'14092b',15,29,6)+polygon(regular(64,64,34,15),'07040b');
  return body+radial(5,j=>{
    const roll=i*24+j*2;
    const nodes=[[119,39,0.1],[110,29,0.56],[88,17,1],[69,16,0.89],[54,20,0.74],[39,35,0.63],
      [32,53,0.47],[39,71,0.1]];
    const {band}=carving(39+i+j,0.34).ribbon(nodes,8);
    return turn(roll,band(-1,1,'5c2898')+band(-0.63,0.67,'a85ce7')+band(-0.35,0,'e2bcff'));
  });
}
function whirlwind(top,i) {
  if(top)return turn(i*15,radial(4,()=>{
    const {band}=carving(24,0.4).ribbon([[117,48,0.1],[104,26,0.5],[66,13,1],[29,26,0.78],[13,61,0.2]],10);
    return band(-1,1,'858996')+band(-0.6,1,'fffbef');
  }));
  let body='';
  for(let j=0;j<4;j++) {
    const w=j<2?128:64,y=j*32;
    for(let start=-w;start<128;start+=w){
      const x=start+((i+3*j)%16)*w/16;
      body+=polygon([[x,y+5],[x+w*0.5,y],[x+w*0.85,y+5],[x+w*0.7,y+18],[x+w*0.21,y+23],
        [x+w*0.48,y+12]],'fbfaf4')+
        polygon([[x+w*0.4,y+22],[x+w*0.72,y+12],[x+w*0.85,y+5],[x+w*0.74,y+20]],'a4afb3');
    }
  }
  return body;
}
module.exports={center,furnace,channel,corner,forge,pedestal,spire,socket,aura,whirlwind};

// Work on the full ritual plane. These five layers rotate independently of the forge.
function circle(name) {
  const pact=name==='outer/pactum',outer=name.startsWith('outer/'),ready=name==='valid_ritual_indicator';
  const tone=pact?'ebbf4c':outer?'aec9ff':'d0c8fb';
  const line=(points,w=1,closed=false)=>{
    const {band}=carving(11,0.18).ribbon(points,w,{closed});
    return band(-1.7,1.7,tone,0.26)+band(-1,1,tone)+band(-0.5,0.45,'fffffc');
  };
  const ring=(x,y,r,n=6)=>line(regular(x,y,r,n),0.86,true);
  const dot=(x,y,r)=>jewel(x,y,r,tone);
  let body='';
  if(ready) {
    for(let k=18;k>0;k--)body+=polygon(regular(64,64,k*1.54,20),tone,0.045);
    body+=radial(12,j=>spiral(64,5,3.3,3,1.7,5,tone,j*0.1)+
      dot(51,6,1.1)+dot(77,6,1.1)+line([[55,6],[60,4.6],[62,5]],0.7));
  } else if(outer) {
    body+=ring(64,64,46,48)+ring(64,64,53,56);
    if(!pact)body+=radial(24,j=>ring(64,14.5,2.8,j%3?5:7)+
      (j%3?'':dot(64,14.5,1.5))+polygon([[58,12],[59,15],[58,17],[57,14]],tone));
    else body+=radial(4,()=>polygon([[49,5],[79,5],[65,23]],'6a421f',0.63)+
      line([[51,6],[78,6],[65,23]],1.3,true)+line([[58,13],[64,2],[70,13]],1,true)+
      line([[83,13],[98,10],[100,23],[111,19],[117,36],[103,33],[97,22],[86,23]],0.94,true)+
      dot(94,23,3.1)+dot(104,31,2.5));
  } else {
    const union=name==='inner/union';
    body+=radial(8,j=>ring(64,26,3.25,j%2?5:7));
    if(union)body+=radial(4,()=>line([[43,24],[48,34],[56,40],[65,43],[77,38],[85,25]],1.3)+
      line([[64,30],[64,34],[73,42],[87,45],[83,62],[85,78]],1.1)+
      line([[83,46],[78,53],[77,44]],0.85))+ring(64,64,19,8);
    else body+=radial(4,()=>line([[39,47],[46,37],[57,33],[64,43],[71,34],[84,41],[91,50]],1.2)+
      spiral(56,49,6,6,1.7,5,tone)+ring(51,51,4.2)+line([[51,55],[51,73]])+dot(55,25,1.5));
  }
  return {body:group('scale(5)',body),w:640,h:640};
}
module.exports.circle=circle;

'use strict';
const {leaf}=require('./grove.cjs');

function lily(t) {
  const centre=[127,124];
  const outline=[[127,100],[119,86],[94,58],[66,27],[46,19],[21,55],[7,97],[3,132],
    [13,172],[33,212],[71,241],[122,252],[154,249],[192,236],[228,202],[245,161],
    [252,110],[243,69],[222,38],[188,13],[157,4],[141,41]];
  const inset=outline.map(([x,y])=>[centre[0]+0.93*(x-centre[0]),centre[1]+0.92*(y-centre[1])]);
  let pad=t.facets(outline,inset,'4d5e35',15,'5f8041');
  for(const i of [4,7,9,11,14,16,19]) {
    const [x,y]=inset[i];
    const mid=[(x+127)/2,(y+124)/2];
    const shape=[centre,[...mid,0.76],[x,y,0.12]];
    pad+=t.polygon([centre,inset[i],inset[(i+1)%inset.length]],'96af63',0.45);
    pad+=t.cut(shape,9,'4f6835',16);
  }
  return pad+t.disk(127,124,11,'728445',6,-16);
}
function lotus(t) {
  let body=t.cut([[63,129],[66,113],[57,98,0.3]],11,'597c2c',21);
  for(const [a,r] of [[-75,1.56],[65,1.46],[-25,1.63],[13,1.83],[39,1.59],[-51,1.52]]) {
    body+=leaf(t,64,103,r,a,'e1618b');
  }
  body+=t.disk(64,75,18,'da8718',8,24);
  for(const x of [53,64,76])body+=t.jewel(x,x===64?59:67,6,'ffd664');
  return body+leaf(t,64,107,1.22,-68,'cf306a')+leaf(t,64,107,1.41,64,'c34468')+
    leaf(t,64,109,0.86,10,'ea5487');
}
function fern(t,potted) {
  const color='b2b89d';
  const stalk=[[64,130],[67,101],[79,79],[79,36],[59,21],[37,29],[28,48],[40,63],
    [60,54],[55,41],[44,44,0.24]];
  const centre=t.cut(stalk,14,color,28);
  if(potted)return centre;
  return centre+t.cut([[33,132],[31,104],[20,93],[23,81],[34,78],[39,90,0.2]],8,color,24)+
    t.cut([[97,132],[102,110],[95,94,0.2]],7,color,24)+
    leaf(t,66,110,0.66,-45,color)+leaf(t,69,97,0.63,39,color);
}
function mushroom(t,part) {
  const cap=(x,y,r)=>t.move(x,y,t.group('scale('+r+')',
    t.facets([[-32,-7],[-24,-21],[-9,-27],[12,-27],[28,-15],[32,-3],[16,3],[-8,5],[-29,2]],
      [[-26,-9],[-22,-18],[-8,-23],[9,-24],[23,-15],[27,-7],[19,-5],[-9,-3],[-24,-5]],'e5d080',37,'ffefac')+
    t.polygon([[-18,-12],[-10,-21],[2,-21],[-6,-14]],'ffffe5')));
  const stem=t.cut([[64,130],[65,110],[60,84]],12,'8d7135',23);
  if(part==='potted')return t.clip(32,64,64,64,stem+cap(60,89,0.95));
  if(part==='head')return cap(51,93,1.05)+cap(100,102,0.55);
  return t.cut([[53,132],[54,112],[49,91]],14,'79582c',23)+
    t.cut([[98,132],[101,119],[97,100]],9,'a6874e',18);
}
function spore(t,skin) {
  const color=skin?'e5cf84':'ab865d';
  let body=t.use('rock')({color,depth:12});
  for(const [x,y,r] of [[4,27,22],[71,14,28],[96,103,24],[42,88,12],[40,45,10],[88,67,14],[124,87,10]]) {
    const radius=skin?r:r*0.33;
    body+=t.wrap(x,y,t.polygon(t.regular(0,0,radius,7,1.1),'fff3b6')+
      t.polygon(t.regular(-1,-2,radius*0.72,6),'fff9d9'),radius+3);
  }
  return body;
}
function strap(t) {
  const line=[[37,0],[37,15],[29,33],[44,54],[53,79],[42,97],[37,115],[37,128]];
  const fork=[[43,54],[68,48],[92,65],[106,88,0.28]];
  const root=t.cut(line,13,'896833',28,{edge:true})+t.cut(fork,8,'917135',22);
  return root+t.turn(180,root);
}
function torch(t) {
  const color='62822d';
  let stem=t.cut([[45,0],[56,27],[54,52],[72,59],[87,67],[101,65]],8,color);
  stem+=t.cut([[74,60],[63,73],[45,83],[28,83,0.65]],8,color);
  stem+=t.cut([[49,81],[61,91],[80,99,0.75]],7,color);
  return stem+leaf(t,50,24,0.62,32,'9cb348')+leaf(t,61,56,0.52,-72,'84a53b');
}
function pendant(t,x,y,r,color) {
  return t.polygon(t.regular(x,y,r*1.34,7),'e4c438',0.24)+t.jewel(x,y,r,color,7);
}
function clusters(t,stage) {
  const glow=stage==='light';
  const color=stage==='green'?'262e5c':glow?'ffeba6':'b59b4c';
  const spine=t.cut([[48,0],[50,24],[41,47],[68,70],[66,92],[48,110],[48,128]],9,'49432f',22,{edge:true});
  let body=glow?'':spine;
  for(const [x,y,u,v] of [[23,14,50,22],[101,14,50,24],[81,35,46,44],[22,61,49,56],
    [95,71,68,68],[30,99,65,94],[91,113,64,94],[60,58,42,45],[55,20,49,22]]) {
    if(!glow)body+=t.cut([[u,v],[x+3,y-5],[x,y,0.52]],5,'49432f',22);
    if(stage!=='bare')body+=glow?pendant(t,x,y,11,color):t.disk(x,y,13,color,7,27,4);
  }
  return body;
}
module.exports=add=>{
  add('huge_lily_pad',t=>({body:lily(t),w:256}),'cutout');
  // The north-facing state lists pieces NE, NW, SW, SE. U is reversed on both faces.
  for(const [index,q] of [0,1,3,2].entries()) {
    add('huge_lily_pad_'+index,t=>t.move(-128*(q%2),-128*Math.floor(q/2),lily(t)),'cutout');
  }
  add('huge_water_lily',lotus,'cutout');
  add('fiddlehead',t=>fern(t,false),'cutout');
  add('potted_fiddlehead',t=>fern(t,true),'cutout');
  add('potted_mushgloom',t=>mushroom(t,'potted'),'cutout');
  add('mushgloom',t=>mushroom(t,'stem'),'cutout');
  add('mushgloom_head',t=>mushroom(t,'head'),'cutout');
  add('huge_gloom_cap',t=>spore(t,true));
  add('huge_gloom_inside',t=>spore(t,false));
  add('huge_mushgloom_stem',t=>t.use('timber')({bark:true,color:'856736',boards:7,bend:0.41,angle:90}));
  add('huge_stalk',t=>t.use('timber')({bark:true,color:'46591b',boards:6,bend:0.65,angle:90,depth:13}));
  add('huge_stalk_top',t=>t.use('timber')({endgrain:true,color:'4b601c',turns:3.1,depth:12}));
  add('mayapple',t=>[0,72,144,216,288].map(a=>leaf(t,68,68,0.91,a,'499347','oak')).join(''),'cutout');
  add('mayapple_side',t=>t.bevel(64,80,8,48,0,2,'5e8643',18),'cutout');
  add('root_strand',strap,'cutout');
  add('torchberry_plant',torch,'cutout');
  add('torchberry_plant_glow',t=>[[54,48],[100,65],[28,83],[79,99],[64,73]]
    .map(([x,y])=>pendant(t,x,y,11,'ffe593')).join(''),'cutout');
  add('trollber',t=>clusters(t,'ripe'),'cutout');
  add('trollber_glow',t=>clusters(t,'light'),'cutout');
  add('trollvidr',t=>clusters(t,'bare'),'cutout');
  add('unripe_trollber',t=>clusters(t,'green'),'cutout');
};

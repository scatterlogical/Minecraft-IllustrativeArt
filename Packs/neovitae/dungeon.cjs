'use strict';
const stones=[
  ['','5e7b7d','65e9dc','b4f5e9'],
  ['_c','667f59','a0f561','b4da85'],
  ['_d','675541','ffb450','e0b888'],
  ['_st','535278','b17bff','b69bcf'],
  ['_v','926366','ff6671','dc879b']
];
function bond(t,color,style) {
  const small=style==='smallbrick',reversed=style==='brick3';
  const base=t.use('masonry')({rows:small?4:2,columns:small?2:1,color,mortar:t.shade(color,-48),
    stagger:style==='brick2'?0:.5,edge:small?4:6,corner:small?3:7,cracks:style==='regular_cracked_brick1'?1:0,
    bounded:true,chipping:.82});
  if(reversed)return t.move(0,-64,base)+t.move(0,64,base);
  if(style!=='cracked_brick1')return base;
  const split='M13 2L30 23 45 28 55 47 87 56 95 64M106 1L91 19 95 31 77 54M29 24L20 37 8 40'+
    'M95 64L87 79 89 98 76 111 90 126M89 99L109 84 116 86 126 74M3 72L25 81 35 105 56 111 61 126';
  return base+t.ink(split,'314347',8)+t.ink(split,'4fcdcd',4)+t.ink(split,'c3fff6',1.5);
}
function pillar(t,color,glow,style) {
  const {use,bevel,shade,ink,rectangle,jewel}=t;
  if(style==='heart')return use('cut')({color,finish:'coffer',depth:19,width:6});
  let body=use('cut')({color,finish:'pillar',depth:21,bands:4});
  if(style==='special') {
    const scroll='M64 -1V12L58 18 59 35 72 29 72 46 56 56 57 77 73 67 69 85 56 96 59 109 64 113V129';
    return body+rectangle(50,0,28,128,shade(color,-26))+ink(scroll,shade(color,-47),10)+ink(scroll,glow,5)+
      jewel(64,62,5,glow);
  }
  if(!style)return body;
  const top=style==='top';
  const ridge=(y,w,height,c)=>bevel(64-w/2,top?y:128-y-height,w,height,5,4,shade(color,c),24);
  return body+ridge(27,82,34,-6)+ridge(16,106,26,4)+ridge(0,128,27,0);
}
function tile(t,color,glow,special) {
  let body=t.use('masonry')({color,columns:2,rows:2,stagger:0,joint:1,edge:6,corner:3,
    bend:.38,mortar:t.shade(color,-29),bounded:true});
  if(!special)return body;
  for(let n=0;n<4;n++)body+=t.turn(90*n,t.jewel(17,17,4,glow)+
    t.disk(40,40,11,t.shade(color,-15),6,-24)+t.jewel(40,40,7,glow));
  return body+t.disk(64,64,17,t.shade(color,-20),8,-32)+t.jewel(64,64,12,glow,6);
}
function eye(t,color,glow,enabled=true) {
  const {disk,jewel,polygon,shade}=t;
  const base=t.use('cut')({color,width:6})+disk(64,64,44,shade(color,-9),10,-26);
  const outline=[[12,65],[42,47],[78,42],[115,62],[84,76],[62,80],[34,79]];
  return base+polygon(outline,shade(color,-39))+disk(64,64,26,shade(color,-16),8,28)+
    jewel(64,64,20,glow,7)+(enabled?t.star(58,55,9,'fffdec')+
      polygon([[62,50],[68,48],[70,64],[63,76],[60,72]],'fffdec',.91):'');
}
function hourglass(t,i) {
  const {use,ink,disk,move,jewel}=t;
  const track='M30 25H98L93 37 37 91 30 103H98L92 89 35 35Z';
  let body=use('cut')({color:stones[0][1],width:7})+move(0,3,ink(track,'829596',17))+
    ink(track,'172325',17)+ink(track,'30464b',9);
  if(i<0)return body;
  const points=[[31,25],[49,25],[65,25],[85,25],[96,30],[81,48],[65,64],[49,79],
    [33,98],[49,103],[66,103],[84,103],[97,100],[84,81],[65,64],[49,47]];
  for(let n=3;n>=0;n--) {
    const [x,y]=points[(Math.round(i*16/13)+16-n)%16];
    body+=disk(x,y,9-n,'54bfc3',8,15)+jewel(x,y,7-n,n?'76e7d8':'eafff4');
  }
  return body;
}
const prism=['c5d2d3','dda479','d07fcc','73c1e0','dfc974','aacf65','e86685','68bfda',
  '898282','68d8d1','bc7fdb','7585db','d6a771','aac677','cf8176','8186ce'];
const host=t=>t.use('rock')({color:stones[0][1],depth:16,openPlanes:true});
function demonite(t,color) {
  return t.use('ore')({host:'',color,glint:'fbffff',scale:1.02,count:9,aspect:.69,tilt:37,bend:.88,seed:62});
}
module.exports=add=>{
  const dungeon=(key,draw)=>add('dungeon/dungeon_'+key,draw);
  for(const [suffix,color,glow,metal] of stones) {
    for(const style of ['brick1','brick2','brick3','smallbrick'])dungeon(style+suffix,t=>bond(t,color,style));
    for(const style of ['','top','bottom','heart','special']) {
      dungeon('pillar'+style+suffix,t=>pillar(t,color,glow,style));
    }
    for(const special of [false,true])dungeon((special?'tilespecial':'tile')+suffix,t=>tile(t,color,glow,special));
    dungeon('polished'+suffix,t=>t.use('cut')({color,width:6,depth:16}));
    dungeon('stone'+suffix,t=>t.use('rock')({color,depth:16,openPlanes:true}));
    dungeon('metal'+suffix,t=>t.use('crystal')({habit:'jewel',color:metal,glint:'ffffec'}));
    dungeon('eye'+suffix,t=>eye(t,color,glow));
  }
  for(const style of ['cracked_brick1','regular_cracked_brick1'])dungeon(style,t=>bond(t,stones[0][1],style));
  dungeon('emitter',t=>host(t)+t.disk(64,64,52,'253435',12,-21)+t.disk(64,64,46,'70e9d9',12,41)+
    t.disk(64,64,32,'566e75',12,-26));
  dungeon('eye_inert',t=>eye(t,'474548','888282',false));
  dungeon('eye_inert_c',t=>eye(t,'414245','848384',false));
  dungeon('spike_trap',t=>t.use('cut')({color:stones[0][1],width:7})+
    [[32,32],[96,32],[32,96],[96,96],[64,64]].map(([x,y])=>
      t.disk(x,y,18,'37484c',9,-32)+t.disk(x,y,13,'0c1720',7,-12)).join(''));
  add('dungeon/spikes',t=>[[20,22],[62,52],[105,13]].map(([x,y])=>
    t.polygon([[x-10,115],[x,y],[x+12,115],[x+3,123]],'777887')+
    t.polygon([[x-10,115],[x,y],[x+3,101],[x,120]],'cfcfd9')+
    t.polygon([[x-7,105],[x,y],[x+1,81]],'f7fbff')).join(''),'cutout');
  dungeon('alternator_static',t=>hourglass(t,-1));
  const frames=Array.from({length:13},(_,index)=>({index,time:1}));
  dungeon('alternator',t=>t.sequence(13,{frames,frametime:1},i=>hourglass(t,i)));
  dungeon('ore',t=>host(t)+demonite(t,'66c6b2'));
  for(const emissive of [false,true]) {
    add('dungeon/prismatic_demonite'+(emissive?'_e':''),t=>t.sequence(16,{frametime:4},
      i=>(emissive?'':host(t))+demonite(t,prism[i])),emissive?'cutout':'opaque');
  }
};

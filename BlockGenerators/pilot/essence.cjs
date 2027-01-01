// Common foundry case and mineral stock. The lid also wraps around all four horizontal faces.
'use strict';
const {polygon,rectangle,bevel,move,turn,shade,group}=require('../core.cjs');
const {compose,trim}=require('../surface.cjs');
const {bolt,disk,strap,corners}=require('../hardware.cjs');
const {fruit}=require('../composition/grove.cjs');
const {blade}=require('./sprig.cjs');
const {pose}=require('./produce.cjs');
const panel=require('../panel.cjs');

function casework(face='front',on=false) {
  const front=face==='front';
  let body=bevel(0,0,128,128,0,5,'83807e')+trim({color:'83807e',depth:28,width:6});
  if(front) {
    for(const x of [7,101])body+=bevel(x,9,20,35,4,3,'736f70',-20)+bolt(x+10,25,6,'9e968a');
    body+=strap(24,8,80,37,'96918a',28);
    body+=disk(64,27,18,'554f4d',8,-37,5)+fruit(64,26,on?'43ce87':'713e43',11);
    body+=bevel(11,47,106,74,9,5,'5a5452',-29);
  } else if(face==='side') {
    body+=bevel(23,23,82,82,12,6,'645d59',-30)+bevel(30,30,68,68,9,5,'85807e',25);
    body+=polygon([[34,73],[73,34],[88,34],[34,88]],'ffffff',0.085)+corners('a39c92',6,14);
  } else if(face==='frame') {
    body+=bevel(8,8,112,112,5,4,'7a7777',-18)+corners('a39c92',8,19);
    body+=strap(12,58,104,13,'958e82',29);
  } else throw Error('Unknown foundry face '+face);
  return body;
}

function window(on,interior) {
  const mask='M17 61L25 53H103L111 61V108L104 115H24L17 108Z';
  return casework('front',on)+compose({mask,body:rectangle(16,51,96,65,'18171e')+interior});
}
function grate(base,rows,offset=0) {
  let body='';
  for(let i=0;i<rows;i++)body+=strap(14,offset+i*22,100,8,base,26,0.21+0.24*i);
  return body;
}
function furnace(on) {
  let body=bevel(20,59,88,62,14,7,on?'6d3422':'27232a',-27);
  for(const x of [21,41,61,81])body+=bevel(x,104,26,14,4,3,on?'ca4e16':'383136');
  if(on)for(const [x,lean,size] of [[26,-9,0.76],[92,12,0.87],[42,14,1.03],[73,6,0.91],[55,-11,0.72]]) {
    body+=pose(x,117,lean,size,polygon([[-16,4],[-12,-19],[-2,-30],[-7,-56],[9,-37],[10,-20],[17,-26],
      [21,-5],[15,3]],'fb8716')+polygon([[-12,2],[-7,-12],[3,-19],[3,-34],[15,-14],[11,0]],'ffcf22')+
      polygon([[-6,1],[5,-18],[9,2]],'fff4a5'));
  }
  return window(on,body);
}
function harvester(on,step) {
  let body=rectangle(15,53,98,64,'17171d');
  for(const base of [54,88]) {
    const top=base<80;
    const phase=top?step:1-step;
    body+=strap(13,base,102,22,on?'4b4b50':'38363b',31);
    for(let i=-1;i<7;i++) {
      const point=polygon([[0,0],[13,0],[4,12]],'94908a')+polygon([[13,0],[7,1],[4,12]],'585860');
      body+=move(phase*9+18*i+18,base+(top?20:2),group('scale(1 '+(top?1:-1)+')',point));
    }
  }
  return window(on,body);
}
function crusher(on) {
  let body=rectangle(15,53,98,64,on?'492d21':'19171c');
  for(const x of [33,95])body+=bevel(x-8,55,16,59,5,4,on?'625247':'383239',27);
  body+=bevel(38,59,52,50,9,6,on?'815536':'483539',43);
  const husk=on?'dfad46':'ac7850';
  body+=blade(59,100,27,0.92,0.97,husk)+blade(65,98,-41,0.77,0.76,shade(husk,-23));
  return window(on,body);
}
function extractor(on) {
  const light=on?'35d9d9':'205154';
  let body=rectangle(15,53,98,64,light);
  for(const x of [25,56,87])body+=bevel(x,56,19,54,6,4,shade(light,20))+
    polygon([[x+3,67],[x+10,60],[x+8,83],[x+3,96]],shade(light,73),0.72);
  body+=grate('716b6a',2,69);
  return window(on,body);
}

function stock(color) {
  let body=rectangle(0,0,128,128,shade(color,-46));
  for(let i=0;i<4;i++) {
    const y=32*i;
    body+=bevel(0,y,128,32,4,5,color,30)+polygon([[7,y+11],[67,y+5],[92,y+7],[34,y+12]],shade(color,31))+
      polygon([[11,y+26],[73,y+5],[101,y+5],[43,y+26]],'fffce8',0.084);
  }
  return body;
}

function accelerator(color) {
  let body=panel({color:shade(color,-32),rim:17,corner:16,studs:1,shine:0.04});
  body+=disk(64,64,46,color,8,27,6,Math.PI/8);
  const leaf=polygon([[64,66],[67,53],[78,42],[91,40],[89,54],[77,67]],shade(color,-55))+
    polygon([[65,65],[70,54],[77,46],[87,44],[80,53]],shade(color,44))+
    polygon([[65,65],[85,48],[80,60]],shade(color,17));
  for(const angle of [0,90,180,270])body+=turn(angle,leaf);
  return body+fruit(64,64,shade(color,48),8);
}

module.exports={casework,window,grate,furnace,harvester,crusher,extractor,stock,accelerator};

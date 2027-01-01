'use strict';
const {rectangle,polygon,move,group,shade,bevel,turn}=require('../core.cjs');
const {strap,bolt,tube,outline,disk}=require('../hardware.cjs');
const {path,compose}=require('../surface.cjs');
const {spar}=require('./upholster.cjs');
const timber=require('../timber.cjs');

const species={
  acacia:'b85f42',bamboo:'d7ad50',birch:'d9b780',cherry:'db948d',crimson:'893858',dark_oak:'513324',
  jungle:'9d5b38',mangrove:'853a35',oak:'966838',spruce:'67452a',warped:'287871'
};
const iron='777675';
const reflection=(x,y,k=1)=>move(x,y,group('scale('+k+')',
  polygon([[0,22],[4,11],[16,0],[22,0],[20,6],[7,21]],'b1dbef')+
  polygon([[10,24],[20,11],[24,10],[22,17],[15,23]],'e4eff2')));
const sparAt=(x,y,w,h,c)=>move(x,y,spar(w,h,c,h>w));
const mirror=body=>group('translate(128 0) scale(-1 1)',body);
const cut=(d,body)=>compose({body,mask:d,reverse:true});
const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
const insert=(x,y,w,h,c)=>bevel(x,y,w,h,2,4,shade(c,-21),-29)+
  bevel(x+5,y+5,w-10,h-10,2,3,c,20);
function divided(x,y,w,h,c,n,m) {
  let body='';
  for(let i=0;i<n;i++)for(let j=0;j<m;j++) {
    body+=insert(x+w*i/n,y+h*j/m,w/n,h/m,c);
  }
  return body;
}
function brace(color,wood=true) {
  const bar=wood?sparAt(58,-5,12,138,color):bevel(58,-4,12,136,2,2,color,29);
  return compose({mask:box(15,15,98,98),body:turn(45,bar)+turn(-45,bar)+bolt(64,64,6,'645047')});
}
function arch(x,y,w,h,r) {
  return outline([[x,y+r],[x+r,y],[x+w-r,y],[x+w,y+r],[x+w,y+h-r],[x+w-r,y+h],[x+r,y+h],[x,y+h-r]]);
}
function hinge(y,color,long=false) {
  const blade=long?polygon([[11,-8],[24,-8],[33,-4],[70,-4],[84,0],[72,6],[34,6],[23,9],[8,9]],
    shade(color,-29))+strap(9,-6,20,13,color,28)+strap(23,-3,48,7,color,23)+bolt(62,0,4,color):'';
  return move(0,y,rectangle(0,-8,20,23,'1f1514',0.4)+blade+bevel(0,-10,18,22,3,2,color,27)+
    tube(0,-12,6,26,color,31)+bolt(12,1,4,color));
}
function latch(x,y,c) {
  return move(x,y,disk(0,2,9,'30211e',5,16)+bolt(0,-1,7,c));
}
function frame(c,h=128,t=17,metal=false) {
  let body='';
  for(const x of [0,128-t])body+=metal?bevel(x,0,t,h,1,3,c,25):sparAt(x,0,t,h,c);
  for(const y of [0,h-t])body+=strap(0,y,128,t,c,28);
  return body;
}
function shoji(c,x,y,w,h,cols,rows,opacity=1) {
  let body=rectangle(x,y,w,h,'fff6dc',opacity)+
    polygon([[x,y],[x+w,y],[x+w,y+h*0.23],[x+12,y+h*0.55],[x,y+h*0.6]],'fffdf6',0.43);
  for(let i=1;i<cols;i++)body+=sparAt(x+i*w/cols-3,y,6,h,c);
  for(let i=1;i<rows;i++)body+=sparAt(x,y+i*h/rows-3,w,6,c);
  return body;
}
function slats(x,y,w,h,n,c,vertical=false,metal=false) {
  let body='';
  const pitch=(vertical?w:h)/n;
  for(let i=0;i<n;i++) {
    const v=(i+0.5)*pitch;
    if(!vertical)body+=strap(x,y+v-5,w,10,c,26);
    else body+=metal?tube(x+v-4,y,8,h,c,32):sparAt(x+v-4,y,8,h,c);
  }
  return body;
}
function boards(c,vertical=true,h=128,n=5) {
  return group('scale(1 '+h/128+')',timber({color:c,boards:n,depth:19,angle:vertical?90:0,grain:1,groove:3}));
}
function bamboo(c,h) {
  let body='';
  for(const x of [1,109]) {
    body+=tube(x,0,18,h,c,40);
    for(let y=29;y<h;y+=57)body+=strap(x-1,y,20,6,shade(c,-15),30);
  }
  for(const y of [0,h-16])body+=strap(0,y,128,16,c,32);
  for(const x of [0,105])for(const y of [0,h-23]) {
    const knot=turn(45,bevel(60,50,8,28,1,1,'635246'));
    body+=move(x-52,y-52,(x===0)===Boolean(y)?knot:mirror(knot));
  }
  return body;
}
function tracery(c) {
  const d='M19 12L44 16L58 39L45 68L52 111L37 121L32 75L40 43Z '+
    'M76 118L70 85L88 55L81 34L89 9L99 13L92 36L101 58L82 89L90 115Z';
  return path(d,shade(c,-26))+move(-2,-3,path(d,shade(c,18)));
}
function warning() {
  return polygon([[64,22],[111,102],[17,102]],'2e2929')+
    polygon([[64,30],[104,98],[24,98]],'ecba2f')+
    polygon([[58,53],[70,53],[67,78],[61,78]],'38313a')+bolt(64,87,5,'332d39');
}
module.exports={species,iron,reflection,sparAt,mirror,cut,box,insert,divided,brace,arch,hinge,latch,frame,
  shoji,slats,boards,bamboo,tracery,warning};

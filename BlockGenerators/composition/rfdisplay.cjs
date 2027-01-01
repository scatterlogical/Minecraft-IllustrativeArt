'use strict';
const {bevel,polygon,rectangle,turn,group,move,shade}=require('../core.cjs');
const {disk}=require('../hardware.cjs');
const {compose,regular}=require('../surface.cjs');
const {housing,screen,socket,teeth,ink,led}=require('./rftools.cjs');

// Arrangement in reading order. The McJty quad takes its first U,V from the opposite corner.
const codes=['abcdef','bc','abged','abgcd','fgbc','afgcd','afedcg','abc','abcdefg','abfgcd',
  'abcefg','fgcde','afed','bcdeg','afged','afge'];
function digit(symbol,color='78e637',scale=1) {
  const wires=codes[parseInt(symbol,16)];
  const segment=polygon([[-12,0],[-8,-4],[8,-4],[12,0],[8,4],[-8,4]],color)+
    polygon([[-11,0],[-8,-3],[8,-3],[5,0]],shade(color,34));
  const positions=[[0,-25,0],[13,-13,90],[13,13,90],[0,25,0],[-13,13,90],[-13,-13,90],[0,0,0]];
  return move(64,64,group('rotate(180) scale('+scale+')',positions.map(([x,y,a],i)=>
    wires.includes('abcdefg'[i])?move(x,y,group('rotate('+a+')',segment)):'').join('')));
}
function jack(deg,color) {
  return turn(deg,polygon([[49,6],[79,6],[68,20],[60,20]],ink)+
    polygon([[52,7],[76,7],[64,19]],color)+polygon([[52,7],[76,7],[64,11]],shade(color,48)));
}
function ports(input='29bbc2',side) {
  return jack(0,input)+jack(180,'ff7824')+(side?jack(90,side)+jack(270,side):'');
}
function glass(h=104) {
  const shape='M24 24H104V'+h+'H24Z';
  const panel=compose({body:housing('open')+socket(18,18,92,h-12)+(h===80?teeth():''),
    mask:shape,reverse:true});
  return panel+rectangle(24,24,80,h-24,'09b764',55/255)+
    polygon([[26,48],[47,26],[54,26],[32,47]],'cdf6ed',0.54)+
    polygon([[38,45],[55,30],[53,37],[40,50]],'cdf6ed',0.42);
}

function path(d,color='e7fff1',width=5) {
  return '<path fill="none" stroke="#'+color+'" stroke-width="'+width+'" stroke-linejoin="bevel" d="'+d+'"/>';
}
function glyph(d) {
  return path(d,'123936',9)+path(d);
}
function array(n,f) {
  return Array.from({length:n},(_,i)=>f(i)).join('');
}

function orb(color,t) {
  const amount=Math.sin(Math.PI*t);
  let body=housing('open')+disk(64,64,58,'515059',12,-31,6)+disk(64,64,52,'080712',12,-26,6);
  if(!amount)return body;
  const r=16+amount*27;
  const pulse=disk(64,64,r+4,shade(color,-63),11,33,6)+
    disk(64,64,r*0.78,color,10,35,r*0.21)+led(64,63,r*0.39,shade(color,94))+
    polygon([[40,65],[53,43],[69,42],[58,49]],'f3ffff',0.62);
  return body+compose({body:pulse,opacity:Math.min(1,amount*1.24)});
}

function halo(color='fffefa',peak=0.96) {
  const body=array(6,i=>polygon(regular(64,64,61-8*i,10),color,0.05+i*0.086))+
    polygon([[64,0],[70,51],[82,42],[76,58],[128,64],[75,70],[85,85],[69,76],[64,128],
      [58,76],[42,84],[52,69],[0,64],[52,59],[43,43],[58,53]],color,0.61)+
    polygon(regular(64,64,12,8),color);
  return compose({body,opacity:peak});
}
function solid(key) {
  const color={blueglow:'34b0ff',redglow:'ff0000',yellowglow:'b5ab00'}[key];
  if(!color)throw Error(key);
  return rectangle(0,0,128,128,color);
}
module.exports={digit,jack,ports,glass,path,glyph,array,orb,halo,solid};

'use strict';
// Powder-coated skins and their metal castings are different parts of the same casing.
const {polygon,rectangle,turn,move,shade,bevel,group}=require('../core.cjs');

const {bolt,strap,disk}=require('../hardware.cjs');
const {prism}=require('../pilot/flux.cjs');

const porcelain='dbe3ed',slate='545660',rubber='25242b',iron='9597a0',white='f9fcff';
const colors={water:'5fb7ed',power:'e9b842',life:'89b66e',magic:'8852b6',fire:'d2652a',red:'bc3340'};
const scale=(x,y,w,h,body)=>move(x,y,group('scale('+w/128+' '+h/128+')',body));
const slots=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const back=(c=slate)=>rectangle(0,0,128,128,shade(c,-39))+bevel(1,1,126,126,4,4,c,28);
function lip(x,y,w,h,c=iron,d=4) {
  return bevel(x,y,w,h,d+1,d,c,-38)+bevel(x+d,y+d,w-2*d,h-2*d,2,2,rubber,-19);
}
function foot(color,mid='737783') {
  let base=strap(21,96,86,26,slate,23)+strap(32,104,64,12,mid,25);
  for(const x of [4,100]) {
    base+=bevel(x,90,24,34,3,4,'494852',24)+strap(x+2,96,20,9,color,32)+strap(x+2,110,20,7,color,25);
  }
  return base;
}
function skin(accent='747780',color=porcelain) {
  let enamel=back()+bevel(3,3,122,103,6,5,shade(color,-35),35)+
    bevel(8,7,112,91,5,4,color,20)+polygon([[12,32],[92,11],[116,11],[116,17],[12,46]],white,0.21);
  for(const x of [16,112])enamel+=bolt(x,16,4,'b4bac5');
  return enamel+foot(accent);
}
function cap(c=porcelain) {
  let art=back()+bevel(3,3,122,122,6,6,c,26);
  for(let i=0;i<4;i++)art+=turn(i*90,bolt(15,15,5,shade(c,-27)));
  return art;
}
function ring(r,c,n=8) {
  return disk(64,64,r,c,n,31,5)+disk(64,64,r-6,shade(c,-26),n,-24,4);
}
function window(x,y,w,h,c='192031') {
  return lip(x,y,w,h)+rectangle(x+8,y+8,w-16,h-16,c)+
    polygon([[x+8,y+h*0.54],[x+w*0.52,y+8],[x+w*0.71,y+8],[x+8,y+h*0.86]],'cadfee',0.19);
}
function grilles(n,c=iron,vertical=false) {
  const slotsArt=slots(n,i=>strap(22,20+i*88/n,84,68/n,c,28));
  return cap(c)+lip(13,13,102,102,slate)+turn(vertical?90:0,slotsArt);
}
const icons={
  power:'M63 9H98L69 52H103L42 119L57 73H26Z',
  water:'M63 15L87 55L98 79L86 103L62 111L38 102L30 79L39 58Z M64 40L45 77L52 92L67 96L81 87L82 72Z',
  heart:'M19 45L27 28L47 23L64 36L81 22L102 30L110 50L103 67L64 104L27 68Z '+
    'M35 47L45 38L64 52L84 37L95 49L89 62L64 86L39 63Z',
  bubble:'M16 24H110V80L95 90H64L36 108L40 90H16Z M28 36V78H52L51 86L62 78H97V36Z',
  question:'M32 34L53 21H80L99 34L96 57L71 74L68 83H53L54 65L79 47L78 38L63 34L45 45Z M54 90H70V106H54Z',
  flask:'M45 17H83V30H78V50L105 91L96 105H32L22 91L51 50V30H45Z M62 30V55L42 84H86L66 55V30Z',
  arrow:'M17 59L63 16L111 58H80V108H49V59Z',
  mine:'M18 33L29 21L64 57L98 21L111 34L77 69L103 96L91 107L64 81L37 108L24 96L51 69Z',
  seed:'M57 107L60 76L29 65L19 37L49 43L63 64L74 30L108 16L99 53L70 73L71 107Z',
  shovel:'M80 17H107V42L93 45L67 72L76 89L29 110L18 96L43 52L57 60L83 35Z',
  funnel:'M14 30H114L77 68V98L55 110V69Z',
  pig:'M21 45L32 29H96L107 45V83L94 98H34L21 83Z M38 48H52V79H38Z M76 48H90V79H76Z',
  spore:'M17 60L35 33L62 23L91 33L110 60L110 71H76V103H52V71H17Z',
  pin:'M30 48L41 28L62 19L87 26L97 50L90 73L63 111L36 76Z M49 45L54 62H73L79 42L62 35Z',
  cauldron:'M17 63H111L91 100H37Z M33 42L43 25L54 43Z M55 46L66 14L77 47Z M78 43L89 22L98 42Z',
  rod:'M27 73V50L65 36L101 50V72L64 86Z M45 57V66L64 72L85 65V56L65 50Z'
};
function stamp(name,ink='959fac') {
  const shape=icons[name];
  if(!shape)throw Error('Unknown stamp '+name);
  const layer=c=>'<path fill-rule="evenodd" fill="#'+c+'" d="'+shape+'"/>';
  return move(1,3,layer(shade(ink,47)))+layer(shade(ink,-31))+move(1,2,layer(ink));
}
function marked(name,angle=0,c='959fac') {
  return skin()+scale(24,13,80,80,turn(angle,stamp(name,c)));
}
function lamp(x,y,c) {
  return disk(x,y,7,rubber,6,-23,2)+prism(x,y,5,c,6);
}
function terminal(c,active=true) {
  return skin(c)+window(22,18,84,32,active?'9ee5ed':rubber)+lip(39,55,50,38)+
    bevel(48,62,32,23,2,3,c,29)+lamp(64,73,shade(c,42));
}
module.exports={scale,slots,back,lip,skin,cap,ring,window,grilles,stamp,marked,lamp,terminal,porcelain,
  slate,rubber,iron,colors};

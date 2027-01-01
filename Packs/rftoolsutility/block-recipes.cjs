'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const inputs=require('./model-inputs.json');
const ui=ctx=>ctx.use('composition/rfdisplay');
const casing=ctx=>ctx.use('composition/rftools');

function symbol(ctx,name) {
  const {move,group,polygon,bevel,rectangle}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  const {screen,led,housing,socket}=casing(ctx);
  const {digit,ports,jack,glyph,array}=ui(ctx);
  if(name.startsWith('output_'))return digit(name.at(-1));
  if(name==='output')return housing('open')+socket(15,15,98,98,'0b1517')+digit('8','17332e')+jack(0,'27b6c3');
  const body=screen({});
  const io=ports(),read=ports('a453c8'),cyan='2cbfc6';
  const coil=glyph('M31 36L40 42V50L31 56 M24 30L19 43L24 58 M46 30L51 44L46 58');
  const gem=move(68,70,group('rotate(26)',disk(0,0,26,'8c1616',5,39,9)+led(-4,-6,9,'cd251a')));
  const trace=polygon([[61,20],[68,20],[64,42],[76,55],[66,66],[72,74],[59,94],[65,108],
    [57,108],[51,94],[62,73],[57,64],[67,55],[56,43]],'bf1626');
  switch(name) {
    case 'analogtop':return body+trace+ports(cyan,'e18cea');
    case 'wiretop':return body+trace+io;
    case 'countertop':return body+io+glyph('M30 49L37 40V69 M48 42H63V55L48 61V69H64 M73 42H89V69H73 M74 55H89')+
      array(6,i=>rectangle(35+10*i,82,6,5,'e9ffdd'));
    case 'invchecker':return body+read+glyph('M42 47H86V84H42Z M42 59H86 M64 57V66');
    case 'logictop':return body+ports(cyan,cyan)+gem+move(20,11,group('scale(0.58)',coil));
    case 'redstonereceiver':return body+gem+jack(180,'ff7628')+glyph('M29 28L47 46 M33 46H47V32');
    case 'redstonetransmitter':return body+gem+jack(0,cyan)+move(9,5,group('scale(0.82)',coil));
    case 'sensor':return body+read+glyph('M58 70V35H70V70L80 77V88L70 94H58L48 88V77Z')+led(64,81,8,'ec7a58');
    case 'sequencertop':return body+io+array(16,i=>bevel(32+16*(i%4),32+16*Math.floor(i/4),
      14,14,2,2,[1,5,6,8,11,13].includes(i)?'377569':'caf7c9',21));
    case 'timertop':return body+io+disk(64,64,31,'e5fff4')+disk(64,64,25,'246451',10,-23)+
      glyph('M64 44V64L77 71')+led(64,64,4,'edb553');
    default:throw Error(name);
  }
}

function tank(ctx,level) {
  const {housing,teeth,socket}=casing(ctx);
  const {bevel,rectangle}=ctx.use('core');
  // TankBakedModel composites the actual fluid at u=0.25..0.56, v=0.19..0.495.
  return housing('open')+teeth()+socket(26,18,52,52,'33333b')+socket(88,16,22,75,'181624')+
    ui(ctx).array(8,i=>bevel(94,78-8*i,10,7,1,1,i<level?'3375ec':'20202e',24))+
    rectangle(32,24,40,40,'292a33');
}
function conduit(ctx,key,t) {
  const {rectangle,polygon,shade,wrap}=ctx.use('core');
  const {compose}=ctx.use('surface');
  const c=key==='teleporter'?'4be69e':key.endsWith('warn')?'db6861':'d4c023';
  const alpha=[0,0.19,0.46,0.69,0.8,0.91,0.95,0.96,0.96,0.95,0.91,0.8,0.69,0.46,0.19,0];
  const beam=ui(ctx).array(16,i=>rectangle(0,i*8,128,8,shade(c,44-Math.abs(7.5-i)*9),alpha[i]));
  const glare=polygon([[-10,-21],[9,-18],[15,7],[-4,19]],'fffae2',0.23);
  return compose({body:beam+wrap(128*t,61,glare,23)+wrap((128*t+54)%128,77,glare,23),opacity:0.97});
}
function mechanism(ctx,name,t) {
  const {bevel,polygon,rectangle}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  const {screen,teeth,housing,socket,ink}=casing(ctx);
  const {jack,array,glyph,orb,glass}=ui(ctx);
  if(name.startsWith('teleporter'))return conduit(ctx,name,t);
  if(name.startsWith('crafter')) {
    const tier=+name.at(-1);
    return housing('open')+teeth()+socket(17,16,94,75)+array(9,i=>{
      const on=tier===3||i===4||tier===2&&i%2===0;
      return bevel(24+i%3*28,22+Math.floor(i/3)*22,24,19,3,3,on?'66c09b':'30303b',on?29:-20);
    });
  }
  if(name==='beamer'||name==='beameroff') {
    const bright=name==='beamer';
    return housing('open')+socket(20,20,88,88)+disk(64,64,38,bright?'e7ab23':'72632a',10,-28)+
      disk(64,64,29,bright?'ffe85e':'99904a',9,32)+disk(64,64,16,bright?'fffad1':'a79f56',8,17);
  }
  if(name==='environmentalcontroller')return glass(80);
  if(name==='receiver')return orb('e6bc36',t);
  if(name==='transmitter')return orb('349c9e',t);
  if(name==='spawner')return orb('da4f52',t);
  if(name==='simpledialer')return housing('open')+teeth()+socket(17,15,94,75)+
    bevel(24,21,36,36,6,5,'4a4953',31)+disk(42,39,12,ink,8,-11)+
    bevel(68,48,36,36,6,5,'4a4953',31)+disk(86,66,12,ink,8,-11);
  const dial=disk(64,51,22,'cdffeb')+disk(64,51,16,'225946',10,-24)+
    polygon([[52,52],[57,41],[66,40],[58,47]],'e6fff5');
  const body=screen({h:66})+teeth();
  switch(name) {
    case 'destinationanalyzer':return body+dial+glyph('M34 36L27 46V56L34 66 M94 36L101 46V56L94 66');
    case 'dialingdevice':return body+dial+array(4,i=>bevel(26,30+11*i,10,8,1,1,'dcfcef',15));
    case 'matterbooster':return body+dial+glyph('M27 27H39L30 37H37L26 50 M90 27H101L93 37H100L90 50');
    case 'screencontroller':return screen()+dial+jack(0,'28c1c9')+rectangle(30,42,7,45,'d7ffeb')+
      rectangle(31,87,65,6,'d7ffeb');
    default:throw Error(name);
  }
}
function icon(ctx,creative) {
  const {bevel}=ctx.use('core');
  return bevel(0,0,128,128,0,6,creative?'9d51b6':'141320',31)+
    ui(ctx).array(4,i=>bevel(21+16*i,24,9,18,1,1,'fffdec',18))+
    ui(ctx).array(7,i=>bevel(35+11*i,65,10,32,2,1,'fa'+(29+35*i).toString(16)+'15',19));
}
module.exports=collection(inputs,face=>{
  for(const key of inputs.keys) {
    const alpha=key.includes('output_')?'cutout':/floatingsphere|teleporter|environmental/.test(key)?
      'translucent':'opaque';
    face(key,alpha,(ctx,i,t)=>{
      if(key.startsWith('logic/'))return symbol(ctx,key.slice(13));
      if(key==='effects/floatingsphere')return ui(ctx).halo();
      if(key.startsWith('effects/'))return ui(ctx).solid(key.slice(8));
      if(key.endsWith('frame_icon'))return icon(ctx,key.startsWith('creative'));
      if(key.startsWith('tank'))return tank(ctx,+key.at(-1));
      return mechanism(ctx,key.slice(7),t);
    });
  }
});

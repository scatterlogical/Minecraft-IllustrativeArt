'use strict';
const assembly=require('./assembly.cjs');
const keys=require('../../Backlog/wave1.json').bigreactors.filter(k=>k.startsWith('block/')&&k!=='block/transparent');

function element(use,part,step) {
  const {turn,shade}=use('core');
  const {pane,plate,sheen,eye,radial,scale,power}=use('decor/instruments');
  const {bolt,corners}=use('hardware');
  if(part.endsWith('_ore')) {
    const end=part==='anglesite_ore',nether=part==='benitoite_ore';
    const deep=part.startsWith('deepslate');
    const rock=end?'d6d38d':nether?'763332':deep?'484550':'807b79';
    const color=shade(end?'b76816':nether?'10ad9d':'c8b522',step*(end||nether?8:12));
    return use('ore')({host:use('rock')({color:rock,count:nether?25:18}),color,glint:shade(color,60),
      count:8,aspect:end?.85:1,seed:end?71:nether?67:91});
  }
  if(part==='raw_yellorium_block')return use('granular')({segmented:true,color:'b5a925',stones:25,depth:42});
  if(part==='energizercell')return plate('81daef')+turn(45,pane(11,11,106,106,'ede5ee',8))+
    radial(4,bolt(64,17,6,'b485b3'))+eye('f2c434',64,64,34)+scale(.5,power('fff4ad'));
  const colors={blutonium:'2923bf',cyanite:'6fc5e8',graphite:'444349',inanite:'ec3796',insanite:'35e6ba',
    ludicrite:'9318b6',magentite:'ce2fdc',ridiculite:'dbc0dc',yellorium:'f2d636'};
  const color=colors[part.replace('_block','')];
  if(!color)throw Error('Unknown element '+part);
  return plate(color,6)+pane(12,12,104,104,shade(color,8),8,-21)+sheen('fffaf5',.14)+corners(shade(color,-18),4,9);
}

function animation(part) {
  if(part==='controller_off')return {frames:[{index:0,time:25},{index:1,time:25}]};
  if(part.startsWith('charging'))return {frametime:3,frames:[0,1,2,3,4,0,0]};
  if(part.endsWith('_ore')) {
    const count=part.includes('yellorite')?6:10;
    const rise=Array.from({length:count},(_,i)=>i);
    const frames=[...rise,count-1,count-1,...rise.slice(0,-1).reverse(),...Array(count===6?8:11).fill(0)];
    return {frametime:2,frames};
  }
}
function draw({use,sheet},key) {
  const names=key.slice(6).split('/');
  const part=names.pop(),family=names.join('/');
  const cell=t=>family?assembly(use,family,part,t):element(use,part,t);
  const timeline=animation(part);
  if(!timeline)return cell(0);
  const count=1+Math.max(...timeline.frames.map(f=>f.index??f));
  return {...sheet(Array.from({length:count},(_,i)=>[cell(i)])),mcmeta:{animation:timeline}};
}
function paired(key) {
  let other;
  if(key.endsWith('_connected'))other=key.replace(/_connected$/,'');
  if(key.endsWith('computerport_assembled_connected'))other=key.replace('_connected','_disconnected');
  if(key.endsWith('redstoneport_on'))other=key.slice(0,-3);
  if(key.endsWith('controller_on'))other=key.slice(0,-3);
  if(other)return {state:{other,regions:[[0,0,16,16]]}};
  return {};
}
module.exports=keys.map(key=>({
  key,composition:true,alpha:/\/(glass\.|fuelrod_)/.test(key)?'cutout':'opaque',...paired(key),draw
}));

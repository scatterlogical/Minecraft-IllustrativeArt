'use strict';
const {shade,rectangle}=require('../core.cjs');
const palette={
  aluminum:'b6c3c8',brass:'d79837',bronze:'b87730',cinnabar:'cc5141',constantan:'cbad62',copper:'cf7347',
  electrum:'ebdc75',enderium:'18696c',fluorite:'b3a5dc',invar:'b0b3a7',iridium:'aba3a2',lead:'7681ad',
  lumium:'fad571',nickel:'c5ba97',osmium:'91adb7',peridot:'adcd30',platinum:'9bdaef',ruby:'d44468',
  salt:'d8d7d1',sapphire:'518ce7',signalum:'e37c1d',silver:'c1bfd6',steel:'797984',sulfur:'cda52b',
  tin:'b7d7e4',uranium:'99bc60',zinc:'a6bbc4',gold:'ecaf37',coal:'28272c',diamond:'32e1d4',emerald:'30be58',
  redstone:'d2211b',lapis:'3352b7',iron:'cd9772',allthemodium:'ffcd40',vibranium:'24dcb1',unobtainium:'b585d2',
  yellorite:'efc111',black_quartz:'312936',draconium:'a356de',certus_quartz:'92cbfc',quartz:'f5e8d9'
};
function deposit({use,tile},name,seed,tint) {
  const hostType=/deepslate|_slate_|gloomslate/.test(name)?'deepslate':'stone';
  const rock=name.startsWith('end_')?'c8c295':name.startsWith('nether_')?'83332f':
    /^(other|sculk)_/.test(name)?'43344c':null;
  const host=tile(hostType,rock?{color:rock,depth:23}:{});
  const mineral=name.replace(/^(deepslate|end|nether|gloomslate|sculk_stone|other)_/,'')
    .replace(/(_deepslate|_slate)?_ore$/,'');
  const color=palette[mineral]||tint;
  return use('ore')({seed,host,color,count:7+seed%4,sides:5+seed%2,aspect:0.88+seed%7/25,
    glint:shade(color,83),patina:mineral==='copper'?'569a82':null,tilt:seed%50-25});
}
function storage({use},name,seed,color) {
  const material=name.replace(/^raw_/,'').replace(/_block$/,'');
  color=palette[material]||color;
  if(name.startsWith('raw_')) return use('rock')({color,seed,depth:38,openPlanes:false,
    count:18,variation:29,gap:0.076,roughness:0.27,rounded:0.08});
  if(/ruby|sapphire|fluorite|peridot|cinnabar/.test(material)) {
    return use('crystal')({color,habit:'jewel',glint:shade(color,82),seed});
  }
  if(/salt|sulfur/.test(material))return use('granular')({color,seed,depth:17,grit:8});
  return rectangle(0,0,128,128,shade(color,-44))+use('panel')({color,seed,studs:1+seed%3,
    style:seed%2?'diamond':'square',rim:12+seed%6,corner:5+seed%6,shine:0.12});
}
module.exports={deposit,storage,palette};

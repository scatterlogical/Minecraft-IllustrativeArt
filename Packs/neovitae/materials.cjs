'use strict';
function glass(t,pane) {
  if(pane)return t.rectangle(56,0,16,128,'ac1c24',.68)+
    t.rectangle(56,0,3,128,'ff7b76',.37)+t.rectangle(69,0,3,128,'680b26',.42);
  return t.rectangle(0,0,128,128,'970d1d',.37)+t.trim({color:'851120',depth:19,width:4,chipping:.18})
    .replaceAll('opacity="1"','opacity="0.42"')+
    t.path('M13 34L36 10 45 11 17 44ZM30 40L44 25 48 25 31 45ZM92 114L112 94 114 101 101 113Z','ff837c',.58);
}
function accumulator(t) {
  return t.rectangle(0,0,128,128,'c8deee',.39)+
    t.polygon([[64,0],[65,128],[6,128],[43,69]],'ffffff',.34)+
    t.polygon([[64,0],[110,128],[77,128]],'8d9daf',.32)+
    t.polygon([[54,36],[64,0],[70,86],[64,128],[57,128]],'e6fafa',.48)+
    t.star(61,38,7,'ffffff')+t.star(84,83,4,'fff7e2');
}
function path(t,color,brick,worn,wood) {
  if(wood) {
    const base=t.use('timber')({color,angle:brick?90:0,boards:brick?4:2,grain:2,groove:4,depth:15});
    let seams='';
    for(let i=0;i<(brick?4:2);i++) {
      const x=brick?24+i%2*58:64,y=i*(brick?32:64);
      seams+=t.rectangle(x,y,4,brick?32:64,'241813')+t.rectangle(x+4,y,2,brick?28:60,'684839');
    }
    return base+t.turn(brick?90:0,seams);
  }
  if(!brick)return t.use('rock')({color,depth:worn?10:13,openPlanes:true})+
    t.trim({color,depth:17,width:worn?2:4,chipping:worn?.82:.51});
  return t.use('masonry')({rows:4,columns:3,color,depth:worn?15:20,variation:10,
    mortar:t.shade(color,-29),chipping:worn?.94:.55,joint:worn?1:2,edge:worn?3:4,corner:3,bounded:true});
}
function fluids(add) {
  for(const [name,color,glow] of [
    ['essentia_vitae','870717','bb291a'],['animated_spiritus','06658b','1892aa'],
    ['liquified_experience','789605','abcd20']
  ]) {
    const frames=Array.from({length:38},(_,i)=>Math.min(i,38-i));
    for(const flow of [false,true]) {
      const timing=flow?{frametime:3}:{frametime:2,frames};
      add(name+(flow?'_flowing':'_still'),t=>t.sequence(flow?16:20,timing,i=>
        t.use('fluid')({color,glow,flow,phase:i/(flow?16:38),bubbles:flow?12:0,bands:flow?8:4,
          depth:14,bend:.67}),flow?2:1));
    }
  }
}
function teleposer(t,top) {
  const base=t.use('cut')({color:'58563c',depth:17,width:9})+
    t.trim({color:'94824e',width:6})+t.corners('c4a457',6,12);
  const sparkle=t.jewel(64,64,top?17:12,'efaf3c',6);
  const circle=t.disk(64,64,38,'67592f',9,-29)+t.disk(64,64,31,'413521',9,26);
  const wings=t.ink('M29 74L34 52 47 45 53 54M76 52L84 45 99 53 101 69M50 78L57 90M78 77L72 89','f0b543',6);
  return base+(top?circle:wings)+sparkle;
}
function shards(t,color) {
  return t.fill(t.shade(color,-22))+
    t.polygon([[0,0],[34,22],[72,75],[56,128],[0,128]],color)+
    t.polygon([[44,0],[116,0],[98,52],[51,128],[30,128]],t.shade(color,17))+
    t.polygon([[19,0],[51,0],[62,42],[54,105]],t.shade(color,38))+
    t.polygon([[45,0],[57,0],[61,27],[50,58]],'ffffff',.7)+
    t.polygon([[128,62],[90,128],[76,128],[104,97]],color);
}
module.exports=add=>{
  fluids(add);
  add('blood_stained_glass',t=>glass(t,false),'translucent');
  add('blood_stained_glass_pane_top',t=>glass(t,true),'translucent');
  add('spirit_accumulator',accumulator,'translucent');
  for(const [type,color] of Object.entries({wood:'503022',obsidian:'211831',stone:'766864',worn_stone:'796a68'})) {
    for(const brick of [false,true])add(type+(brick?'_brick':'_tile')+'_path',
      t=>path(t,color,brick,type==='worn_stone',type==='wood'));
  }
  add('teleposer_top',t=>teleposer(t,true));
  add('teleposer_side',t=>teleposer(t,false));
  for(const [type,color] of Object.entries({bloodstone:'84271f',crystal_cluster:'8b4296'})) {
    add(type,t=>type==='bloodstone'?t.use('cut')({color,width:6}):
      t.use('crystal')({color,glint:'bc82ca',habit:'matrix',bands:4}));
    add(type+'_brick',t=>t.use('masonry')({color,mortar:t.shade(color,-44),edge:7,corner:6,bounded:true}));
  }
  add('sands_of_vitae',t=>t.use('granular')({color:'921616',depth:18,bend:.91}));
  add('raw_demonite_block',t=>t.use('crystal')({color:'58af9f',glint:'a4efdc',habit:'matrix',bands:4}));
  add('hellforged_block',t=>t.use('crystal')({habit:'jewel',color:'9bdfe9',glint:'f3ffff'}));
  add('defaultcrystal',t=>shards(t,'8ed6d9'));
  for(const [name,color] of Object.entries({raw:'84c7c8',invictus:'979fdf',nihilum:'e0bc6c',
    ruina:'9cdb76',vindicta:'ea8389'})) {
    add((name==='raw'?'':'spiritus_')+name+'_spiritus_crystal',t=>shards(t,color));
  }
};

'use strict';
// Numeric power 10 is zero. 11..15 select the minus, slash, backslash, H and triple bar.
const segments=['abcdefg','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg',
  'abcdef','g','beg','cfg','bcefg','adg'];
function display({panel,r,gleam,shade},power,color) {
  let body='';
  for(const segment of segments[power]) {
    const index='abcdefg'.indexOf(segment);
    const [x,y,w,h]=[[5,2,6,2],[11,4,2,3],[11,9,2,3],[5,12,6,2],[3,9,2,3],[3,4,2,3],[5,7,6,2]][index];
    body+=panel(x,y,w,h,color,0.52,0.31,23)+gleam(x+0.5,y+0.38,1.2,h-0.76);
  }
  return body;
}
function clockwork(kit,clock,power,frame) {
  const {use,timber,disk,move,group,spin,fill,edge,bolt,panel,fit}=kit;
  const housing=clock?'784920':'b7674a',metal=clock?'cf9037':'da7c58',trim=clock?'986624':'a6583f';
  const offset=clock?4:3.5;
  const x=clock?6:7,y=x;
  const phase=(power===1?-1:1)*frame/(clock?20:40);
  const distance=offset*Math.SQRT2;
  const {scale,wheels}=use('spur').mesh(10,phase,distance);
  let body=clock?timber(housing,3):fill(housing);
  body+=edge(housing,1.12,30)+panel(1.53,1.53,12.94,12.94,trim,1.5,0.6,-33)+
    panel(2.15,2.15,11.7,11.7,clock?'412819':'663325',1.22,0.25,-23);
  for(let i=0;i<2;i++) {
    const pivot=x+i*offset;
    const gear=use('mechanical')({color:metal,trim,teeth:10,spokes:10,hub:14,tilt:wheels[i].tilt+45});
    body+=fit(pivot-64*scale,pivot-64*scale,128*scale,128*scale,gear);
    body+=clock?bolt(pivot,pivot,0.7,'db9348'):
      disk(pivot,pivot,i?0.7:1.1,power?'ae2922':'721e1c',8,33);
  }
  return body;
}
function grouper(kit,face,power) {
  const {stone,edge,disk,shade,r,panel,gleam,regular,p}=kit;
  const signal=['5d1818','bc3022','ff4940'][power];
  let body=stone('4a9088',16,9)+edge('539f97',0.81,23);
  if(face==='top')return body;
  if(face==='side')return body+panel(5,6,6,2.76,'346e6c',0.55,0.48,-30)+
    p([[5.65,8.3],[5.65,6.65],[10.22,6.65],[10.22,7.57],[7.12,7.57],[7.12,8.3]],'203737');
  body+=panel(3,3,10,10,'64aba3',1.26,0.68,-38)+panel(4,4,8,8,'568e8b',0.83,0.45);
  if(face==='back')return body+disk(8,8,2.39,'314642',8,-41)+disk(8,8,1.41,signal,5)+
    p(regular(7.75,7.45,0.52,5),['802025','de5833','fff6a4'][power]);
  body+=panel(5.32,4.48,5.36,7.04,'1f3232',0.6,0.34,-28);
  if(power)body+=panel(5.68,11.21-power*3.2,4.64,power*3.2,power===1?'83b7b5':'dafbf0')+
    gleam(6,11.53-power*3.2,2.3,power*3.2-0.72);
  return body;
}
function signal({stone,edge,disk,regular,p,panel,r},face,active) {
  const wood=face==='side'?'6e6865':'746d6d';
  let body=stone(wood,17,9)+edge(wood,1,23);
  if(face==='back')return body+disk(8,8,5.2,'605755',8,-30)+disk(8,8,3.26,'493d3c',8)+
    disk(8,8,2,active?'fa3025':'7d1714',5)+p(regular(7.5,7.48,0.62,5),active?'ffe389':'a23722');
  if(face==='front')return body+panel(0.91,1,14.18,14,'aca9a4',1,0.82)+
    panel(2.63,4,2.8,8.5,'2d2926',0.43,0.4,-45)+panel(10.56,4,2.8,8.5,'2d2926',0.43,0.4,-45);
  return body+panel(0,0,16,5,'a6a7a4',0.1,0.56)+p([[0,5],[16,5],[8,11]],'51514f')+
    p([[0,5],[16,5],[8,10.3]],'a4b3b8')+p([[1.6,5.28],[12.4,5.28],[8,7.5]],'c4d1d4');
}
function turntable({r,p,spin,disk,stone,band,bolt},right,active) {
  const arrows=spin(right?180:0,8,5,p([[6,3.6],[5,5],[6,6.4],[4.5,6.4],[3.46,5],[4.5,3.6]],'bfc3c2')+
    p([[12.6,3.6],[11.6,5],[12.6,6.4],[11.18,6.4],[10.15,5],[11.18,3.6]],'706d6c'));
  return stone('605b58',13)+band(0,0,16,3,'a37b47')+r(0,2.95,16,4.1,'342f31')+
    arrows+disk(8,5,1.45,active?'ff3431':'721919',5)+band(0,7,16,1.76,'936c3c')+
    band(0,2.4,2,13.6,'936c3c')+band(14,2.4,2,13.6,'936c3c')+bolt(1,12,0.69,'877365')+
    bolt(15,12,0.69,'877365');
}
function pulley({timber,spin,group,band,bolt,r,disk,line,panel,tube},mode,flip) {
  const c='62401f';
  let body=timber(c,3,51);
  if(mode==='top')return spin(flip?90:0,8,8,body+band(0,0,2,16,'482813')+band(14,0,2,16,'482813')+
    disk(8,8,2.7,'382f28',8)+bolt(8,8,1.53,'766d62'));
  body=spin(90,8,8,body);
  if(mode!=='wood') {
    let wrap='';
    if(mode==='chain') {
      for(let j=0;j<3;j++)for(let i=-1;i<3;i++) {
        const x=8*i+(j%2)*4,y=3+j*3.33;
        wrap+=panel(x,y,5.8,3.5,'434456',1.57,0.54)+panel(x+0.9,y+0.81,4,1.88,'191829',0.76,0.39,-21)+
          panel(x+3.02,y+1.15,6.13,1.19,'68677b',0.45,0.29);
      }
    } else for(let j=0;j<3;j++) {
      const y=3+j*3.33;
      wrap+=band(0,y,16,3.34,'986238');
      for(let i=0;i<5;i++)wrap+=line('M'+(i*4-2)+' '+y+'l2.7 3.24','dba873',0.62);
    }
    body+=r(0,3,16,10,'271f1b')+(flip?group('translate(16 0) scale(-1 1)',wrap):wrap);
  }
  return body+band(0,0,16,3,c)+band(0,13,16,3,c);
}
module.exports=(add,cut)=>{
  for(let i=1;i<=15;i++)for(const glow of [false,true]) {
    cut('display_'+i+(glow?'_e':''),k=>display(k,i,glow?'e8a6ff':'c784ef'));
  }
  for(const name of ['display_front','display_back','display1','display_full']) {
    add(name,k=>k.stone('49454d',15,7)+k.edge('413e46',1,24)+
      (name==='display_back'?'':display(k,0,name==='display_front'?'3d2455':name==='display1'?'ab77db':'dc99fb')));
  }
  cut('display_side',k=>k.crop(k.stone('524c5b')+k.edge('48404a',0.9),[0,0,4,16]));
  for(let power=0;power<=15;power++)add('redstone_illuminator_'+power,k=>{
    const light=k.shade('fff9e9',-power*8);
    return k.fill('332d29')+k.panel(0.7,0.7,14.6,14.6,light,1.8,0.93,29)+
      k.disk(8,8,5.42,light,12,-20,0.79)+k.disk(8,8,3.86,k.shade(light,11-power),10,18)+
      k.repeat(4,i=>k.spin(90*i,8,8,k.bolt(1.18,1.18,0.74,light)));
  });
  add('clock_front',k=>k.timber('76502c')+k.panel(0.12,0.12,15.76,15.76,'c29439',1,0.63)+
    k.disk(8,8,7.18,'f0dca2',16,-45,0.59)+k.repeat(12,i=>k.spin(30*i,8,8,
      k.panel(7.61,1.8,0.78,i%3?1:1.79,'4e3c2b',0.24,0.14)))+k.bolt(8,8,0.87,'493725'));
  cut('clock_hand',k=>k.panel(0,0,2,5,'362c28',0.24,0.21)+k.panel(2,0,2,6,'3a302c',0.24,0.21));
  for(const two of [false,true])cut('clock_side'+(two?'_2':''),k=>k.crop(
    k.timber('65401e',3)+k.panel(2.2,1.21,two?11.6:12.6,13.58,'614023',1,0.87,-34)+
    k.band(1,0,0.85,16,'bd8d35')+(two?k.band(14.15,0,0.85,16,'bd8d35'):''),
    [1,0,two?14:15,16],[0,0,1,5],[0,6,1,2],[0,9,1,2],...(two?[[15,0,1,9],[15,12,1,1]]:[])));
  add('clock_back',k=>k.animate(2,8,i=>clockwork(k,true,2,i)));
  add('cog_block_off',k=>clockwork(k,false,0,0));
  for(const power of [1,2])add('cog_block_'+(power===1?'semi_':'')+'on',
    k=>k.animate(4,3,i=>clockwork(k,false,power,i)));
  cut('cog_block_on_overlay',k=>k.disk(7,7,0.89,'ffffff',6)+k.disk(10.5,10.5,0.49,'ffffff',6));
  for(const face of ['front','back','top','side']) {
    const modes=face==='top'||face==='side'?['']:['_off','_semi','_on'];
    modes.forEach((suffix,power)=>add('grouper/grouper_'+face+suffix,k=>grouper(k,face,power)));
  }
  for(const side of ['front','side','back_off','back_on']) {
    add('relayer_'+side,k=>signal(k,side.split('_')[0],side.endsWith('_on')));
  }
  for(const right of [false,true])for(const on of [false,true]) {
    add('turn_table_side_'+(right?'right':'left')+(on?'_on':''),k=>turntable(k,right,on));
  }
  add('turn_table_top',k=>k.timber('b58d57',2)+k.edge('a37a43')+
    k.panel(2,2,12,12,'946735',1.3,0.69,-30)+k.spiralAt(8,8,5.7,'dcba79'));
  add('turn_table_bottom',k=>k.stone('6b6264',19,17));
  add('pulley_side',k=>pulley(k,'wood',false));
  for(const flip of [false,true])for(const mode of ['chain','rope','top']) {
    add('pulley_'+(mode==='top'?'':'side_')+mode+(flip?'_f':''),k=>pulley(k,mode,flip));
  }
  add('speaker_front',k=>k.timber('774126')+k.edge('69391e')+k.disk(8,8,6.59,'462417',12,-36)+
    k.disk(8,8,5.36,'361b10',12,-20)+k.disk(8,8,2.43,'784529',9,27));
  add('speaker_side',k=>k.timber('703d27')+k.edge('4d2918')+k.panel(1,1,14,14,'975638')+
    k.repeat(5,i=>k.repeat(5,j=>k.disk(3+2.5*i,3+2.5*j,0.89,'3f2217',5,-32))));
  for(const old of [true,false])add('speaker_bottom'+(old?'_olde':''),k=>k.timber('7c4128')+
    k.edge('774326')+k.panel(2,2,12,12,old?'555861':'7c4128',1,1,-30)+
    k.disk(8,8,3.25,old?'353944':'43210f',8,-22)+k.bolt(8,8,1.7,old?'665f5a':'9b5a36'));
  add('spring_launcher_top',k=>k.timber('906739',4)+k.edge('704c28',1.51)+
    k.repeat(4,i=>k.spin(i*90,8,8,k.band(0,0,2,2,'a9a7a2')+k.bolt(8,0.91,0.72,'cecdc1'))));
  add('spring_launcher_side',k=>k.fill('403d40')+k.band(0,0,16,4,'946c39')+k.r(0,4,16,0.7,'241e1d')+
    k.repeat(3,i=>k.panel(1.2+4.71*i,6,4.2,7.76,'232228',0.95,0.62,-29))+
    k.repeat(2,i=>k.band(1.2+11.65*i,0,2.1,4,'959292')));
  add('spring_launcher_bottom',k=>k.stone('3c393c',7,6)+k.edge('28272a',1.19));
  add('spring_launcher_inner',k=>k.fill('131215')+k.edge('242127',1.07,-18));
  cut('spring_launcher_arm',k=>k.r(1,0,14,16,'242327')+k.repeat(5,i=>k.crop(
    k.line('M1 '+(i*4+0.8)+'l14 -1.8','848084',2.31)+k.line('M1 '+(i*4+0.27)+'l14 -1.8','b9b8bd',0.42),
    [1,0,14,16])));
  cut('crank_base',k=>k.crop(k.stone('a7a4a1')+k.panel(2,2,12,12,'aaa8a5',1.4,0.73)+
    k.disk(8,8,2.33,'726d69',8,-35),[2,2,12,14]));
  cut('crank_handle',k=>k.tube(7,5,2,11,'835c34',24)+k.band(6,12,4,2,'9c8154')+
    k.band(0,14,2,2,'b89058')+k.band(14,14,2,2,'b89058')+k.band(7,5,2,2,'dfc592'));
};

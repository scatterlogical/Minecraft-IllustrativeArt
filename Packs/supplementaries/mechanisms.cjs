'use strict';
const apertures=require('./apertures.cjs');
// UV coordinates of the moving model parts are independent of the block model and its particle.
function cannon(k,load) {
  const {r,repeat,move,fit,timber,panel,band,disk,bolt,tube,gleam,atlas,crop}=k;
  const metal='464445',iron='343235';
  let body=r(0,0,64,18,'784722');
  for(const x of [0,48]) {
    body+=r(x,6,16,10,'764322')+band(x,6,16,10,'8f5629')+band(x+6,0,4,6,'ae723e')+
      bolt(x+3,8.8,1.47,'4f4943')+bolt(x+12,8.8,1.47,'4f4943');
  }
  body+=r(16,0,32,16,'824c25');
  for(const x of [16,32])body+=move(x,0,crop(timber('945828',4),[0,0,16,16]))+
    disk(x+8,8,7.69,'70401f',12,x===16?-26:21,0.67)+
    k.repeat(3,i=>band(x+3,4.2+3*i,10,2.91,'7b4621',12));
  body+=repeat(4,i=>band(16*i,16,16,2,'774421'))+r(0,18,50,25,iron);
  for(const x of [13,25])body+=panel(x,18,12,13,metal,0.45,0.82)+tube(x+2,18,8,13,iron,17)+
    band(x,28,12,1.63,'242427')+gleam(x+4,20,3,5);
  body+=panel(0,31,13,12,metal)+panel(25,31,13,12,metal)+panel(13,31,12,12,iron)+panel(38,31,12,12,iron);
  for(const x of [0,25]) {
    body+=band(x,32.52,13,8.77,metal)+band(x+1,31,2,12,'27252a')+band(x+9.6,31,2,12,'242225')+
      bolt(x+2,37,0.7,'59585c')+bolt(x+10.6,37,0.7,'59585c');
  }
  body+=disk(19,37,5.69,'242227',12,-28,1.08)+disk(19,37,4.12,'0e0c0d',10,-18,0.67)+
    disk(44,37,5.28,metal,11,26,1.23)+disk(44,37,1.93,iron,8,-30)+
    k.line('M43 38L44 36 45.2 37.7','b79a72',0.66)+r(3,49,27,15,iron)+panel(6,52,12,12,metal,1.41,1.17)+
    panel(3,52,3,12,'383838')+panel(18,52,3,12,'383838')+band(6,49,24,3,'343234');
  if(load)body+=disk(19,21.56,2.23,'201e1f',8)+bolt(19,21.56,1.23,'87674f')+
    k.line('M19 22L19.4 20.7 18.4 19.5','cba880',0.72);
  if(load===2)body+=disk(44,37,2.14,'d87822',7)+disk(44,37,1.25,'ffcf39',6)+
    k.p([[43.4,37],[44.2,35.5],[44.4,37.5]],'fffed0')+disk(18.4,19.5,0.87,'ffbc38',6);
  return atlas(crop(body,...apertures.cannon),64,64);
}
function bellows(k) {
  const {atlas,r,panel,band,bolt,repeat,crop,disk}=k;
  let body=r(0,0,64,37,'40231b')+band(0,1,6,1,'42291b')+band(0,3,6,1,'693722');
  for(const x of [16,32])body+=panel(x,0,16,16,'40211a',0.15,1.33)+
    panel(x+2,2,12,12,'53291f',0.57,0.55,-24)+panel(x,19,16,16,'47261d',0.91,1.43);
  body+=panel(48,0,16,16,'773924',1,1.58)+band(48,7,16,2,'562a20')+
    disk(56,8,2.7,'927468',8,-29)+disk(56,8,1.47,'271619',8,-19);
  for(const y of [1,15])body+=repeat(4,i=>bolt(50+i*4,y,0.64,'a77d68'));
  for(const y of [16,35])body+=repeat(4,i=>band(16*i,y,16,y===16?3:2,'582d21')+
    repeat(4,j=>bolt(i*16+j*4+1.72,y+1.02,0.53,'9d7561')));
  // Four 14-wide leather sides stretch together. Keep the folds continuous around the corners.
  for(let i=0;i<4;i++) {
    body+=r(14*i,51,14,10,'542617')+repeat(3,j=>band(14*i,51.14+j*3.29,14,2.94,'904529',30));
  }
  return atlas(crop(body,...apertures.bellows),64,64);
}
function vane({line,tube,p,bolt,move,group,atlas,band}) {
  const silver='aaa9a3',dark='62635f';
  const rooster=p([[0.7,1.59],[4.12,2.2],[5.7,3.36],[6.85,2.8],[7.13,0.42],[8.9,0.15],
    [9.05,2.5],[10.7,3.64],[8.9,3.92],[8.3,6.23],[5.15,7.33],[3,6.24],[2,4.6]],dark)+
    p([[1.2,1.94],[4,2.5],[5.28,3.94],[3.68,4.08]],silver)+
    p([[3.1,4.4],[7.19,3.18],[6.27,5.42],[4.47,6.4]],'8f9289')+
    p([[7.4,0.66],[8.46,0.39],[8.87,2.34],[7.28,2.51]],silver)+bolt(8.22,3.3,0.39,'343330')+
    tube(5,6.85,1,4.1,dark,22)+band(1,9,10,0.94,'827f7a')+p([[0,9.47],[2,8],[2,11]],silver);
  let body=rooster+group('translate(22 0) scale(-1 1)',rooster)+band(0,17,2,2,'6e6b67');
  const glyphs={n:'M0 4V0L2.7 4V0',s:'M2.7 0H0V2H2.7V4H0',
    e:'M2.7 0H0V4H2.7M0 2H2.1',w:'M0 0L0.4 4 1.45 2 2.5 4 2.78 0'};
  for(const [x,y,a,b] of [[0,21,'w','e'],[0,27,'e','w'],[17,21,'n','s'],[17,27,'s','n']]) {
    body+=move(x,y,tube(7,0,1,5,dark,25)+band(3,2,9,1,'82807e')+
      move(0.44,0.46,line(glyphs[a],silver,0.72))+move(11.76,0.46,line(glyphs[b],silver,0.72)));
  }
  return atlas(body,32,32);
}
function spikes({tube,p,regular,shade,r,repeat},mode) {
  const overlay=mode==='overlay',gleam=mode==='overlay_2',tipped=mode==='tipped';
  let body=overlay||gleam?'':r(0,15,16,1,'c49141');
  for(const [x,y] of [[1,2],[7,3],[12,2]]) {
    const tip=x===12?x+1.31:x+1.74;
    if(gleam) {
      const gleam=regular(tip-0.14,y+2.73,0.57,5);
      body+=p(gleam,'fffad8')+p(regular(x+0.77,y+5.72,0.43,4),'e9eda3')+
        p(regular(x+2.16,y+4.15,0.46,4),'ebe0a6');
      continue;
    }
    if(!overlay)body+=tube(x,7,3,8,'c19747',25)+r(x,11,3,0.67,'fce1a0')+
      p([[x,7],[tip,y],[x+3,7]],'e6b94c')+p([[x,7],[tip,y],[x+1.47,7]],'ffedb7');
    if(tipped||overlay)body+=p([[x+0.26,6.5],[tip,y+0.28],[x+2.81,6.53],[x+2.36,8.32],
      [x+1.95,6.32],[x+1.06,6.64],[x+0.69,9.19]],tipped?'87aa34':'d6d6c2');
  }
  return body;
}
function cord({tube,line,repeat,spin,crop,p},x,y,w,h,angle=0) {
  const body=tube(x,y,w,h,'aa8050',24)+repeat(Math.ceil(h/2)+1,i=>
    line('M'+x+' '+(y+i*2)+'l'+w+' -1.3','724729',0.54)+
    line('M'+x+' '+(y+0.42+i*2)+'l'+w+' -1.3','d6aa74',0.27));
  return spin(angle,8,8,crop(body,[x,y,w,h]));
}
function knot(k,size) {
  const x=7-size/2,w=size+2;
  let body=k.r(x,0,w,w,'a68150')+k.spiralAt(8,w/2,w/2,'71472b')+k.r(x,12,w,4,'99653e')+
    k.band(x,12,w,1.54,'c4985c')+k.band(x,13.92,w,1.88,'b78951');
  if(size===8)body=k.crop(body,[x,0,w,w],[x+2,2,w-4,w-4],[x,12,w,4]);
  return body;
}
module.exports=(add,cut)=>{
  ['','_gunpowder','_lit'].forEach((suffix,index)=>cut('cannon'+suffix,k=>cannon(k,index)));
  cut('cannon_arrow',k=>k.path('M6 2H10V9H13L8 14 3 9H6Z','20bceb')+
    k.path('M6.5 2.4H8V12.7L4.2 9.4H6.5Z','84eaff'));
  for(const charging of [false,true])cut('cannon_target'+(charging?'_charging':''),k=>k.animate(8,3,i=>{
    const radius=12.11+1.93*Math.cos(i*k.tau/8),c=charging?'ff4d4a':'29bcde';
    const ring=(radius,thickness,c)=>k.crop(k.r(0,0,32,32,c),
      k.outline(k.regular(16,16,radius,24))+k.outline(k.regular(16,16,radius-thickness,24)));
    return ring(radius,3.43,c)+ring(radius-0.6,1.16,k.shade(c,55));
  },false,32));
  add('cannon_particle',k=>k.fill('373539')+k.disk(6,6,5.18,'15151a',8)+k.band(0,14,16,2,'714325'));
  cut('cannonball',k=>k.r(7,2,7,7,'313444')+k.r(0,9,14,7,'252939')+
    k.repeat(3,i=>k.disk(i===1?3.5:10.5,i===0?5.5:12.5,3.4,i===0?'434757':'323446',10)));
  add('bellows_top',k=>k.timber('4b291c',3)+k.edge('4d281b',1.29)+k.panel(2,2,12,12,'543125',0.6,0.57,-20));
  cut('bellows',bellows);
  cut('wind_vane',vane);
  for(const name of ['','overlay','overlay_2','tipped'])cut('bamboo_spikes'+(name?'_'+name:''),k=>spikes(k,name));
  for(const tipped of [false,true])add('bamboo_spikes_base'+(tipped?'_tipped':''),k=>
    k.tile('timber',{color:'bf9c58',angle:90,boards:5,depth:16,grain:1})+k.repeat(4,i=>k.spin(i*90,8,8,
      k.band(0,0,1,4,'6f5033')+k.bolt(0.64,0.66,0.52,tipped?'e8dfa7':'e9c898'))));
  for(const [name,c] of Object.entries({stick:'785431',blaze_rod:'fbb13b',breeze_rod:'7b8ed4',
    propelplant_cane:'590f26'})) {
    for(const cross of [false,true])cut(name+(cross?'_cross':''),k=>{
      const stalk=k.tube(7,0,2,16,c,33)+k.repeat(3,i=>k.band(7,1.3+i*5,2,0.63,k.shade(c,16)))+
        (name==='propelplant_cane'?k.repeat(4,i=>k.p([[7,i*4+1],[6.12,i*4+1.21],[7.38,i*4+2.45]],'811e46')):'');
      return k.r(0,0,2,2,k.shade(c,19))+stalk+(cross?k.spin(90,8,8,stalk):'');
    });
  }
  cut('rope',k=>cord(k,7,0,2,16)+cord(k,7,0,2,16,90)+k.band(0,0,4,4,'966b3f')+
    k.spiralAt(2,2,1.99,'684122')+k.band(10,0,6,6,'b6894f')+k.spiralAt(13,3,2.81,'714524')+
    k.band(10,12,6,2,'a37b4d')+k.band(10,14,6,2,'805b34'));
  for(const size of [6,8,10])cut('rope_knot_'+size,k=>knot(k,size));
  for(const key of ['dot','line0','line1'])cut('gunpowder_'+key,k=>{
    const roll=k.random(key==='line0'?182:49),dot=key==='dot';
    return k.repeat(dot?16:13,i=>k.disk(8+(roll()-0.5)*(dot?4.61:1.8),dot?8+(roll()-0.5)*4.76:i*1.32,
      0.56+roll()*0.81,'ededed',5,20));
  });
  for(const side of ['bottom','side'])cut('safe_'+side,k=>k.crop(k.stone('373137',9)+
    k.panel(1,0,14,16,side==='bottom'?'353234':'403941',0.72,0.51),[1,0,14,16]));
  for(const open of [false,true])cut('safe_front'+(open?'_open':''),k=>k.crop(k.fill('342e34')+
    k.panel(1,0,14,16,'494249',0.8,0.81)+k.panel(2.72,2,10.56,12,open?'120d12':'514952',0.5,0.61,-29)+
    (open?k.band(3,2,3,12,'615860'):k.disk(8,5.91,2.31,'a29994',10)+k.disk(8,5.91,1.69,'453e44',8)+
      k.tube(7.61,6.14,0.78,4.81,'a49c98',31))+k.band(2.5,3,1.1,3,'898086')+
    k.band(2.5,10,1.1,3,'898086'),[1,0,14,16]));
  add('lock_block',k=>k.timber('76512f',4)+k.edge('908885',1.73)+k.disk(8,7,3.63,'aaa29b',8)+
    k.disk(8,7,2.11,'211b1b',7)+k.p([[7.3,7],[8.7,7],[9.2,12],[6.8,12]],'211b1b'));
};

'use strict';
const islands=require('./islands.cjs');
const white='f3efe4',red='bf1e2b',cyan='34c8d2',blue='395ac6',gold='f3c627',green='31802c';
const blush='df57bb',magenta='bd2194',peel='ed8d25';
const gifts=[
  [white,red],[white,blue],[white,'52be21'],[white,'e9b921'],[white,magenta],
  [peel,white],[blue,white],['72d6dc',white],[green,red,white],['e5b844',red],
  [gold,red],[white,gold],[white,cyan],['e17b2b','ffe9c9'],[cyan,'fff8da'],
  [blush,gold],[white,green],[red,white,green],[blush,cyan,white],[blue,green,gold]
];
// Five short, wide presents sample 3..13 and 5..13. Stock paper stops at 4..12 on those faces.
function paper(k,i) {
  const [color,tie,stripe]=gifts[i-1];
  if(i===16)return k.crop(k.move(5,0,paperSheet(k,color,tie,stripe,5)),[10,0,6,16]);
  const left=[11,12,13,17,20].includes(i)?3:4;
  return paperSheet(k,color,tie,stripe,left);
}
function paperSheet(k,color,tie,stripe,left) {
  const width=16-left*2;
  const {r,p,pen,shade,crop,gleam,repeat}=k;
  const wrap=r(left,0,width,8,color)+r(left,8,width,8,shade(color,-15));
  const stripes=!stripe?'':repeat(7,j=>pen('M'+(j*4-12)+' 16l16 -16',stripe,2));
  const edges=pen('M'+left+' 16V8H'+(16-left)+'V16',shade(color,-37),0.55,0.72);
  const fold=p([[left,8],[left+2.3,10.7],[8,8],[left+1.84,11.43],[left,10.64]],shade(color,-41),0.55);
  const ribbon=r(left,2.95,width,2.23,shade(tie,-37))+r(left,3.03,width,1.72,tie)+
    r(left,3.16,width,0.32,shade(tie,41))+r(6.91,0,2.18,16,shade(tie,-37))+
    r(7.12,0,1.73,16,tie)+r(7.31,0,0.39,16,shade(tie,46))+gleam(7.25,4.3,1.51,2.13,0.56);
  return crop(wrap+stripes+edges+fold+gleam(left,0,width-1,8,0.24)+gleam(left+3,8,6,5,0.21)+ribbon,
    [left,0,width,16]);
}
function stocking(k) {
  const {r,tube,pen,crop,panel,repeat}=k;
  return r(0,0,7,7,green)+r(0,2.59,7,1.52,red)+r(2.96,0,1.1,7,red)+k.place(2,2,3,3,k.bow(gold))+
    r(8,2,3,4,blue)+r(9,2,1,4,gold)+r(2,9,5,6,blue)+panel(4,9,1,6,gold,0.16)+r(2,11,5,1,gold)+
    crop(tube(13,2,3,14,white,19)+repeat(4,i=>pen('M13 '+(i*4+5)+'l3 -1.74',red,1.52)),[13,2,3,14]);
}
function mkeka(k) {
  const {pen,r,repeat,p}=k;
  const chevron=(y,c)=>pen('M-1 '+y+'l3.5 3 3.5 -3M10 '+y+'l3.5 3 3.5 -3',c,1.18);
  return k.fill('24211f')+repeat(4,i=>r(i*5,0,1,16,'277348'))+
    pen('M2.5 0V4.55M13.5 11.6V16',red,1)+chevron(-0.6,'9a3433')+chevron(2,'277348')+
    chevron(5.4,'b43431')+chevron(8.6,'297144')+chevron(11.1,'e7ca4f')+
    r(6,0,4,16,'b43431')+repeat(4,i=>r(6,1+i*4,4,1,'f2d053')+
      p([[6,i*4+2],[8,i*4+3],[10,i*4+2],[8,i*4+3.87]],'e0af42'))+
    repeat(16,i=>r(0,i+0.75,16,0.26,'20170f',0.21)+r(i,0,0.18,16,'fff2b1',0.12));
}
function wood(k,burned) {
  const color=burned?'281b18':'af8e68';
  return k.tile('timber',{bark:true,depth:burned?15:24,color,boards:6,bend:0.76,seed:13})+
    k.repeat(5,i=>k.move(1.6+i*2.59,0.8+(i*7)%14,k.p([[0,0],[4,-0.23],[3,0.07],[1.14,0.52],[0.87,0.38]],
      burned?'0d0a09':'503824')));
}
function bamboo(k) {
  return k.repeat(4,i=>{
    const x=i*4,y=1.76+i*3.69;
    return k.tube(x,0,4,16,'e4bd68',23)+k.p([[x+1,0],[x+1.77,0],[x+1.36,9],[x+1,16]],'ffedaa')+
      k.move(x,y,k.path('M0 -0.49L3 -0.35 4 -0.52V0.61L0 0.32Z','a46b2c')+
        k.path('M0 -0.47L2 -0.71 4 -0.52V0L0 -0.11Z','ffe197')+
        k.path('M0 0L1.22 1.59 0.71 0 1.46 -0.15 0.39 -0.49Z','c79349'));
  });
}
module.exports=(add,cut,item)=>{
  gifts.forEach((v,i)=>cut('present/present_'+(i+1),k=>paper(k,i+1)));
  cut('present/stocking_present_1',stocking);
  for(const [suffix,color] of Object.entries({'':red,_green:green,_magenta:magenta,
    _yellow:gold,_white:white,_cyan:cyan})) {
    item('gift_bow'+suffix,k=>k.crop(k.fill(k.shade(color,-35))+k.place(2.5,10.46,11,7.3,k.bow(color)),
      ...islands['item/gift_bow']));
  }
  const azure=k=>k.fill('14a7df')+k.gleam(-2,0,16,16,0.15)+k.gleam(7,0,10,16,0.08);
  add('dreidel/dreidel_blue',azure);
  const glyph={
    none:'M4.72 2.86L8.35 3.7 9.12 11.66 4.17 11.94',
    all:'M5.2 3.12L9.34 4.23 10.32 12.77M9.9 9.93L7.21 10.61 4.61 12.56',
    half:'M4.33 3.61L11.75 4.17 11.48 12.58M5.03 7.21L4.78 12.69',
    share:'M2.7 4.19L3.74 10.63 8.69 10.99 11.18 9.53 11.9 4.24M7.36 3.87L7.03 10.72'
  };
  for(const [name,d] of Object.entries(glyph))add('dreidel/'+name,k=>azure(k)+
    k.move(0.17,0.31,k.pen(d,'206fbc',1.54))+k.pen(d,'fbffff',1.38));
  add('mkeka/mkeka',mkeka);
  add('fireplace/fireplace_log',k=>wood(k,false));
  add('fireplace/burned_log',k=>wood(k,true));
  add('fireplace/burning_log',k=>{
    const flame='M0.5 2.56L4.16 2.84 5.9 1.91 9.93 1.59 10.65 2.31 15.48 2.5M2 6.44L5.69 5.41 '+
      '7.31 5.58 8.55 4.99 13.25 4.56M5 12.65L7 9.41 10.17 9.6 10.8 10.47 14 11.73';
    return wood(k,true)+k.pen(flame,'8b260d',0.71,0.78)+k.pen(flame,'ff8223',0.28)+
      k.path('M5.6 2L7.52 1.52 6.14 2.41ZM6.31 5.34L8.46 5.14 7.12 5.83Z','ffdd4d');
  });
  for(const burned of [true,false])add('fireplace/'+(burned?'burning':'fireplace')+'_log_inside',
    k=>k.tile('timber',{color:burned?'73563c':'d9aa73',endgrain:true,depth:17,bend:1.13,turns:5.14}));
  for(const on of [false,true])add('lamp_post/lamp_post'+(on?'_on':''),k=>
    k.tube(0,0,16,16,on?'3c3531':'353439',17)+k.gleam(-2,2,12,10,on?0.14:0.07));
  add('roof/roof',k=>k.tile('masonry',{rows:2,columns:2,edge:4,joint:2,depth:16,
    color:'343439',mortar:'17151a',corner:3,variation:10,bend:0.55}));
  add('roof/snow',k=>k.stone('eff8f9',9,12));
  add('stripped_bamboo_alt',bamboo);
  for(const [name,color] of Object.entries({red:'9a2529',white:'dfe7e7'})) {
    add('wool/'+name+'_wool',k=>k.tile('textile',{color,depth:13,density:3,bend:0.91}));
  }
  add('deco/white',k=>k.fill('f4f2ed')+k.gleam(1,0,15,16,0.68));
  add('deco/white_concrete',k=>k.stone('d2d7d5',6,9));
  add('deco/cobblestone',k=>k.stone('7d7879',27,19));
  add('deco/metal',k=>k.fill('a5a4a2')+k.gleam(-4,0,21,16)+k.gleam(3.7,0,17,16,0.19));
  cut('tray/quartz_platter',k=>k.crop(k.fill('d4c7bc')+k.panel(1,1,14,14,'f8ede2',0.73)+
    k.panel(2,2,12,12,'eee3d7',0.56,-16)+k.gleam(3,3,9,9,0.36),[1,1,14,14]));
  cut('deco/torch',k=>k.crop(k.tube(7,7,2,9,'806042',31)+k.r(7,6,2,2,'f4a117')+
    k.panel(7.09,6,1.62,1.47,'ffe968',0.23),[7,6,2,10]));
  add('deco/water',k=>k.r(0,0,16,16,'366cc4',170/255)+k.repeat(4,i=>k.move(0,4*i,
    k.path('M0 2L3 1 7 1.44 10 2.51 16 2 11 3.64 7 2.12 3 1.84Z','6da5ef',53/85))),'translucent');
};

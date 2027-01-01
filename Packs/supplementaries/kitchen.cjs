'use strict';
const apertures=require('./apertures.cjs');
// VertexModels.renderFish addresses 5-by-4 cells down columns of eight. The emissive
// pass has the same UVs shifted 32 units. Retain the source's three lit cells only.
const fishColors=[
  '609894','f56d2e','9e3835','986c42','eab23d','cd78a1','599430','566975',
  'c66a29','2675a9','cb994a','b52828','506891','2982ad','216767','49205e',
  'b34126','898c53','716535','cd4434','bc734f','79613e','5e727a','d2a3a2',
  '445757','98705e','3b3736','86ae56','973720','777c36','a2283b','715460',
  'a48739','da654f','508bcf','4f7c9c','b08d84','70634e','94938b','635659',
  '7a3532','9e9896','92ddec','a6c95e','776252'
];
function fish(kit) {
  const {r,p,regular,disk,shade,tube,line,spiralAt,move,atlas,repeat}=kit;
  let body='';
  fishColors.forEach((c,i)=>{
    const u=Math.floor(i/8)*5,v=i%8*4,dark=shade(c,-48),pale=shade(c,62);
    let eye=[1.07,1.84];
    let shape=p([[2.6,2],[4.86,0.67],[4.6,2.18],[4.91,3.4]],shade(c,-23))+
      p([[0.21,2.1],[1.12,0.92],[2.69,0.58],[4.1,2.01],[2.48,3.39],[0.59,2.81]],dark)+
      p([[0.37,2.14],[1.15,1.09],[2.47,0.87],[3.97,2],[2.13,3.11],[0.75,2.72]],c)+
      p([[1.28,1.22],[2.65,0.39],[3.17,1.32]],pale)+p([[2.05,2],[3.1,2.04],[2.37,2.75]],dark);
    if([37,38,39,44].includes(i))shape=disk(1.4,1.89,1.19,c,7)+line('M2 2L3 1.74 4 2.38 4.8 1.74',dark,0.5);
    if([5,10,12,16,19,22,25,27,30,33,34].includes(i)) {
      shape+=p([[1.58,1.08],[1.96,0.99],[2.5,3.17],[2,2.95]],pale)+
        p([[2.13,1.2],[3.15,0.06],[3.43,1.28]],i===5?'e44586':pale);
    }
    if([4,11,15,20,23,28,29,36].includes(i)) {
      eye=[1.38,1.83];
      shape=(i===11?line('M0.29 0.9L0.61 2.17 4.54 2.17 4.77 0.87',dark,0.42):'')+
        disk(2.24,2,1.88,c,9)+(i===20||i===36?spiralAt(2.64,1.88,1.08,pale):
          p([[1,2.73],[2,3.38],[3.58,2.72]],pale));
      if(i===15)shape+=repeat(3,j=>tube(1+j,2.9,0.47,1,c,12));
    }
    if(i===26)shape=p([[0.14,2],[2.61,0.05],[4.02,1.94],[2.51,3.87]],c)+line('M3 2L4.8 2.18',c,0.42);
    if(i===42)shape+=line('M1.96 1.67L3.57 2.18',pale,0.38);
    shape+=disk(...eye,0.43,'251f21',6)+p(regular(eye[0]-0.09,eye[1]-0.11,0.18,5),'fff6d8');
    body+=move(u,v,shape);
    if([12,15,24].includes(i))body+=move(u+32,v,disk(...eye,0.3,'d4ffff',6)+
      (i===24?'':line(i===12?'M1.7 1.25L2.4 1.83':'M1.3 2.45L2 2.76 3.18 2.3','ace7f9',0.44)));
  });
  return atlas(body,64,32);
}
function glass({r,p},x,y,w,h,shine) {
  const c='b5d7dd';
  return r(x,y,w,1,'e7f6fa')+r(x,y,1,h,'d7ebf1')+r(x,y+h-1,w,1,c)+r(x+w-1,y,1,h,'8fbec5')+
    (shine?p([[x+2,y+4],[x+2.07,y+3.4],[x+4.2,y+1.52],[x+4.8,y+1.52],[x+4.22,y+2.78]],'f6ffff')+
      p([[x+w-3.9,y+h-2],[x+w-3.61,y+h-2.69],[x+w-1.87,y+h-4.25],[x+w-2.47,y+h-2.8]],'badeec'):'');
}
function wicker(k,old=false) {
  const {fill,p,repeat,shade}=k;
  return fill('775431')+repeat(8,i=>repeat(old?4:3,j=>{
    const x=16*j/(old?4:3),w=16/(old?4:3),y=i*2;
    const c=shade('ae7f45',((i+j)%2?18:0)-10);
    return p([[x,y+0.44],[x+w*0.56,y],[x+w,y+0.52],[x+w,y+1.76],[x+w*0.55,y+2.18],[x,y+1.72]],c)+
      p([[x,y+0.44],[x+w*0.56,y],[x+w,y+0.52],[x+w*0.42,y+0.53]],shade(c,23));
  }));
}
function pancake(k,name,side) {
  const {r,shade,regular,p,random,repeat,disk,path,line,band,crop}=k;
  const colors={honey:'efab2a',jam:'cb3344',chocolate:'743721',syrup:'8e3711'};
  const icing=colors[name],roll=random(72);
  if(side) {
    let layers=repeat(8,i=>r(2,i*2,12,2,'8d5023')+band(2,i*2,12,1.69,'cf8c41',23));
    if(icing)layers+=path('M2 0H14V1.25L12 1.5 11.2 3 11.24 7 10.72 8.68 10.05 7 9.8 3.2 '+
      '8.67 1.4 6.5 2.03 6.46 5.76 5.85 6.21 5.06 4.63 5 2.22 2 1.24Z',icing)+
      line('M2 0.31L5.5 0.78 8.48 0.36 11.1 0.88 14 0.51',shade(icing,36),0.48);
    return layers;
  }
  const crust=icing||'c18336';
  return r(2,2,12,12,'cf9042')+disk(8,8,6.01,crust,12,31,0.69)+
    p(regular(7.78,7.48,4.58,9),shade(crust,16))+
    repeat(7,i=>p(regular(4.1+7.65*roll(),4+8*roll(),0.28+roll()*0.42,6),shade(crust,roll()*64-32)))+
    (icing?p([[4.1,5.58],[6.1,3.83],[8.48,3.79],[6.23,4.6],[4.65,6.03]],shade(icing,73)):
      k.spin(-18,8,8,k.panel(6.5,6.7,3,2.52,'fbe397',0.32,0.31)));
}
function bell(k,ward,face,on) {
  const c=ward?'383238':'3e3b3e',x=ward?0:2;
  if(face!=='side') {
    const body=k.r(x,x,16-2*x,16-2*x,c);
    return body+(face==='bottom'?k.disk(8,8,7.68-x,'141115',10,-21,0.72)+
      k.disk(8,8,3.41-x/2,'42393e',8):k.panel(x+0.1,x+0.1,15.8-2*x,15.8-2*x,c,1,0.74)+
      k.panel(4,4,8,8,k.shade(c,7),1.37,0.45,-23));
  }
  const main=ward?k.tube(2,1,12,12,c,14):k.band(0,0,16,2,c)+k.tube(7,2,2,2,c,13)+k.tube(4,4,8,9,c,15);
  return main+k.r(x,13,16-2*x,3,c)+k.band(x,13,16-2*x,3,c)+
    (ward?k.panel(4,3,8,7,'18151a',1,0.38)+k.repeat(2,i=>k.band(5,4+i*2.55,6,1.67,on?'c9e7ec':'4e434a')):
      k.path('M4 11.8L7 10.2 6.1 8 9.42 7.21 11 4H12L10 8 7.7 8.91 8.72 11.02 4 13Z','19171b'));
}
module.exports=(add,cut)=>{
  cut('fishies',fish);
  // Moonlight SpriteUtils.parsePaletteStrip takes the first six nonzero *pixels*, not swatches.
  // This data texture therefore stays at one pixel per colour in both packs.
  cut('bubble_block_colors',k=>({fixedResolution:true,w:16,h:16,body:[
    'd3a4f7','f3c1f0','d3a4f7','a2c0f8','a2f8df','a2c0f8'
  ].map((color,i)=>k.r(i,0,1,1,color)).join('')}));
  add('bubble_block',k=>k.r(0,0,16,16,'ede6f1',65/255)+k.repeat(4,i=>k.spin(i*90,8,8,
    k.r(0,0,15,1,'eee4fc',0.68)+k.p([[0,1],[1,1],[1,5.7],[0.46,4]],'c5ddee',0.41)))+
    k.repeat(2,i=>k.spin(i*180,8,8,k.p([[1.53,5],[1.4,3.31],[2.86,1.74],[5.3,1.61],[3.38,2.57]],'ffffff'))),
  'translucent');
  cut('faucet',k=>k.crop(k.fill('46444b')+k.band(2,1,8,4,'58555c')+k.tube(0,0,2,6,'48474e',26)+
    k.panel(1,6,4,4,'39373d')+k.band(5,7,6,2,'64616b')+k.tube(12,8,4,8,'55525b',29)+
    k.tube(6,4,4,3,'55525b',29)+k.panel(0,10,6,6,'46454b')+k.disk(3,13,1.7,'1e1c24',8)+
    k.panel(6,10,6,6,'514e54')+k.disk(9,13,2.11,'1c1820',8)+k.disk(9,13,1.53,'0e0a11',8)+
    k.tube(6,0,2,1,'793422',22)+k.band(10,2,6,2,'913c24')+k.tube(12,0,2,6,'84371e',32)+
    k.bolt(13,3,0.86,'cf7443'),...apertures.faucet));
  cut('faucet_old',k=>k.crop(k.fill('504949')+k.band(0,2,10,4,'534e4a')+k.tube(6,1,2,7,'834025',27)+
    k.band(5,0,4,1,'803923')+k.band(5,8,6,2,'605655')+k.band(12,8,4,2,'753724')+
    k.panel(0,10,6,6,'403f42')+k.disk(3,13,1.7,'17151b',7)+k.panel(6,10,6,6,'555051')+
    k.disk(9,13,2.11,'282528',8)+k.band(12,10,4,6,'854526'),...apertures.faucet_old));
  cut('jar_bottom',k=>glass(k,3,3,10,10,true));
  cut('jar_top',k=>glass(k,3,3,10,10,false));
  cut('jar_side',k=>glass(k,3,2,10,14,true));
  cut('jar_cork',k=>k.crop(k.stone('9c552e',12,24)+k.band(5,11,6,3,'a15e33'),[5,5,6,9]));
  cut('jar_boat',k=>k.crop(k.timber('976a3c',4)+k.band(0,0,14,1,'724520')+
    k.band(0,9,16,1,'583619')+k.panel(0,10,7,6,'735031'),[0,0,13,1],[15,0,1,5],[0,1,14,6],[0,8,4,1],[0,9,15,7]));
  add('jar_boat_base',k=>k.timber('7d522f',4)+k.panel(0,0,16,10,'634126',0.78,1)+
    k.panel(2,1,12,8,'432911',0.87,0.69,-29)+k.band(0,10,16,2,'4d301e')+k.bolt(13,11,0.85,'d6a33c'));
  cut('cage_base',k=>k.crop(k.timber('967043',3)+k.panel(1,1,14,14,'916637',0.51,1)+
    k.crop(k.timber('93683f',3),[2.2,2.2,11.6,11.6]),[1,1,14,14]));
  cut('cage_side',k=>k.repeat(4,i=>k.tube(1+4*i,1,2,14,'464859',24))+
    k.r(1,0,14,1,'545768')+k.r(1,15,14,1,'343644'));
  cut('cage_top',k=>k.r(1,1,14,14,'393846')+k.panel(1,1,14,14,'49495d',0.86,1)+
    k.disk(8,8,2.67,'3e3d4f',8,-23)+k.bolt(8,8,1.14,'757286')+k.gleam(1.9,2.36,6,4.3));
  cut('hourglass',k=>k.band(0,0,8,2,'dfae3c')+k.band(0,14,8,2,'eeaf38')+k.r(3,7,2,2,'b1d1d8')+
    k.r(1,2,1,4,'e2f4ef')+k.r(6,2,1,4,'9cc7d7')+k.r(1,6,6,1,'bad7d8')+
    k.r(1,10,1,4,'e2f4ef')+k.r(6,10,1,4,'9cc7d7')+k.r(1,9,6,1,'bad7d8')+glass(k,10,0,6,6,false)+
    k.repeat(2,i=>k.p([[2.86,4.9+i*8],[3.18,4+i*8],[4.8,2.91+i*8],[4.48,4+i*8]],'eeffff'))+
    k.r(8,8,8,8,'e8ad43')+k.panel(8,8,8,8,'edbd36',0.6,0.72)+k.panel(10,10,4,4,'d59122',0.61,0.44,-31));
  for(const [sand,c] of Object.entries({blaze:'f19a19',glowstone:'eda969',redstone:'ab1718',gunpowder:'555258'})) {
    cut('hourglass_'+sand,k=>k.crop(k.stone(c,14,24),[6,7,4,4],[6,11,1,4]));
  }
  cut('goblet',k=>k.r(0,0,6,6,'82807f')+k.panel(0,0,6,6,'988d8a',0.3,0.6)+k.r(10,0,6,6,'867f7f')+
    k.panel(10,0,6,6,'6f6c6c',0.47,0.85,-30)+k.tube(5,7,6,6,'888081',29)+k.tube(7,13,2,2,'827774',31)+
    k.r(6,15,4,1,'aa9d94'));
  cut('globe_stand',k=>k.r(0,8,6,6,'aa6231')+k.disk(3,11,2.87,'d2884c')+k.band(5,14,6,2,'bc7843')+
    k.tube(7,12,2,2,'79472e',23)+k.band(9,0,7,1,'cb8646')+k.tube(15,1,1,8,'e2ab51',32)+k.band(9,9,7,1,'d7994a'));
  cut('statue_base',k=>k.r(4,4,8,9,'777471')+k.panel(4,4,8,8,'88827f',0.26,0.77)+k.disk(8,8,2.66,'706b69'));
  for(const lower of [false,true]) {
    cut('pedestal_'+(lower?'bottom':'top'),k=>k.crop(k.stone('8f8b8c')+k.panel(1,1,14,14,'949191',0.52,0.87)+
      k.disk(8,8,5.84,lower?'757070':'a39f9c',8,lower?-31:29),[1,1,14,14]));
  }
  for(const face of ['full','side','side_top','side_bottom'])cut('pedestal_'+face,k=>{
    let body=k.repeat(3,i=>k.tube(3+i*3.33333,0,3.33333,16,'8a8687',19));
    if(face==='side_top'||face==='side')body+=k.r(1,0,14,3,'8f8887')+k.band(1,0,14,3,'9d9994');
    if(face==='side_bottom'||face==='side')body+=k.r(1,13,14,3,'746d6d')+k.band(1,13,14,3,'898282');
    return body;
  });
  for(const face of ['side','top','bottom']) {
    cut('cracked_bell_'+face,k=>bell(k,false,face,false));
    (face==='side'?cut:add)('warding_bell_'+face,k=>bell(k,true,face,false));
  }
  cut('warding_bell_side_on',k=>bell(k,true,'side',true));
  for(const gold of [false,true]) {
    const c=gold?'d6962d':'815235';
    cut(gold?'golden_urn':'urn_side',k=>k.tube(5,4,6,2,c,26)+k.tube(4,6,8,10,c,31)+k.band(4,2,8,2,c)+
      k.band(4,6,8,1,k.shade(c,-19))+k.band(4,14,8,1,k.shade(c,-12))+k.spiralAt(8,10,2.19,k.shade(c,20)));
    cut((gold?'golden_':'')+'urn_top',k=>k.repeat(3,i=>k.r(i%2*8,Math.floor(i/2)*8,8,8,c)+
      k.disk(4+i%2*8,4+Math.floor(i/2)*8,3.72,k.shade(c,i===0?-48:i===1?-13:13),8)));
  }
  for(const soul of [false,true]) {
    const c=soul?'521e27':'844833',suffix=soul?'_soul':'';
    add('planter_bottom'+suffix,k=>k.stone(c,8)+k.edge(c,1.3)+k.panel(2,2,12,12,k.shade(c,-13),1,0.57,-19));
    cut('planter_side'+suffix,k=>k.crop(k.stone(c,8)+k.band(0,0,16,5,c)+k.r(2,5,12,1,k.shade(c,-27)),
      [0,0,16,5],[2,5,12,11]));
  }
  for(const name of ['plain','jam','honey','syrup','chocolate'])for(const side of [false,true]) {
    cut('pancake_'+(side?'side':'top')+(name==='plain'?'':'_'+name),k=>pancake(k,name,side));
  }
  cut('pancake_bottom',k=>k.r(2,2,12,12,'b7772b')+k.disk(8,8,5.88,'c2802d',11,-21));
  const cloth=(k,dye)=>k.repeat(6,i=>k.r(2+2*i,9,2,4,dye?'d8d6d2':'9d3327')+
    k.r(3+2*i,9,1,4,dye?'a2a2a2':'ddbea2'));
  cut('lunch_basket_bottom',k=>k.crop(wicker(k),[2,2,12,12]));
  cut('lunch_basket_cloth',k=>cloth(k,true));
  cut('lunch_basket_side',k=>k.band(2,2,12,2,'a98044')+k.tube(7,4,2,5,'956636',23)+
    k.crop(wicker(k),[2,9,12,7])+cloth(k,false));
  cut('lunch_basket_side_overlay',k=>k.band(2,9,12,2,'ac7d43'));
  cut('lunch_basket_top',k=>k.r(2,2,12,12,'926131')+k.panel(2,2,12,12,'784e29',0.26,1,-37));
  for(const open of [true,false])cut('lunch_basket_top_overlay'+(open?'_open':''),k=>k.crop(
    wicker(k)+k.band(2,2,12,1.25,'c59455')+k.band(2,13,12,1,'916030'),
    [2,2,12,12],...(open?[[3,9,10,4]]:[])));
  for(const old of [true,false])add('wicker_fence_side'+(old?'_old':''),k=>wicker(k,old));
  cut('wicker_fence_top',k=>k.tube(7,0,2,16,'a17a48',17)+k.band(0,7,16,2,'a17a48',17));
  const sack=k=>k.tile('textile',{color:'bf9164',fabric:'canvas',depth:9,density:6});
  for(const second of [false,true])cut('sack_bottom'+(second?'2':''),k=>k.crop(sack(k),
    second?[1,1,14,14]:[2,2,12,12]));
  cut('sack_top',k=>k.crop(sack(k),[2,2,12,12])+k.disk(8,8,2.47,'633e26',8,-24));
  cut('sack_closed',k=>k.crop(sack(k)+k.band(5,0,2,6,'724324'),[0,0,12,6]));
  cut('sack_front',k=>k.crop(sack(k)+k.band(5,2,6,1,'70462a')+
    k.p([[4,4],[8,8],[12,4],[8,6.3]],'986f46'),[5,0,6,3],[6,3,4,1],[2,4,12,12]));
  cut('sack_open',k=>k.crop(sack(k)+k.disk(8,8,4.14,'6a411f',9,-23)+k.band(3,13,10,2,'986443'),[3,3,10,12]));
};

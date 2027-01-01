'use strict';

const alloy='4f5d5b',soul='66564d',hardened='434b59',gold='c7bd7b',iron='87898a';
const charcoal='15161b',cold='283334',hot='e85122';

// Perimeter strips and corner caps are sampled separately on the hollow models.
function casing(k,c=alloy) {
  return k.metal(c,{rim:9,corner:5,studs:0,recess:false,depth:17,shine:0.063})+
    k.corners(k.shade(c,18),1.71,0.56);
}

function pocket(k,x,y,w,h,color=charcoal) {
  const lip=Math.min(w/4,h/4,0.48);
  return k.panel(x,y,w,h,'344143',lip,-34)+k.panel(x+lip,y+lip,w-2*lip,h-2*lip,color,lip/2,-14);
}

function lamp(k,x,y,w,h,c) {
  const {panel,gleam,shade,r}=k;
  if(!c)return '';
  return panel(x,y,w,h,c,0.23,38)+r(x+w*0.24,y+h*0.19,w*0.5,h*0.59,shade(c,43),0.53)+
    gleam(x+w*0.16,y+h*0.15,w*0.41,h*0.54,0.57);
}

function housing(k,c,face) {
  const {repeat,blank,trim,bolt,tube,shade}=k;
  const enhanced=c===hardened,cap=shade(c,18),foot=shade(c,-12);
  let body=casing(k,c);
  if(face==='top') {
    body+=repeat(4,i=>k.spin(90*i,8,8,trim(6.93,0.95,2.14,5.67,foot)))+k.socket(8,8,2.27,cap,c)+
      bolt(8,8,0.82,cap);
  } else if(face==='side') {
    const edge=enhanced?gold:c;
    body+=pocket(k,1.85,8.74,12.3,5.22)+repeat(3,i=>trim(2.29,9.13+i*1.61,11.42,1.17,edge,0.38+0.17*i));
  } else if(face==='back') {
    body+=pocket(k,4.21,8.85,7.58,6.34)+blank(4.86,9.48,6.28,5.69,enhanced?iron:c,0.38)+
      k.socket(8,12,2.11,cap,foot)+repeat(2,i=>tube(2.8+9.44*i,9.14,0.76,5.06,enhanced?gold:foot,19)+
        repeat(2,j=>bolt(2.28+11.44*i,10.03+j*2.14,0.46,cap)));
  } else body+=k.repeat(4,i=>k.spin(90*i,8,8,trim(2.71,2.77,9.1,1.11,foot)));
  return body;
}

// Fire remains in its recess. Neither the shared casing nor the grate moves during playback.
function flames(k,x,y,w,h,frame,c) {
  const {p,r,repeat,place,shade}=k;
  const ghost=c==='43a9a6',ember=ghost?'98ece6':'ffb728',light=ghost?'cafaf3':'ffe04a';
  const tongues=repeat(4,i=>{
    const u=i*3.6+0.81;
    const peak=5.87+4.6*Math.sin(i*2.23+frame*1.39);
    const lean=0.77*Math.cos(i*2.47+frame);
    const tongue=[[u-0.75,16],[u-0.21,12.18],[u-0.57,peak+3.36],[u+0.72,peak+5.26],[u+0.56,peak+2.84],
      [u+2.31+lean,peak],[u+1.91,peak+3.29],[u+2.82,peak+2.18],[u+3.53,12.63],[u+4.08,16]];
    return p(tongue,c)+p([[u-0.29,16],[u+0.89,12.71],[u+0.63,peak*0.56+6.32],[u+1.71,peak*0.56+7.52],
      [u+2.43,peak*0.67+4.21],[u+2.27,12.72],[u+3.67,16]],ember)+
      p([[u+0.62,16],[u+1.08,13.25],[u+1.92,13.82],[u+2.65,11.27],[u+2.91,16]],light);
  });
  const ash=repeat(5,i=>k.move(1.47+3.17*i,11.54+0.54*Math.sin(frame+2*i),
    p([[-1.38,1.16],[0.29,0],[1.74,1.36],[1.2,3.92],[-0.97,3.27]],shade(c,-87))+
    p([[-1.38,1.16],[0.29,0],[1.74,1.36],[0.47,1.75]],c)));
  return place(x,y,w,h,r(0,0,16,16,c,0.24)+tongues+ash);
}

function furnace(k,id,on,i) {
  const smelter=id==='alloy_smelter',spirit=id==='soul_engine',c=spirit?soul:alloy;
  let body=casing(k,c);
  if(smelter) {
    for(const x of [1.73,6.04,10.35]) {
      body+=pocket(k,x,3.06,3.92,4.51);
      if(on)body+=flames(k,x+0.51,3.59,2.9,3.39,i+x,'e37814');
    }
    body+=pocket(k,4.11,8.78,7.78,5.55)+(on?flames(k,4.62,9.42,6.76,4.31,i,hot):'')+
      k.repeat(2,j=>k.tube(2.24+j*10.66,8.93,0.86,4.22,'415052',17));
  } else {
    const flame=spirit?'43a9a6':hot;
    body+=pocket(k,2.53,2.5,10.94,5.06)+pocket(k,2.57,9,10.86,5.24);
    if(on)body+=flames(k,3.09,3.02,9.82,3.92,i,flame)+flames(k,3.11,9.6,9.78,4.07,2+i,flame);
    body+=k.repeat(4,j=>k.tube(4.57+j*2.03,9,0.78,5.19,c,22));
  }
  return body;
}

function crafter(k,face,on,i) {
  const body=casing(k);
  if(face==='top')return body+pocket(k,3.19,3.02,9.62,9.96)+k.repeat(9,j=>
    k.blank(3.7+j%3*2.99,3.6+Math.floor(j/3)*3.01,2.65,2.66,'404d4e',0.34,-22));
  if(face==='side')return body+k.trim(7,1,2,14,'384344')+k.repeat(2,j=>
    k.tube(2.84+j*1.86,5.56,1.2,4.85,'98afa8',21)+pocket(k,9.56,5.7+j*2.38,4.42,2.12));
  const track=k.repeat(6,j=>{
    const x=j*3.05+i*3.05/3-2.08;
    return k.p([[x,6.22],[x+2.01,6.22],[x+2.82,8.77],[x+2.07,10.19],[x+0.34,10.19],[x+0.98,8.71]],iron)+
      k.p([[x+0.98,8.71],[x+2.82,8.77],[x+2.07,10.19],[x+0.34,10.19]],'565560')+
      k.p([[x,6.22],[x+0.52,6.22],[x+1.6,8.48],[x+0.98,8.71]],'acaca8');
  });
  return body+pocket(k,1.82,5.1,12.36,5.88)+k.crop(track,[2.36,5.89,11.28,4.34])+
    k.socket(8,12.62,1,'526262',on?'63ddcb':cold);
}

function filter(k,id,on) {
  const splicer=id==='slice_and_splice',binder=id==='soul_binder',crusher=id==='sag_mill';
  const columns=binder||splicer;
  const widths=crusher?[9.7,8,6.71]:[8.75,8.75,8.75];
  const gap=0.14;
  let body=casing(k,columns?soul:alloy);
  for(let j=0;j<3;j++) {
    const w=columns?[2.9,2,2.9][j]:widths[j];
    const x=columns?[3.27,7,9.83][j]:8-w/2;
    const y=columns?4.21:3.19+j*3.29;
    const h=columns?7.58:3.02;
    body+=pocket(k,x-gap,y-gap,w+2*gap,h+2*gap);
    if(on)body+=columns?lamp(k,x+0.26,6.79,w-0.52,2.42,'70c9df'):
      lamp(k,x+1.46,y+0.41,w-2.92,h-0.82,'76d8df');
  }
  if(splicer)body+=k.p([[3.48,5.02],[5.96,6.64],[3.48,6.15]],iron)+
    k.p([[12.54,11.12],[10.1,9.42],[12.54,9.88]],iron);
  if(binder)body+=k.socket(8,3.09,1.09,'a78f66',on?'80ecff':'3b6964');
  if(id==='painting_machine')body+=k.repeat(3,j=>k.disk(6.47+j*1.53,13.97,0.47,
    ['a96452','c7aa5b','59899e'][j],6));
  return body;
}

function hopper(k,id,on) {
  const count=id==='drain'?2:3;
  return casing(k)+k.repeat(count*2,i=>pocket(k,6.57+(i%count-(count-1)/2)*3.95,i<count?2.71:6.77,2.86,3.77))+
    pocket(k,2.54,11.3,10.92,3.08)+lamp(k,3.04,11.77,9.92,2.14,on?'c61e18':cold);
}

function induction(k,on) {
  return casing(k)+k.repeat(2,i=>pocket(k,3.16+6.33*i,4.21,3.35,7.58)+
    lamp(k,3.67+6.33*i,4.73,2.33,6.54,on?'82d4e3':cold));
}

function spawner(k,on) {
  return k.tube(0,1,2,14,'34292d',14)+k.trim(2,0,14,5,soul)+
    k.repeat(2,i=>k.socket(i*2.71+3.84,2.01,1.2,'73655f',on?'ed3722':'2c2224'));
}

function tank(k,c) {
  const {r,tube,trim,bolt,shade,repeat,spin}=k;
  const edge=shade(c,-29);
  return repeat(4,i=>spin(i*90,8,8,r(0,0,16,1,edge)+r(0,0.25,16,0.51,c)))+
    repeat(3,i=>tube(2+5*i,1,2,14,c,27))+
    repeat(2,i=>spin(i*180,8,8,trim(4,2,3,2,c,0.42)+r(1,7,1,2,c)+bolt(3,8,0.6,shade(c,26))+
      bolt(8,3,0.55,shade(c,26))));
}

function vat(k,face) {
  let body=casing(k)+k.tube(6.59,0,2.82,16,'243232',19)+
    k.repeat(2,i=>k.tube(0.9+i*8.34,1,5.86,14,alloy,17));
  if(face==='top')return body+k.repeat(2,i=>pocket(k,2.46+i*8.57,2.23,2.51,11.54)+
    k.trim(6.54,5.69+i*3.8,2.89,1.03,iron));
  return body+k.trim(0,12.2,16,2.73,alloy)+k.repeat(2,i=>k.bolt(3.51+i*8.98,3,0.51,iron)+
    (face==='front'?k.socket(3.51+i*8.98,10.19,1.38,alloy,cold):k.bolt(3.51+i*8.98,10.19,0.51,iron)));
}

function collector(k,color,cell) {
  return k.fill(color)+k.repeat(16,i=>k.panel(0.28+3.93*(i%4),0.28+3.93*Math.floor(i/4),3.65,3.65,cell,0.31,15))+
    k.gleam(0.92,1.04,4.27,3.39,0.32)+k.gleam(4.12,4.51,5.16,4.14,0.23)+k.gleam(10.63,8.93,3.71,2.48,0.43);
}

module.exports=({add,cut})=>{
  for(const [name,c] of [['machine',alloy],['soul_machine',soul],['enhanced_machine',hardened]]) {
    for(const face of ['top','side','bottom','back'])add(name+'_'+face,k=>housing(k,c,face));
  }
  const double=(name,draw,anim=null)=>add(name,draw,'opaque',32,anim);
  for(const on of [false,true]) {
    const tail=on?'_front_active':'_front';
    const switcher=[2,{frametime:4,frames:[0,1]}];
    for(const id of ['soul_engine','stirling_generator'])double(id+tail,(k,i)=>furnace(k,id,on,i),on?switcher:null);
    add('alloy_smelter'+tail,(k,i)=>furnace(k,'alloy_smelter',on,i),'opaque',16,
      on?[6,{frametime:2,frames:[0,1,2,3,2,1]}]:null);
    double('crafter'+tail,(k,i=0)=>crafter(k,'front',on,i),on?[3,{frametime:5,frames:[0,1,2]}]:null);
    for(const id of ['painting_machine','slice_and_splice','sag_mill','soul_binder'])add(id+tail,k=>filter(k,id,on));
    for(const id of ['impulse_hopper','drain'])double(id+tail,k=>hopper(k,id,on));
    double('wireless_charger'+tail,k=>induction(k,on));
    cut('powered_spawner'+tail,k=>spawner(k,on));
  }
  double('wired_charger_front',k=>casing(k)+k.repeat(3,i=>pocket(k,1.97,3.06+i*3.37,7.94,3.18))+
    pocket(k,10.8,3,3.24,10.06)+lamp(k,11.38,3.6,2.08,8.86,'985ab4'));
  double('farming_station_side',k=>casing(k,soul)+k.trim(0,0,16,3,'413937')+
    k.repeat(2,i=>pocket(k,3.15,10.09+i*2.09,9.7,1.64,'403734')));
  for(const face of ['top','side'])double('crafter_'+face,k=>crafter(k,face));
  for(const face of ['top','front','back'])add('vat_'+face,k=>vat(k,face));
  for(const [id,c] of [['fluid_tank','89928e'],['pressurized_fluid_tank','464b53']])cut(id,k=>tank(k,c));
  for(const [name,edge,cell] of [['energetic','ffbc59','ed7d3b'],['pulsating','348869','206854'],
    ['vibrant','399ca2','1d6978']]) {
    double(name+'_top',k=>collector(k,edge,cell));
    add(name+'_side',k=>k.tube(0,0,16,16,k.shade(alloy,-24),7));
  }
  double('creative_power',k=>casing(k,'913238')+k.socket(8,8,3.36,'bd4445','e65e3b'));
  double('creative_capacitor_bank',k=>casing(k,'9f3434'));
  cut('niard_front',k=>k.hole(casing(k)+k.blank(4.93,10.07,6.14,5.89,iron)+k.bolt(8,13,0.53,'aca5a3'),
    ...[6,8.5].flatMap(x=>[[x,11,1.5,1.5],[x,13.5,1.5,1.5]])),32);
  cut('hollow_core_frame',k=>k.hole(casing(k),[5,5,6,6]),32);
  cut('hollow_core_frame_inner',k=>k.hole(k.blank(0,0,16,16,cold,0.31,-15),[5.5,5.5,5,5]),32);
  add('travel_anchor_backdrop',k=>k.fill('fffcf7')+k.repeat(5,i=>
    k.panel(1+i,1+i,14-2*i,14-2*i,k.shade('dededa',-24*i),0.54,-18)));
  add('dialing_device_button',k=>casing(k,'534b41')+k.socket(8,8,6.01,iron,'1c4854')+k.bauble(8,8,3.47,'258091'));
  add('enchanter',k=>k.fill('e5dfce')+k.repeat(2,i=>k.tube(8*i,1,8,15,'f0eadc',13)+
    k.repeat(4,j=>k.r(1+i*8,3.41+j*2.18,j===3?3.47:5.46,0.31,'cbc3b5'))));
  cut('dish1',k=>k.disk(8,8,7.08,'b3b4b3',11)+k.disk(8,8,5.89,'a0a1a6',10,-32)+k.socket(8,8,2.1,iron,'713791'),32);
  cut('dish2',k=>k.disk(8,8,5.79,iron,9)+k.socket(8,8,3.96,'a0a1a3','4d4a51')+
    k.r(0,0,5,2,charcoal)+k.r(0,2,2,1,charcoal),32);
};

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
    // Emboss the same low relief eye in all three alloys, above the ventilation louvres.
    const badge=enhanced?gold:c===soul?'917254':'71827d';
    body+=k.casting([[1.81,4.5],[5.6,2.72],[10.34,2.72],[14.18,4.5],[10.87,7.23],[5.26,7.23]],
      cap,0.79,foot,-26)+k.disk(8,4.94,2.02,badge,6,30)+k.disk(8,4.94,1.4,foot,6,-25)+
      k.p([[7.94,3.76],[8.7,4.77],[8.12,6.09],[7.32,4.97]],badge)+
      repeat(2,i=>trim(3.97+i*6.37,4.56,1.69,0.68,badge));
    body+=pocket(k,1.85,8.74,12.3,5.22)+repeat(3,i=>trim(2.29,9.13+i*1.61,11.42,1.17,edge,0.38+0.17*i));
  } else if(face==='back') {
    const metal=enhanced?gold:c===soul?'977454':'787f7e';
    body+=k.pipe('M2.94 9.53V5.31L4.65 3.63H11.35L13.06 5.31V9.53',metal,0.91)+
      k.blank(5.51,2.73,4.98,1.86,foot,0.35)+repeat(2,j=>bolt(6.42+3.16*j,3.64,0.48,cap))+
      repeat(3,j=>trim(5.82+j*1.76,5.99,0.85,2.85,metal));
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

const brass='b58a50',copper='aa5b36',pewter='949b98',ink='201e28';

function furnace(k,id,on,i=0) {
  const {casting,pipe,wheel,trim,bolt,repeat,p,tube}=k;
  if(id==='alloy_smelter') {
    const hood=casting([[1,4],[3.6,1.8],[12.4,1.8],[15,4],[15,8.3],[1,8.3]],'796052',0.84,'483433');
    let body=casing(k)+hood;
    for(const x of [2.3,6.39,10.48]) {
      body+=pocket(k,x,3.23,3.22,4.28);
      if(on)body+=flames(k,x+0.48,3.72,2.26,3.3,i+x,'e37814');
      if(!on)body+=p([[x+0.59,6.54],[x+1,5.66],[x+2.15,5.62],[x+2.68,6.52]],'694638');
      body+=trim(x-0.24,7.1,3.7,0.63,'ae754d');
    }
    const pot=[[2.7,8.42],[13.3,8.42],[11.72,13.18],[9.6,14.64],[6.4,14.64],[4.28,13.18]];
    return body+casting(pot,'937663',0.78,ink)+
      (on?k.crop(flames(k,4,8.99,8,4.9,i,hot),k.outline(pot.map(([x,y])=>[8+(x-8)*0.77,11.5+(y-11.5)*0.77]))):'')+
      trim(2.41,8.02,11.18,1.06,pewter)+repeat(2,j=>bolt(2.52+j*10.96,10.22,0.82,brass));
  }
  if(id==='soul_engine') {
    const aura=on?'65eae0':'397872';
    const ribs=repeat(2,j=>k.move(j*16,0,k.scale(j?-1:1,1,
      casting([[1.3,4.1],[4.76,5.9],[6.7,11.9],[4.5,13.8],[2.4,10.2]],'9c886e',0.68,'62514a')+
      pipe('M2.3 6L3.5 8.6L4.7 9.1L5.1 11.7',aura,0.5))));
    const gate=casting([[3.1,5.7],[8,1.03],[12.9,5.7],[12,12],[8,15],[4,12]],'86705a',0.84,ink);
    return casing(k,soul)+gate+(on?flames(k,4.9,3.7,6.2,8.7,i,'43a9a6'):'')+ribs+
      p([[5,6.3],[7.3,7.5],[8,6.9],[8.7,7.5],[11,6.3],[10.2,9.5],[9.1,10],[8.65,11.5],
        [7.35,11.5],[6.9,10],[5.8,9.5]],on?'bdfaf3':'77a69c')+
      p([[8,6.9],[8,11.5],[8.65,11.5],[9.1,10],[10.2,9.5],[11,6.3],[8.7,7.5]],on?'76d1ca':'548783')+
      p([[5,6.3],[7.3,7.5],[8,6.9],[7.28,7.94],[5.38,7.48]],'d1f6df',0.76)+
      p([[5.95,7.8],[7.5,8.49],[7.1,9.36],[6.2,9.1]],ink)+p([[10,7.8],[8.5,8.49],[8.9,9.36],[9.8,9.1]],ink)+
      repeat(3,j=>tube(6.21+1.49*j,11.56,0.6,2.24,'8d7965',34))+k.bauble(8,2.86,0.86,aura,on);
  }
  const angle=144-i*55;
  const flywheel=wheel(6.25,6.44,4.37,angle,brass);
  const pinX=6.25+2.37*Math.sin(angle*Math.PI/180);
  const pinY=6.44-2.37*Math.cos(angle*Math.PI/180);
  const piston=pinX+Math.sqrt(5.43**2-(pinY-7.41)**2);
  return casing(k)+pipe('M4 11V3.7L6 1.8H11.5L12.8 3.4V11.5',copper,1.3)+
    pocket(k,2.05,10.1,11.9,4.48)+(on?flames(k,2.58,10.65,10.84,3.37,i,hot):'')+
    repeat(5,j=>tube(3.73+j*2,10.53,0.67,3.68,'67686a',36))+
    tube(11.36,3.23,2.68,6.84,'815441',39)+repeat(4,j=>trim(10.92,3.63+j*1.52,3.56,0.77,copper))+
    flywheel+trim(piston,7.02,14.23-piston,0.78,'85827c')+
    pipe('M'+pinX+' '+pinY+'L'+piston+' 7.41',pewter,0.91)+bolt(pinX,pinY,0.64,'ded3b1');
}

function crafter(k,face,on,i=0) {
  const {repeat,trim,bolt,blank}=k;
  const body=casing(k);
  if(face==='top')return body+pocket(k,3.19,3.02,9.62,9.96)+repeat(9,j=>
    blank(3.7+j%3*2.99,3.6+Math.floor(j/3)*3.01,2.65,2.66,'404d4e',0.34,-22));
  if(face==='side')return body+trim(7,1,2,14,'384344')+repeat(2,j=>
    k.tube(2.84+j*1.86,5.56,1.2,4.85,copper,28)+pocket(k,9.56,5.7+j*2.38,4.42,2.12)+
    trim(2.25,4.75+j*5.28,4.17,1.13,pewter));
  const track=repeat(6,j=>{
    const x=j*3.05+i*3.05/3-2.08;
    return k.p([[x,8.4],[x+2.01,8.4],[x+2.82,9.95],[x+2.07,11.28],[x+0.34,11.28],[x+0.98,9.95]],pewter)+
      k.p([[x+0.98,9.95],[x+2.82,9.95],[x+2.07,11.28],[x+0.34,11.28]],'565560');
  });
  return body+pocket(k,1.62,7.55,12.76,4.4)+k.crop(track,[2.18,8.35,11.64,2.94])+
    repeat(2,j=>k.tube(3.4+7.75*j,2.03,1.47,5.24,pewter,44))+
    blank(5.19,0.98,5.62,5.57,'593d2d',0.56)+repeat(9,j=>
      blank(5.86+j%3*1.46,1.64+Math.floor(j/3)*1.45,1.32,1.31,j===4&&on?'6bedd2':'ce9b61',0.19))+
    trim(2.91,6.52+(i===1?0.85:0),10.18,1.24,brass)+trim(2.12,11.65,11.76,1.25,'828581')+
    repeat(2,j=>bolt(3+j*10,12.24,0.57,'bcb599'))+lamp(k,6.33,13.35,3.34,1.11,on?'56dbce':cold);
}

function paint(k,on) {
  const {p,repeat,trim,lens,spin,blank}=k;
  const cans=repeat(3,i=>{
    const x=2.55+3.78*i,c=['c74649','e6ae38','439ec5'][i];
    return lens(x,2.47,3.35,5.9,c,[0.83,0.63,0.94][i])+trim(x-0.1,2.02,3.55,0.92,pewter)+
      trim(x+0.37,7.98,2.59,0.81,'625155')+p([[x+1,8.62],[x+2.2,8.62],[x+1.65,9.57]],c);
  });
  const roller=spin(-6,8,11.33,blank(2.38,10,11.2,3.47,'94775a')+
    repeat(3,i=>k.r(3.04+i*3.31,10.44,3.31,2.54,['c95555','e8b941','53abba'][i]))+
    k.r(3.13,10.62,9.71,0.54,'ffefd9',0.38)+trim(2.05,10.49,0.87,2.47,iron)+trim(13,10.49,0.87,2.47,iron));
  return casing(k)+pocket(k,1.59,3.09,12.82,10.87)+cans+
    (on?repeat(3,i=>k.r(3.83+i*3.78,9,0.67,2.52,['c74649','e6ae38','439ec5'][i])):'')+
    roller+lamp(k,6,14,4,0.95,on?'75f4eb':cold);
}

function mill(k,on) {
  const {casting,repeat,trim,spin,disk,p,bolt}=k;
  const drum=disk(8,8.26,5.34,'272530',12,47)+repeat(10,i=>spin(i*36+(on?16:0),8,8.26,
    p([[6.95,4.77],[7.27,2.65],[9.53,2.81],[8.58,4.69]],'a6a39a')+
    p([[7.27,2.65],[9.53,2.81],[8.64,3.42],[7.21,3.45]],'d9d6bf')))+
    disk(8,8.26,3.99,'676267',10,41)+disk(8,8.26,3.11,'322f37',10,-35)+
    repeat(5,j=>spin(j*72,8,8.26,bolt(8,5.85,0.56,'a69d8e')))+
    k.socket(8,8.26,1.78,brass,on?'65ecfa':'57483f');
  return casing(k)+casting([[1.83,2.16],[14.17,2.16],[11.4,6.12],[4.6,6.12]],'a47949',0.73,ink)+
    drum+trim(3.31,12.57,9.38,1.79,'877469')+pocket(k,4.34,13.02,7.32,1.29);
}

function binder(k,on) {
  const {p,pipe,repeat,spin,casting,bauble}=k;
  const light=on?'59ecfd':'538d9e';
  let body=casing(k,soul)+casting([[8,0.87],[13.67,7.69],[8,15.3],[2.33,7.69]],brass,0.82,'292332');
  body+=repeat(2,j=>spin(180*j,8,8,pipe('M2 4.5L2.75 8L5.16 10.4L6.25 10',brass,1.32)+
    k.bauble(2,4.39,0.97,light,on)+
    p([[2.54,6.4],[4.94,7.91],[2.86,8.66]],'dbc798')+
    p([[8,2.45],[9.2,4.42],[8,5.6],[6.8,4.42]],light)));
  return body+spin(45,8,8,k.blank(5.65,5.65,4.7,4.7,'9a854f',0.46))+
    bauble(8,8,2.31,light,on)+p([[7.55,6.56],[8.68,7.78],[7.82,9.61],[7.31,8.56]],'e0ffff');
}

function splice(k,on) {
  const {p,spin,bolt,repeat,lens,trim}=k;
  const blade=spin(on?19:0,8,9.22,
    p([[6.94,9.31],[2.35,3.26],[4.51,3.85],[9.16,8.92]],'c0c1bd')+
    p([[2.35,3.26],[7.56,7.27],[9.16,8.92],[4.51,3.85]],'777c82')+
    k.pipe('M8 9.22L10.49 12.31',copper,0.94)+k.socket(10.67,12.42,1.26,copper,ink));
  return casing(k,soul)+pocket(k,3.2,2.09,9.6,11.88)+lens(6.45,2.5,3.1,10.77,on?'92ee92':'558166',0.78)+
    repeat(2,j=>trim(6.25,2.15+j*10.36,3.5,0.91,brass))+
    blade+k.move(16,0,k.scale(-1,1,blade))+bolt(8,9.22,1.08,'c1996e');
}

function hopper(k,id,on) {
  const {casting,repeat,lens,trim,pipe}=k;
  const chute=casting([[1.3,3.1],[14.7,3.1],[13.9,7.5],[9.85,10.7],[6.15,10.7],[2.1,7.5]],'858b85',0.8,ink);
  let body=casing(k);
  if(id==='drain') {
    body+=pipe('M2.5 9.4V4.71L5.1 2.34H11L13.5 4.71V9.4',copper,1.46)+
      k.disk(8,6.6,4.98,'718684',10,44)+k.disk(8,6.6,4.08,'193440',10,-32)+
      k.p([[4.06,6],[6,5.54],[10,6.6],[11.8,5.3],[11,9],[8,10.4],[5,9]],on?'41c3d6':'357793')+
      repeat(4,j=>k.tube(5.08+j*1.73,3.65,0.67,6,'8c928f',39))+
      k.disk(8,6.6,0.91,brass,6,31);
  } else {
    body+=chute+repeat(3,j=>k.tube(4.09+j*3.31,3.46,1.15,4.69,'97724a',29))+
      trim(1.66,2.59,12.68,1.09,brass)+
      k.p([[5.2,7.12],[8,8.17],[10.8,7.12],[8,10.23]],on?'ffd46c':'a87f50');
  }
  return body+pocket(k,2.54,11.3,10.92,3.08)+repeat(5,j=>lens(3.04+2.03*j,11.77,1.79,2.14,on?'e53720':'663333'));
}

function induction(k,on) {
  const {repeat,trim,tube,pen,bauble}=k;
  const color=on?'7df5fc':'657a91';
  return casing(k)+pocket(k,2.41,2.45,11.18,10.9)+repeat(2,j=>{
    const x=4.23+j*7.54;
    return tube(x-0.59,3.66,1.18,8.64,'869699',27)+repeat(5,i=>trim(x-1.38,5+i*1.31,2.76,1,copper))+
      bauble(x,3.84,1.19,color,on)+trim(x-1.62,11.85,3.24,1.15,pewter);
  })+repeat(2,j=>pen('M'+(6.96-j*0.47)+' '+(6-j*1.34)+'Q8 '+(4.95-j*1.81)+' '+(9.04+j*0.47)+' '+(6-j*1.34),
    color,0.39))+k.p([[8.23,6.47],[6.34,9.57],[8,9.16],[7.36,11.68],[9.78,8.04],[8.39,8.4]],on?'fffcc4':'c6a46c');
}

function charger(k) {
  const {repeat,trim,lens,pipe}=k;
  return casing(k)+pipe('M3 4V2.21H12.5V4',copper,0.81)+repeat(3,j=>
    pocket(k,1.75,3.18+j*3.34,7.64,3.17)+repeat(3,i=>trim(3.23+1.92*i,3.62+j*3.34,0.83,1.43,brass)))+
    lens(10.3,2.71,3.66,10.9,'ac59ca',0.79)+repeat(2,j=>trim(10.08,2.48+10.12*j,4.08,0.93,pewter))+
    k.p([[12.4,5],[10.78,8.35],[12.13,8.1],[11.55,10.82],[13.64,7.1],[12.18,7.54]],'fff2b9');
}

function spawner(k,on) {
  return k.tube(0,1,2,14,'59494a',34)+k.trim(2,0,14,5,soul)+
    k.trim(2,4,14,1,'a88055')+k.repeat(3,i=>k.p([[9.8+1.8*i,2.42],[10.54+1.8*i,0.58],
      [11.21+1.8*i,0.58],[10.6+1.8*i,2.42]],'30202a'))+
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
  if(face==='front')body+=k.repeat(2,j=>{
    const x=1.29+j*8.58;
    return k.trim(x-0.3,2.07,5.71,1.23,copper)+k.lens(x+1.42,3.16,2.22,5.19,j?'457579':'9e6c38')+
      k.trim(x-0.3,8.08,5.71,0.93,copper)+k.pipe('M'+(x+2.53)+' 2V1.28H8V5.24',brass,0.76);
  });
  return body+k.trim(0,12.2,16,2.73,alloy)+k.repeat(2,i=>k.bolt(3.51+i*8.98,3,0.51,iron)+
    (face==='front'?k.socket(3.51+i*8.98,10.19,1.38,alloy,cold):k.bolt(3.51+i*8.98,10.19,0.51,iron)));
}

function farm(k) {
  const {pipe,trim,p,repeat,bolt}=k;
  const leaf=[[0,0],[0.57,-2.18],[2.34,-3.35],[4.13,-3.37],[3.11,-1.32],[1.64,-0.49]];
  return casing(k,soul)+trim(0,0,16,2.37,'413937')+
    pocket(k,3.21,2.46,9.58,7.05,'352e29')+pipe('M8 9V6.51L7.14 4.79','8b9b47',0.68)+
    k.move(8,7.36,p(leaf,'6a923d')+p([[0,0],[0.57,-2.18],[4.13,-3.37]],'c7d462'))+
    k.move(7.79,6.13,k.scale(-0.86,0.87,p(leaf,'859944')+p([[0,0],[0.57,-2.18],[4.13,-3.37]],'dae684')))+
    repeat(2,i=>bolt(2.16+11.68*i,5.8,0.71,brass)+pocket(k,3.15,10.09+i*2.09,9.7,1.64,'362729')+
      trim(3.48,10.45+i*2.09,9.04,0.64,'866347'));
}

function outlet(k) {
  const {pipe,trim,disk,bolt,repeat,spin}=k;
  return k.hole(casing(k)+pipe('M3 3V5L5 7H11L13 5V3',copper,1.46)+
    repeat(2,i=>trim(2+i*10,2.78,2,0.96,pewter))+k.tube(6.91,6.79,2.18,4.21,copper,42)+
    disk(8,5.26,3.19,'633332',10,44)+disk(8,5.26,2.42,'25252e',10,-27)+
    repeat(3,i=>spin(i*120,8,5.26,trim(7.56,2.46,0.88,2.89,'bc5040')))+bolt(8,5.26,1,'beb3a2')+
    k.blank(4.93,10.07,6.14,5.89,iron)+bolt(8,13,0.53,'aca5a3'),
    ...[6,8.5].flatMap(x=>[[x,11,1.5,1.5],[x,13.5,1.5,1.5]]));
}

function collector(k,color,cell) {
  return k.fill(color)+k.repeat(16,i=>k.panel(0.28+3.93*(i%4),0.28+3.93*Math.floor(i/4),3.65,3.65,cell,0.31,15))+
    k.gleam(0.92,1.04,4.27,3.39,0.32)+k.gleam(4.12,4.51,5.16,4.14,0.23)+k.gleam(10.63,8.93,3.71,2.48,0.43);
}

module.exports=recipes=>{
  const instrument=draw=>(k,...args)=>draw({...k,...k.use('composition/instrument')(k)},...args);
  const add=(name,draw,...args)=>recipes.add(name,instrument(draw),...args);
  const cut=(name,draw,...args)=>recipes.cut(name,instrument(draw),...args);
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
    for(const [id,draw] of Object.entries({painting_machine:paint,slice_and_splice:splice,sag_mill:mill,
      soul_binder:binder}))add(id+tail,k=>draw(k,on));
    for(const id of ['impulse_hopper','drain'])double(id+tail,k=>hopper(k,id,on));
    double('wireless_charger'+tail,k=>induction(k,on));
    cut('powered_spawner'+tail,k=>spawner(k,on));
  }
  double('wired_charger_front',charger);
  double('farming_station_side',farm);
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
  cut('niard_front',outlet,32);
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

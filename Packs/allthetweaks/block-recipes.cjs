'use strict';

const gold='ecac32';
function ingot(k) {
  return k.tile('panel',{color:gold,rim:11,corner:14,depth:38,studs:0,shine:0.12,chipping:0.37})+
    k.repeat(4,i=>k.spin(90*i,8,8,k.p([[1.38,3.51],[3.61,1.39],[6.49,1.39],[3.55,1.88]],'ffe16a')));
}

function pulse(k,greg,i) {
  // Stock playback grows to the bright final frame and immediately resets to the small glint.
  const step=greg?(i+10)%11:i;
  const radius=0.94+step*0.59;
  const x=8,y=8.57;
  const star=k.star(x,y,radius,greg?'39506d':'ffce3d');
  let body=ingot(k)+k.move(0.19,0.32,k.star(x,y,radius+0.38,greg?'242335':'bb6a20'))+star;
  if(greg) {
    body+=k.disk(x,y,radius*0.42,'248e9d',7,36)+k.disk(x,y,radius*0.31,'48d7d3',7,42);
    if(step>=8) {
      const glyph='M1.31 -0.48L0.49 -1.4H-0.93L-1.49 -0.56V0.73L-0.51 1.36H0.99L1.43 0.2H0.08';
      body+=k.move(x,y,k.scale(radius/6,radius/6,k.pen(glyph,step===10?'f9d050':'1b5666',0.58)));
    }
  } else {
    body+=k.p([[8,y-radius],[8.08,y],[8-radius*0.22,y-radius*0.35]],'fff7a1');
  }
  return body+k.star(2.25+i*1.03,3.87+0.64*Math.cos(i*0.73),0.28+step*0.074,'fffbb5',4,0.23);
}

function pearl(k) {
  const gem=(x,y,r)=>k.disk(x,y,r,'10333b',8,16)+k.disk(x,y,r*0.88,'238578',8,31)+
    k.disk(x-0.22,y-0.18,r*0.67,'2e998a',8,20)+
    k.p([[x-r*0.55,y],[x-r*0.34,y-r*0.47],[x+r*0.08,y-r*0.55],[x-r*0.27,y-r*0.04]],'79e4c7',0.79);
  return k.fill('112932')+k.repeat(4,i=>gem(4+i%2*8,4+Math.floor(i/2)*8,4.17))+
    gem(8,8,3.04);
}

function nether(k) {
  return k.tile('panel',{color:'d5eff2',rim:9,depth:22,corner:14,shine:0.21,studs:0})+
    k.repeat(4,i=>k.spin(90*i,8,8,k.p([[1.64,4.11],[4,1.71],[8,2.08],[5.36,5.18],[2,8]],
      ['becef2','baf6f7','dcfddc','ffe2f1'][i],0.72)))+
    k.star(8,8,5.94,'d8f8f6',4,0.08)+k.gleam(2.5,1.97,7.9,10.26,0.44);
}

function trophy(k) {
  const {r,bevel,gleam,star,repeat}=k;
  // Top band is the handles and base. The cup front is mirrored on the opposite face.
  const handles=r(0,0,5,4,gold)+bevel(0,1,5,2,0,0.24,'f4b231',43)+r(0,3,5,1,'bb681c')+
    bevel(5,0,1,2,0,0.19,'d78b1b')+gleam(5.13,0.17,0.58,1.16);
  const foot=repeat(2,i=>bevel(6,i,2,1,0,0.2,'db9128',40))+r(14,0,2,4,gold)+r(14,2,2,2,'bf7023');
  const stem=r(5,2,3,1.5,'ce791d')+repeat(3,i=>k.tube(5+i,2,1,1.5,'e29321',48));
  const cup=repeat(3,i=>k.move(3*i,4,
    bevel(0,0,3,3,0,0.28,'e59a24',44)+r(0,0,3,0.39,'ffde63')+r(0,0.39,3,0.17,'a75c1c')+
    gleam(0.32,0.59,1.73,1.96,0.24)+(i?'':star(1.5,1.61,1.01,'ffe474'))));
  const lip=bevel(8,0,3,3,0,0.25,gold,34)+bevel(8.38,0.38,2.24,2.24,0.1,0.24,'80371e',-30)+
    bevel(11,0,3,3,0,0.21,'c47422');
  const body=handles+foot+stem+cup+lip;
  return k.atlas(k.scale(2,2,k.compose({body,mask:k.box(0.5,1.5,4,1),reverse:true})),32);
}

module.exports=['atm_star_block','greg_star_block','ender_pearl_block','nether_star_block','trophy_atm'].map(name=>({
  key:'block/'+name,alpha:name==='trophy_atm'?'cutout':'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(name==='trophy_atm')return trophy(k);
    if(name==='ender_pearl_block')return k.atlas(pearl(k));
    if(name==='nether_star_block')return k.atlas(nether(k));
    return k.animate(11,{frametime:2},i=>pulse(k,name==='greg_star_block',i));
  }
}));

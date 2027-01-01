'use strict';
const wiring=require('./winding.cjs');

function cake(ctx,honey,part) {
  const {rectangle,polygon,shade,bevel,disk,spiral}=wiring(ctx);
  const glaze=honey?'ec9b13':'653134',cream=honey?'ffd14c':'ad5d59';
  const base=honey?'8d4723':'763724';
  if(part==='bottom') {
    return rectangle(8,8,112,112,shade(base,-42))+bevel(13,12,102,103,8,7,shade(base,-27),13);
  }
  if(part==='top') {
    let body=rectangle(8,8,112,112,glaze)+bevel(10,10,108,108,13,8,glaze,21)+
      spiral(65,62,52,47,2.1,9,shade(glaze,-18))+spiral(64,59,51,45,2.1,9,shade(glaze,14));
    for(const [x,y,r]of [[41,31,8],[93,40,11],[39,90,10],[83,96,6],[64,63,16]]) {
      const fruit=honey?'e58a0f':'c41d29';
      body+=disk(x-2,y+4,r,shade(glaze,-32),5,18)+disk(x,y,r,fruit,honey?6:5,40)+
        polygon([[x-r/2,y-r/3],[x-r/4,y-r*0.7],[x+r/4,y-r/2],[x,y-r/5]],honey?'fff6a3':'ffb8a7');
    }
    return body;
  }
  const inside=part==='inner';
  let body=rectangle(8,64,112,64,inside?shade(base,22):base);
  if(inside) {
    for(const y of [94,110]) {
      body+=polygon([[8,y],[39,y-2],[75,y+2],[120,y],[120,y+6],[55,y+7],[8,y+6]],cream);
    }
  } else {
    body+=polygon([[8,64],[23,64],[26,99],[18,119],[77,117],[120,101],[120,128],[8,128]],shade(base,-16));
  }
  const drips=[[8,64],[120,64],[120,80],[112,86],[101,82],[94,95],[86,97],[79,93],[73,82],[63,87],
    [55,86],[47,83],[42,94],[36,100],[28,98],[22,87],[16,83],[8,80]];
  body+=polygon(drips.map(([x,y])=>[x,y+4]),shade(base,-36))+polygon(drips,glaze)+
    polygon([[8,64],[120,64],[120,71],[86,68],[72,73],[34,70],[8,74]],shade(glaze,23));
  for(const [x,y,r]of [[26,79,9],[83,80,6],[55,72,5]]) {
    body+=polygon([[x,y],[x+r,y+1],[x+r-5,y+11],[x-2,y+6]],cream);
  }
  return body;
}

function biomass(ctx,face) {
  const {rectangle,polygon,turn,shade,clip,strap}=wiring(ctx);
  if(face==='bottom')return ctx.use('timber')({color:'855932',boards:4,chipping:0.85,depth:21,grain:3});
  const base=face==='top'?'475327':'637537';
  const field=ctx.use('rock')({color:base,count:12,rounded:0.12,stretch:0.61,depth:25,coreLight:10});
  let body=clip(0,0,128,128,field);
  for(let i=0;i<7;i++) {
    const x=i*17;
    body+=polygon([[x,0],[x+4,16],[x+7,53],[x+3,92],[x+6,128],[x+9,128],[x+11,80],[x+13,62],
      [x+7,22],[x+3,0]],shade(base,i%2?-37:30),0.62);
  }
  for(const angle of face==='top'?[0,90]:[90]) {
    body+=turn(angle,rectangle(0,55,128,22,'29231e')+strap(0,56,128,17,'796042',19)+
      polygon([[12,60],[47,61],[67,62],[99,61],[85,64],[17,63]],'d6b489',0.52));
  }
  if(face==='side')body+=rectangle(0,111,128,17,'402b1c')+strap(0,112,128,16,'885a32',17);
  return body;
}

function barbed(ctx) {
  const {polygon,move,group}=wiring(ctx);
  const outer=[[65,15],[93,23],[113,41],[122,74],[114,102],[91,121],[61,128],[29,118],[8,93],[6,57],[27,27]];
  const inner=outer.map(([x,y])=>[64+(x-64)*0.84,71+(y-71)*0.84]);
  let body='';
  for(let i=0;i<outer.length;i++) {
    const j=(i+1)%outer.length;
    const band=(k,f)=>outer[k].map((v,d)=>v+(inner[k][d]-v)*f);
    body+=polygon([outer[i],outer[j],inner[j],inner[i]],'47434b')+
      polygon([band(i,0.12),band(j,0.12),band(j,0.74),band(i,0.71)],'938e97')+
      polygon([band(i,0.16),band(j,0.16),band(i,0.46)],'d4d2d1');
  }
  for(const [x,y,a]of [[44,27,-24],[106,42,62],[109,99,119],[49,120,191],[11,68,270]]) {
    const spike=polygon([[-16,15],[-5,-7],[2,-6],[13,-14],[7,6],[-4,6]],'45424b')+
      polygon([[-13,10],[-4,-6],[3,-5],[12,-13],[6,3],[-3,3]],'a6a2ab')+
      polygon([[-4,-4],[3,-5],[12,-13],[3,-1]],'e3e1e6');
    body+=move(x,y,group('rotate('+a+')',spike));
  }
  return body;
}

module.exports=add=>{
  for(const face of ['bottom','side','top'])add('biomass_pellet_block/'+face,ctx=>biomass(ctx,face));
  for(const face of ['bottom','side','top','inner'])for(const flavor of ['chocolate','honey']) {
    add(flavor+'_cake/'+face,ctx=>cake(ctx,flavor==='honey',face),'cutout');
  }
  add('barbed_wire/block',barbed,'cutout');
  add('electrum_block/block',ctx=>{
    const {rolled,bevel,fit}=wiring(ctx);
    return rolled('efda7c')+bevel(10,10,108,108,10,6,'e3c96c',-22)+fit(18,18,92,92,rolled('e8d073'));
  });
  add('digital_adapter/block',ctx=>{
    const {facing,mount,disk,iron,black,polygon}=wiring(ctx);
    return facing()+mount(4,4,8,8,iron,-28)+disk(64,64,26,black,8,-12)+
      polygon([[49,56],[58,47],[72,46],[54,59]],'657181');
  });
};

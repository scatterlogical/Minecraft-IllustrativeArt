'use strict';
const paint=require('./paint.cjs');
const {hardwood}=require('./wood.cjs');
// Tint-indexed leaves deliberately differ from their saplings and untinted overlays.
const trees={
  cypress:['35602e','spear',7,1.09],dead:['6b502e','spear',6,1.11],empyreal:['ead4ab','broad',5,1.04],
  fir:['1d513d','star',6,1.05],flowering_oak:['adadad','oak',5,0.89,'47742c'],hellbark:['573236','oak',6,0.91],
  jacaranda:['8874c7','broad',6,1],magic:['3677b7','star',7,1.06],mahogany:['aaaaaa','broad',6,1.01,'496a2a'],
  orange_maple:['a34718','maple',5,1],origin:['37c92b','oak',5,0.87],palm:['afafaf','spear',9,1.07,'468431'],
  pine:['aaaaaa','star',5,1.02,'35542b'],rainbow_birch:['6fbe77','broad',5,0.93],
  red_maple:['a62d25','maple',5,1],redwood:['385528','spear',6,1.02],snowblossom:['ebe4ce','broad',6,1.03],
  umbran:['25223e','oak',5,0.9],willow:['a3a3a3','spear',7,1,'22845b'],yellow_maple:['d68c12','maple',5,1]
};
function crown(ctx,species,part) {
  const {leaf,wrap,flower,shade,cane,random,polygon,move,group}=paint(ctx);
  const [color,form,density,baseSize]=trees[species];
  const size=baseSize*({mahogany:0.78,palm:0.78,origin:0.79,hellbark:0.8,magic:0.77,
    jacaranda:0.75,empyreal:0.68,snowblossom:0.83}[species]||0.74);
  const seed=hardwood[species]?.[2]??(species.endsWith('maple')?23:species.length*19);
  let body='';
  if(part.endsWith('overlay')) {
    if(species==='flowering_oak') {
      for(const [x,y,r] of [[22,91,15],[82,106,18],[107,34,13],[38,20,9]])body+=flower(x,y,r,'ffeada','cf865c');
    } else if(species==='pine') {
      for(const [x,y] of [[17,27],[87,77],[48,111],[102,11]]) {
        body+=wrap(x,y,cane([[-14,-11],[0,0],[20,6]],5,'523723')+
          leaf(1,0,15,-32,'553223')+leaf(11,3,18,132,'573525'),29);
      }
    } else if(species==='willow') {
      for(const x of [19,63,95])for(let i=0;i<6;i++) {
        body+=wrap(x+7*Math.sin(i*2.1+x),i*21,leaf(0,0,39,162+Math.cos(i)*24,'89b76c',0.28),40);
      }
    } else throw Error(species);
    return body;
  }
  if(part==='leaf_pile') {
    const roll=random(seed);
    for(let i=0;i<23;i++) {
      const t=i*2.4,r=11*Math.sqrt(i);
      const leafShape=[[1,-17],[5,-9],[9,-11],[7,-4],[15,-5],[11,4],[4,4],[4,10],[0,7],[-6,9],[-5,4],
        [-11,4],[-14,-5],[-5,-3],[-9,-10],[-3,-8]];
      body+=move(64+r*Math.cos(t),64+r*Math.sin(t),group('rotate('+roll()*360+')',
        polygon(leafShape,shade(color,-45))+polygon(leafShape.map(([x,y])=>[x*0.86,y*0.87]),shade(color,roll()*40-20))+
        polygon([[0,-13],[2,9],[0,14],[-1,0]],shade(color,26))));
    }
    return body;
  }
  const hanging=['willow','cypress','palm'].includes(species);
  const alternate=part.endsWith('_alt');
  const leaves=ctx.use('foliage');
  if(species==='rainbow_birch') {
    const bands=['ed5144','f9b94c','96c74e','369278','4c77bc','995cb1'];
    for(let i=0;i<bands.length;i++) {
      // Each swath is clipped to a broad diagonal. This is the spare sprite, not the world tint.
      const x=(i-1)*52;
      const mask='M'+x+' 0h53l-104 128h-53Z';
      body+=paint(ctx).mask(leaves({form,color:bands[i],seed,density,size}),mask,'band'+i);
    }
    return body;
  }
  body=leaves({seed,form,color,size,spread:hanging?82:360,angle:hanging?168:0,
    density:part==='leaves_mossy'?5:alternate?density+1:density,variation:66});
  if(['snowblossom','jacaranda','empyreal'].includes(species)) {
    const roll=random(seed);
    for(let i=0;i<11;i++) {
      const accent=species==='snowblossom'?'fffdf2':species==='empyreal'?'fff3e8':'a695eb';
      body+=wrap(roll()*128,roll()*128,flower(0,0,10+roll()*9,accent,color,5,i*36),23);
    }
  }
  return body;
}

function sapling(ctx,species) {
  const {cane,leaf,flower,polygon,shade,disk}=paint(ctx);
  const [leaves,form,,,green=leaves]=trees[species];
  const bark=hardwood[species]?.[0]??(species==='rainbow_birch'?'bdada0':'714728');
  const trunk=nodes=>cane(nodes,13,bark);
  const tiered=['fir','redwood','cypress'].includes(species);
  const tall=['magic','umbran'].includes(species);
  const rainbow=['d85141','ebbc43','86c344','39a486','4277bf','8e63c6'];
  if(species==='palm'||species==='willow') {
    let body=trunk([[66,132,1.6],[58,94],[70,58],[62,26,0.69]]);
    if(species==='palm')body+=disk(63,116,21,'956235',8,42,7);
    for(const sign of [-1,1])for(let i=0;i<3;i++) {
      const x=63+sign*(21+i*12),y=17+i*17;
      body+=cane([[64,31],[x-sign*12,y],[x,y+22],[x-6,y+59,0.25]],9,green)+
        leaf(x,y+7,species==='willow'?60:42,165+sign*12,shade(green,7*i),0.24);
    }
    return body;
  }
  if(tiered||tall) {
    let body=trunk([[63,131,1.5],[67,85],[62,24,0.52]]);
    for(let i=0;i<5;i++) {
      const x=64+5*Math.sin(i),y=97-17*i,w=(tall?33:47)-i*(tall?3:4);
      const c=shade(green,i*6-11);
      const fan=[[x,y-25],[x+w,y+8-Math.sin(i)*7],[x+w*0.35,y+3],[x-4,y+12],[x-w,y+7]];
      body+=polygon(fan,shade(c,-38))+polygon(fan.map(([u,v])=>[x+(u-x)*0.84,y+(v-y)*0.74-2]),c)+
        polygon([[x,y-21],[x-w*0.8,y+3],[x-6,y-2]],shade(c,21));
    }
    return body;
  }
  const pine=species==='pine';
  let body=trunk([[62,132,1.6],[pine?76:56,94],[51,72],[65,41],[56,24,0.53]]);
  const lush=species.endsWith('maple')||['snowblossom','jacaranda','flowering_oak'].includes(species);
  const forks=pine?[[20,39],[100,18],[94,57],[36,88]]:[[26,52],[61,29],[97,42],[89,73],[37,88]];
  for(const [i,[x,y]] of forks.entries()) {
    body+=cane([[56,76],[x+(x<64?9:-8),y+11],[x,y,0.49]],8,bark);
    if(species==='dead'||species==='hellbark') {
      body+=cane([[x,y+5],[x+6,y-5],[x+3,y-16,0.27]],7,bark)+leaf(x,y,17,-56,green);
      continue;
    }
    for(let j=0;j<5;j++) {
      const tone=species==='rainbow_birch'?rainbow[(i+j)%6]:shade(green,16*Math.sin(i+2*j));
      body+=leaf(x,y,(lush?22:17)+5*Math.cos(i+j),j*68-123+i*22,tone,form==='broad'?0.51:pine?0.2:0.41);
    }
    if(['flowering_oak','snowblossom','jacaranda','empyreal'].includes(species)) {
      body+=flower(x,y,10,species==='jacaranda'?'b3a4ff':'fff6e5','ddad65');
    }
  }
  return body;
}
module.exports={trees,crown,sapling};

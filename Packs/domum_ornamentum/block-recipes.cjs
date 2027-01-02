'use strict';
const entries=[];
function add(name,draw,alpha='opaque') {
  entries.push({key:'block/'+name,composition:true,alpha,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k));
  }});
}
for(const [kind,color] of Object.entries({beige:'b9a990',brown:'776259',cream:'dfc39b',roan:'bc9478',sand:'dfce9b'}))
  for(const stone of [false,true])add('brick/'+kind+(stone?'_stone':'')+'_bricks',k=>{
    const base=stone?k.shade(color,-9):color;
    return k.tile('masonry',{seed:57,rows:stone?2:4,columns:stone?1:2,color:base,depth:stone?24:32,
      mortar:k.shade(base,stone?-55:30),joint:stone?3:4,edge:stone?6:4,variation:14});
  });
for(const light of [false,true])add('allbrick/allbrick_brick_overlay_'+(light?'light':'dark'),k=>{
  const joint=light?'f8efdc':'211b20',rim=light?'817973':'100d12';
  function bed(y) {
    const line='M0 '+y+'l3 -.05 1.5 .13 3.7 -.08 4.5 .09 3.3 -.09';
    return k.pen(line,rim,.84,.39)+k.pen(line,joint,.48,.69);
  }
  return k.repeat(5,i=>bed(i*4))+k.repeat(4,i=>k.repeat(3,j=>{
    const x=(i%2)*4+j*8;
    const d='M'+x+' '+(4*i)+'l.07 1.4 -.14 1.3 .07 1.3';
    return k.pen(d,rim,.72,.46)+k.pen(d,joint,.42,.72);
  }));
},'translucent');
for(const [part,container] of Object.entries({top:'lid',bottom:'bottom',side:'barrel'}))
  add('barrel_dec/barrel_'+part,k=>k.tile('storage',{container,color:'916437',metal:'45382e',boards:6,seed:82}));

const dyes={black:'282627',blue:'313967',brown:'493629',cyan:'315263',gray:'404145',green:'3a4629',
  light_blue:'53678c',light_gray:'707271',lime:'427439',magenta:'803f84',orange:'935633',pink:'925f6b',
  purple:'62377e',red:'74332e',white:'9a9b99',yellow:'867828',plain:'844635'};
for(const [kind,color] of Object.entries(dyes))add('extra/'+(kind==='plain'?'':kind+'_')+'brick_extra',k=>{
  const tile=k.tile('masonry',{color,seed:67,rows:2,columns:4,stagger:0,mortar:k.shade(color,-28),
    depth:21,edge:4,corner:3,joint:2.6,bend:.46,variation:9});
  return tile+k.p([[0,0],[16,0],[16,1.6],[12.2,2],[10,1.5],[6,1.92],[4,1.31],[0,1.6]],'19121c',.24);
});
for(const [kind,color] of Object.entries({blue:'383949',plain:'57545a',green:'274134',mossy:'575453',
  purple:'644d62'}))add('extra/'+(kind==='plain'?'':kind+'_')+'cobblestone_extra',k=>{
  const slate=k.tile('rock',{color,seed:54,count:14,stretch:.58,openPlanes:false,depth:29,variation:11});
  return kind==='mossy'?slate+k.repeat(4,i=>k.sprig(1+4*i,2+i%2,1,7-i,1.12,'697434',i)):slate;
});
for(const green of [false,true])add('extra/'+(green?'green_':'')+'cactus_extra',k=>{
  const color=green?'79914e':'babe87';
  return k.tile('timber',{color,seed:76,boards:4,grain:1,depth:18})+k.repeat(8,i=>{
    const x=1.2+(i*5)%14,y=i*2+.95;
    return k.p([[x-.42,y+.66],[x+.48,y+.23],[x+.86,y-.48]],k.shade(color,-47))+
      k.p([[x-.4,y+.24],[x+.18,y+.3],[x+.46,y-.76]],'f5e3ae');
  });
});
add('extra/wheat_extra',k=>k.fill('825422')+k.repeat(20,i=>{
  const x=i*.8;
  return k.r(x,0,.7,16,i%3?'dca83e':'ffd86f')+k.r(x+.12,0,.18,16,'ffea87')+
    k.sprig(x+.4,3,0,-2.6,.45,'f5cd5e',i);
})+k.repeat(2,i=>k.panel(0,3+8*i,16,1.3,'a36c34',.24)));
for(const white of [false,true])add('extra/'+(white?'white_':'')+'paper_extra',k=>{
  const paper=k.stone(white?'f2f5f6':'e6e5e3',6,7);
  return white?'<g opacity=".86">'+paper+'</g>':paper;
},white?'translucent':'opaque');

function insert(k,type,layer,cut) {
  const hatch=type==='trap',upper=type==='upper',y=upper?2:0;
  const hole=[k.box(5,y+5,2,2),k.box(9,y+5,2,2),k.box(7,y+7,2,1),k.box(6,y+8,4,2),
    k.box(6,y+10,1,1),k.box(9,y+10,1,1)].join(' ');
  const aperture=hatch?k.box(3,3,10,10):upper?
    'M6 3H10V4H11V5H12V6H13V8H14V12H13V14H12V16H4V14H3V12H2V8H3V6H4V5H5V4H6Z':k.box(2,0,12,13);
  const core=k.tile('timber',{color:'779356',boards:4,angle:90,seed:41,depth:18})+
    (cut?k.pen(hole,'39502b',.36):'');
  const outer=k.tile('timber',{color:'c6cf98',boards:4,seed:13,depth:21})+
    k.pen(aperture,'717847',.59)+k.pen(aperture,'ecedb9',.26);
  const frame=k.crop(outer,k.box(0,0,16,16)+' '+aperture);
  const inside=k.crop(core,aperture+(cut?' '+hole:''));
  return layer==='outer'?frame:layer==='inner'?inside:k.fill('fff8cc')+inside+frame;
}
for(const type of ['upper','lower'])for(const layer of ['inner','outer',''])
  add('door/fancy/door_'+type+(layer?'_'+layer:''),k=>insert(k,type,layer,type==='upper'),layer?'cutout':'opaque');
for(const type of ['creeper','full'])for(const layer of ['inner','outer'])
  add('trapdoor/fancy/trapdoor_'+type+'_'+layer,k=>insert(k,'trap',layer,type==='creeper'),'cutout');
add('trapdoor/fancy/creeper_trapdoor',k=>insert(k,'trap','',true));
module.exports=entries;

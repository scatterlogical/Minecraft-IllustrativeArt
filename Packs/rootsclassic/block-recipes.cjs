'use strict';
const masks=require('./masks.json'),entries=[];
function add(name,draw,n=16,alpha='cutout') {
  entries.push({key:'block/'+name,composition:true,alpha,draw(ctx) {
    const k=ctx.use('seasonal')(ctx),mask=masks[name.split('/').pop()];
    const art=draw(k,ctx);
    return k.atlas(mask?k.crop(k.r(0,0,n,n,'544232')+art,...mask):art,n);
  }});
}
const marks={
  accelerator:'M2.7 2.1L4 3.8 2.8 5.9M4.3 2.4L5.6 4 4.3 5.6',
  aesthetic:'M4 1.7L5.7 4 4.1 6 2.4 4Z M4 3.5V4.5',
  entangler:'M3 2L5.6 4.9 4.6 6 2.5 3.2 3.7 2 5.5 2.4 3 6',
  grower:'M4.1 6.1L3.8 3.7 2.5 2.6 2.7 4.1 4 4.5 5.1 2.3 5.6 2 5.4 3.6 4 4.5',
  healer:'M4 1.9V6.1M2.5 3.9L5.6 3.7',
  igniter:'M4.2 1.7L3.5 3.9 2.7 3.2 2.6 5 4 6 5.5 4.9 5 3.1Z',
  poisoner:'M2.6 5.7L5.5 2.4M2.7 2.3L5.4 5.6',
  repulsor:'M3.5 2L2.5 4 3.5 6M4.5 2L5.5 4 4.5 6',
  vacuum:'M2.5 2L3.6 4 2.5 6M5.5 2L4.4 4 5.5 6'
};
const grey='626d68',pine='263630',gold='d3a347';
function pillar(k,mark) {
  const surface=k.stone(grey,17,14)+k.r(8,0,8,8,'101715',0.48)+
    k.p([[0,0],[8,0],[6,0.53],[1.3,0.4],[0.52,1.3],[0.28,11],[0,14]],'acb6a8')+
    k.p([[8,0],[8,16],[7.4,16],[7.1,13],[6.4,12.2],[7.34,12.4],[7.6,3]],pine)+
    k.p([[8,8],[16,8],[15.6,8.34],[8.45,8.5],[8,16]],'9da79a');
  if(!mark)return surface;
  return surface+k.disk(4,4,3.32,'47554e',7,14)+k.disk(4,3.84,3.1,'596660',7,14)+
    k.move(0,0.23,k.pen(mark,'a5ac98',0.88))+k.pen(mark,'22322e',0.88)+k.pen(mark,'17231f',0.44);
}
for(const [name,mark] of Object.entries(marks))add(name+'_standing_stone',k=>pillar(k,mark),16,'opaque');
for(const name of ['mundane_standing_stone','attuned_standing_stone_bottom','attuned_standing_stone_top'])
  add(name,k=>pillar(k,name.endsWith('bottom')?null:
    'M3 5.9L2.4 3.1 4.1 2 5.6 3.3 5 5 3.8 4.6 4 3.6'),16,'opaque');
add('altar',k=>k.scale(2,2,k.stone(grey)+k.panel(8,0,8,8,grey,0.46)+
  k.pen('M12 0.6L15.4 3.4 14.3 6.8 9.8 7 8.6 3.2Z',pine,0.49)+k.star(12,4,2.54,'94a290')+
  k.panel(8,12,8,2,'818e82')+k.panel(0,8,4,4,'896038')+k.bauble(6,10,1.95,'a75be1',true)+
  k.repeat(4,i=>k.leaf(i*2,15.9,1.8,-3,0.91,'3a7046'))+
  k.repeat(2,i=>k.panel(8+i*4,8,4,4,grey)+k.disk(10+i*4,10,0.91,pine,5))),32);
add('brazier',k=>k.fill('344543')+k.panel(0,0,2,8,grey)+k.panel(2,0,4,4,'465861')+
  k.panel(6,0,2,16,'087553')+k.panel(8,0,2,16,'42595a')+k.panel(0,8,8,2,'305451'));
add('imbuer',k=>k.tile('timber',{color:'956332',angle:90,seed:73})+k.panel(0,0,2,8,'9d632d')+
  k.r(7,0,6,6,pine)+k.panel(7,0,6,6,grey)+k.disk(10,3,2.42,pine,8)+k.star(10,3,2,'7e9781'));
add('incense_pouch',k=>k.fill('68422c')+k.panel(0,0,4,4,'905736')+k.panel(0,8,4,3,'734329')+
  k.bauble(1.8,9.4,1.1,gold)+k.panel(8,1,4,4,'57341f')+k.r(9,2,2,2,'291911'));
add('mortar',k=>k.stone('353138')+k.panel(0,0,4,4,'3e393f')+k.r(0,0.65,4,0.31,'625965'));
add('plate',k=>k.fill('f1e8d5')+k.panel(0,0,2,6,gold)+k.panel(4,8,4,4,'dcc056')+
  k.panel(8,8,6,6,'ffefd6')+k.bauble(6,14,1.81,'4d44c2')+k.panel(8,0,3,6,'fff9e9'));
for(const [name,c,core,count] of [['radiant_daisy','f1f0fd','f4d442',11],['flare_orchid','e95619','ffb022',5],
  ['midnight_bloom','3f2279','b69aff',8]])add(name,k=>{
    const stem=name==='flare_orchid'?'878d27':'367331';
    return k.pen('M8.1 16L7.4 12 8.6 9 7.9 5',stem,0.83)+k.leaf(7.8,14,-4,-4.1,1.21,stem)+
      k.leaf(8.1,11.1,3.39,-3.48,1.39,stem)+k.repeat(count,i=>
        k.spin(360*i/count+13,8,5,k.leaf(8,5,0.4,-4.8+i%3*0.45,12/count,k.shade(c,i%2?-18:0))))+
      k.bauble(8,5,1.51,core,true);
  });
module.exports=entries;

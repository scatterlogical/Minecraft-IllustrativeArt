'use strict';
const entries=[];
function add(key,draw,alpha='opaque') {
  entries.push({key:'block/'+key,alpha,composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx),body=draw(k,ctx);
    return typeof body==='string'?k.atlas(body):body;
  }});
}
const inserts={
  ancient_stone:'31544e',andesite:'88888c',basalt:'484961',black:'181818',blackstone:'392e44',blue:'194ed2',
  brown:'a84c0c',calcite:'bec1ba',clay:'98a1b1',cobbled_deepslate:'494952',cyan:'19e9b0',diorite:'aaa9a3',
  dirt:'785439',end_stone:'d5daad',granite:'986652',gravel:'6b6666',gray:'424242',green:'15bf12',kivi:'362d28',
  lava:'fcbc3b',light_blue:'14d4e6',light_gray:'7a7a7a',lime:'8ed615',magenta:'ab16e2',moss:'718433',
  netherrack:'822e28',orange:'d86510',pink:'ec33dc',purple:'6415cf',red:'cc1010',red_sand:'b05f1f',
  sand:'ded6aa',sky_stone:'333c3e',soul_sand:'47372d',tuff:'6f766c',white:'efefef',yellow:'d5b30f'
};
for(const [name,c] of Object.entries(inserts))add('drive/'+name+'_cell',k=>
  k.r(0,0,6,2,'202027')+k.panel(0,0,6,2,'c3bec2',0.26)+k.r(1,0.77,1.19,1.23,'201e25')+
  k.r(3,0,2.1,2,c)+k.panel(3,0,2.1,2,c,0.25)+k.gleam(3.22,0.3,1.22,1.29),'cutout');
const base=k=>k.tile('panel',{color:'38373a',rim:11,shine:0.04,studs:0});
add('base',base);
for(const on of [false,true])add(on?'detector_on':'detector',k=>{
  const c=on?'10e9f7':'365153';
  return base(k)+k.repeat(4,i=>k.spin(90*i,8,8,k.panel(7,0,2,1.52,c)+k.bolt(1.54,1.54,0.82,c)))+
    k.disk(8,8,3.4,'201f22',9)+k.bauble(8,8,2.58,c,on);
});
add('unknown',k=>base(k)+k.repeat(4,i=>k.panel(1+7*(i%2),1+7*Math.floor(i/2),6.9,6.9,
  i===0||i===3?'ed13d4':'16161e')));
add('example_block',k=>k.fill('572879')+k.repeat(4,i=>k.panel(2*i,2*i,16-4*i,16-4*i,'9355bf',0.68)));
const essence={
  air:['bba527','M3 7L7 6 10 3 13 4 12 6 10 7M3 9L10 9 12 11 10 13 8 12'],
  earth:['188139','M8 13L8 7 5 5 3 5 4 8 8 9 10 5 13 4 12 8 8 10'],
  fire:['b33018','M9 3L8 7 5 5 4 9 7 13 11 12 12 9Z'],
  water:['7052ab','M8 3L4 9 5 12 9 13 12 10 11 7Z']
};
for(const [name,[c,path]] of Object.entries(essence))add(name+'_essence_block',k=>
  k.stone(c,17)+k.panel(0,0,16,16,c,1.22)+k.disk(8,8,6.68,k.shade(c,-38),9)+
  k.pen(path,k.shade(c,54),1.26)+k.pen(path,k.shade(c,116),0.48));
add('blaze_block',k=>k.fill('db6b11')+k.repeat(4,i=>k.panel(i*4,0,4,16,'ffb20a',0.51)+
  k.r(i*4+0.74,0.6,0.61,14.8,'ffed65')));
add('blaze_block_top',k=>k.fill('d6760f')+k.repeat(16,i=>k.bauble(2+4*(i%4),2+4*Math.floor(i/4),1.96,'ffb41e')));
for(const [key,color] of [['blaze_powder_block','ffae12'],['saltpeter_block','efe5ca']])
  add(key,k=>k.tile('rock',{color,aggregate:true,seed:69,count:24,variation:33,depth:21}));
for(const top of [true,false])add('magical_soil_'+(top?'top':'side'),k=>{
  const dirt=k.tile('rock',{color:'805233',seed:81,depth:27,aggregate:true,count:26});
  return k.animate(4,{frametime:80,interpolate:true,frames:[0,1,2,3,3,2,1]},i=>{
    const magic=k.tile('rock',{color:['218ecc','229fda','25b7de','29c8e9'][i],
      seed:63,count:32,aggregate:true,depth:41})+k.repeat(8,j=>
        k.star(1.25+j*5%14,1.4+j*3.31%13,0.5+0.32*Math.cos(j+i),'bcffff',4));
    return top?magic:dirt+k.crop(magic,'M0 0H16V10L14 10.8 12 9 11 13 9 12 8 9 5 8 4 11 2 12 0 10Z');
  });
});
for(const thin of [false,true])for(const flow of [false,true])
  add((thin?'thin':'thick')+'_fluid_'+(flow?'flow':'still'),k=>{
    const timing=thin?(flow?{}:{frametime:2}):flow?{frametime:3}:
      {frametime:2,frames:Array.from({length:38},(_,i)=>Math.min(i,38-i))};
    const count=thin?32:flow?16:20;
    const strip=k.animate(count,timing,i=>k.tile('fluid',{seed:thin?79:93,color:thin?'e0e0e0':'cacaca',
      glow:'ffffff',depth:thin?23:44,bands:thin?6:4,bubbles:flow?(thin?3:6):0,flow,
      phase:i/(!thin&&!flow?40:count)}));
    return flow?{...strip,body:k.scale(2,2,strip.body),w:256,h:count*256}:strip;
  });
module.exports=entries;

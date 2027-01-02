'use strict';
const masks=require('./masks.json'),entries=[];
const gold='ebbc60',iron='423b49',ink='211b2a',violet='543966',steel='77737b';
function add(name,draw,n=16) {
  entries.push({key:'block/'+name,alpha:masks[name]?'cutout':'opaque',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const art=k.r(0,0,n,n,ink)+draw(k);
    const out=k.atlas(masks[name]?k.crop(art,...masks[name]):art,n);
    // Farmer's Delight 1.3.4 uses main for every face, including the strip at v=15.
    if(name==='wixie_cutting_board') {
      const key='starbunclemania:block/'+name;
      out.models={[name]:{parent:'farmersdelight:block/cutting_board',textures:{particle:key,main:key,top:key}}};
    }
    return out;
  }});
}
add('wixie_cutting_board',k=>k.stone('817a73',16,9)+k.panel(1,15,14,1,'625a54')+
  k.repeat(4,i=>k.spin(90*i,8,8,k.panel(1,1,3.43,2.08,gold)+k.bolt(2,2,0.76,'c28f48')))+
  k.repeat(3,i=>k.p([[4,5+i*2],[9+i,4.05+i*2],[5,5.4+i*2]],'645957')));
add('stonecutter_top',k=>k.stone(violet,13,9)+k.panel(1.87,6.91,12.26,2.18,ink)+
  k.r(2,7.37,12,1.26,'16101e')+k.repeat(4,i=>k.spin(90*i,8,8,k.panel(0,0,3,3,steel)+k.bolt(1.4,1.4,1,iron))));
add('stonecutter_side',k=>k.panel(0,7,16,9,violet)+k.panel(1,9,14,1.6,steel)+
  k.repeat(2,i=>k.panel(i*13,7,3,9,steel)+k.bolt(i*13+1.5,8.6,1,iron)));
entries.push({key:'block/stonecutter_saw',alpha:'cutout',composition:true,draw(ctx) {
  const k=ctx.use('seasonal')(ctx);
  return k.animate(3,{interpolate:false,frametime:1},i=>k.crop(k.fill('8e6198')+
    k.disk(8,16,6.2,'db99df',15)+k.disk(8,16,4.47,'b175ba',15)+
    k.repeat(14,j=>k.spin((j+i/3)*360/14,8,16,k.p([[6.37,9],[9.8,8],[8,11.33]],'ffd6ff')+
      k.p([[7.4,11.7],[8.68,11.4],[7.6,14]],'edb7ef'))),
    [5,9,6,1],[3,10,10,1],[2,11,12,2],[1,13,14,3]));
}});
const pot=(part,draw)=>add('wixie_cooking_pot_'+part,draw);
pot('gold',k=>k.fill(gold)+k.panel(0,0,16,1,'ffe497')+k.panel(0,2,12,2,'ca8942')+k.gleam(1,0,6,5,0.25));
pot('top',k=>k.panel(0,0,12,12,'34273d')+k.panel(1,1,10,10,'110b16'));
pot('side',k=>k.panel(0,0,12,11,'382940')+k.panel(0,0,12,2.31,ink)+k.gleam(1,2,6,8,0.09)+
  k.disk(6,6.4,2.46,ink,6)+k.star(6,6.4,1.92,gold));
pot('spoon',k=>k.panel(0,0,2,14,'724933')+k.panel(0,2,2,2,gold)+k.panel(0,12,2,2,'492e27'));
pot('tray_side',k=>k.fill(steel)+k.r(0,0,16,1,gold)+k.panel(0,1,1,15,iron));
pot('grate',k=>k.fill(gold)+k.repeat(8,i=>k.r(2*i,0,1,16,'ca8f47')+k.r(2*i,0,0.32,16,'ffdf94'))+
  k.repeat(4,i=>k.spin(90*i,8,8,k.p([[0,0],[6,0],[0,6]],violet)+k.bolt(1.7,1.7,1.16,iron))));
add('wixie_mixer',k=>{
  const blue='425779',glass='afdeea';
  return k.r(0,0,64,64,blue)+k.panel(0,0,16,14,iron)+k.panel(1,1,14,12,'302d38')+
    k.panel(0,14,16,14,blue)+k.disk(8,21,6,iron,8)+k.bolt(8,21,3.72,blue)+
    k.r(16,0,14,20,glass)+k.r(28,24,5,10,glass)+k.panel(16,20,12,10,iron)+
    k.panel(30,14,10,4,'534484')+k.repeat(3,i=>k.bauble(32+i*3,16,1.34,'877eff',true))+
    k.panel(30,0,3,14,iron)+k.panel(0,32,10,3,iron)+k.panel(33,25,3,4,blue)+k.bolt(34.5,27,1.08,steel)+
    k.panel(24,30,2,10,steel)+k.panel(26,30,2,10,steel)+
    k.repeat(3,i=>k.panel(10+i*2,32,2,10,blue))+
    k.panel(0,28,14,4,'6559a1')+k.repeat(4,i=>k.bolt(2+i*3.28,30,0.91,'a6c6ff'));
},64);
add('wixie_grill',k=>{
  const plates=[[0,12,12,12],[0,24,12,11],[12,0,12,11],[12,11,12,11],[12,22,12,11],
    [24,0,8,8],[24,8,8,8],[24,16,7,9],[24,25,7,9],[31,16,7,9],[31,25,7,9],[32,0,7,8]];
  return k.r(0,0,64,64,iron)+k.repeat(5,i=>k.panel(2*i,0,2,10,gold))+
    plates.map(([x,y,w,h],i)=>k.panel(x,y,w,h,iron)+k.gleam(x+1,y+1,w/2,h-2,0.11)+
      (i===1?'':k.panel(x,y,w,1.73,'7c323a')+k.repeat(3,j=>k.panel(x+1+j*(w-2)/3,y,1.24,1.42,'ff6551')))).join('')+
    k.repeat(3,i=>k.panel(i*2,42,2,10,'504956'))+k.panel(40,38,10,2,'873b41')+
    [[24,16],[31,16],[12,33],[19,34]].map(([x,y])=>k.panel(x+1,y+2,5,5,ink)+
      k.repeat(3,j=>k.panel(x+1.7+j*1.26,y+2.5,0.78,4,'736471'))).join('')+
    k.panel(46,21,3,4,iron)+k.bolt(47.5,23,1.3,gold);
},64);
for(const flow of [false,true])entries.push({key:'block/source_'+(flow?'flow':'still'),alpha:'opaque',
  composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const frames=Array.from({length:38},(_,i)=>Math.min(i,38-i));
    const out=k.animate(flow?16:20,flow?{frametime:4}:{frametime:2,frames},i=>k.tile('fluid',{
      seed:27,color:'dadada',glow:'ffffff',depth:22,flow,phase:flow?i/16:i/40,bands:5,bubbles:flow?6:0,bend:0.71
    }));
    if(flow)return {...out,body:k.scale(2,2,out.body),w:256,h:4096};
    return out;
  }});
module.exports=entries;

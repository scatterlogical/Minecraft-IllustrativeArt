'use strict';
const masks=require('./masks.json'),entries=[];
function add(name,draw,n=16) {
  entries.push({key:'block/'+name,alpha:masks[name]?'cutout':'opaque',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx),art=draw(k);
    return k.atlas(masks[name]?k.crop(k.r(0,0,n,n,ink)+art,...masks[name]):art,n);
  }});
}
const gold='e8b347',iron='37363e',ink='181720',bone='dfceb0';
for(const active of [false,true]) {
  add((active?'':'idle_')+'alkahestry_altar',k=>{
    const {panel,repeat,spin,p,disk,bauble}=k;
    const rim=active?'25a581':'24544f',ember=active?'ffbb48':'9b5539';
    return k.stone('252333')+panel(1,1,14,14,rim,0.49)+panel(2,2,12,12,'252333')+
      disk(8,8,5.42,'594047',8)+disk(8,8,4.87,ink,8)+
      repeat(4,i=>spin(i*90,8,8,p([[7,1],[9,1],[9.4,3.7],[8,5.6],[6.6,3.7]],ink)+
        p([[7.5,2.55],[8.44,2.2],[8.7,3.7],[8,4.85],[7.24,3.6]],ember)+k.bolt(2.11,2.11,1,rim)))+
      bauble(8,8,3.48,ember,active);
  });
  add('pedestal_state_'+(active?'on':'off'),k=>k.fill(active?'bb2825':'510c12')+
    k.panel(0,0,8,8,active?'d32725':'550e16',0.81)+
    k.bauble(4,4,2.7,active?'ff4538':'670e22',active));
  add('wraith_node'+(active?'':'_top'),k=>k.panel(2,2,12,12,'18423f')+k.panel(3,3,10,10,'0a2625')+
    k.repeat(4,i=>k.spin(i*90,8,8,k.p([[3,6],[3,3],[7,3],[5.33,4.16],[5,5.5]],active?'30a257':'17665d')))+
    (active?k.bauble(8,8,3.73,'98abe9',true):k.disk(8,8,3,'092c2c',8)));
}
add('interdiction_torch',k=>k.fill(gold)+k.r(7,6,2,2,'e4f3ff')+
  k.panel(7,8,2,8,gold)+k.panel(7,6,2,2,'dfebff')+
  k.panel(7,8,2,0.84,'776abf')+k.gleam(7.22,9,1,6,0.35));
add('fertile_lily_pad',k=>k.fill('176640')+k.repeat(11,i=>{
  const x=6.44+(i*7%5)*0.38;
  return k.spin(i*360/11,8.2,8.93,k.p([[8.2,8.93],[5.86,4.2],[5.7,-2],[10.8,-2],[10,4.34]],
    i%2?'30b946':'35c74a')+k.p([[8.2,8.93],[x,3.38],[8.1,1.43],[8.44,5.5]],'62df61'));
})+k.disk(8.2,8.93,1.7,'199542',7));
add('pedestal',k=>k.fill(bone)+k.panel(0,0,6,6,bone)+k.panel(6,0,10,10,gold)+
  k.panel(7,1,8,8,bone)+k.panel(0,6,4,9,gold)+k.panel(8,10,8,6,bone)+k.gleam(8,1,6,7,0.25));
add('apothecary_mortar',k=>k.fill('71503b')+k.place(0,0,6,12,k.stone('564642',12,6))+
  k.place(6,0,6,12,k.stone('a89b8c',17,7))+k.panel(0,6,6,6,'695953')+
  k.panel(1,7,4,4,'38272b')+k.repeat(3,i=>k.panel(12,i*4,4,4,'67462e')));
add('apothecary_cauldron',k=>k.r(0,0,32,32,ink)+k.panel(0,3,16,11,iron,0.73)+
  k.panel(0,0,16,2,'45474a')+k.panel(0,14,16,2,'45474a')+k.gleam(2,3,7,10,0.12)+
  k.panel(0,16,16,16,iron)+k.panel(1,17,14,14,ink)+k.panel(16,0,16,16,'2d2c31')+
  k.disk(24,8,6,ink,10)+k.panel(16,16,4,11,'765134')+k.bolt(18,21,1.5,gold),32);
for(const name of ['xp_still','xp_flowing','cauldron_water']) {
  const water=name==='cauldron_water',flow=name==='xp_flowing';
  entries.push({key:'block/'+name,alpha:water?'translucent':'opaque',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.animate(32,{frametime:water?2:3},frame=>{
      const art=k.tile('fluid',{color:water?'aeaeae':'88ee19',glow:water?'eeeeee':'e4ff43',
        flow,depth:27,seed:179,phase:frame/32,bands:flow?4:6,bubbles:flow?7:0,bend:0.77});
      return water?'<g opacity="0.705882">'+art+'</g>':art;
    });
  }});
}
module.exports=entries;

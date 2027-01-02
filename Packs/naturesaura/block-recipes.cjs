'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
const devices={
  animal_generator:['55393b','paw'],animal_spawner:['784962','egg'],auto_crafter:['ac8137','cog'],
  blast_furnace_booster:['585455','vent'],chorus_generator:['714a78','flower'],chunk_loader:['575175','eye'],
  conversion_catalyst:['776b58','exchange'],crushing_catalyst:['746756','hammer'],ender_crate:['34204c','eye'],
  field_creator:['d2c4d0','star'],firework_generator:['88602f','spark'],flower_generator:['976137','flower'],
  furnace_heater:['937157','heat'],generator_limit_remover:['c3b8c9','exchange'],grated_chute:['396c44','grate'],
  hopper_upgrade:['638e4c','grate'],item_distributor:['bfaac3','arrows'],lower_limiter:['6c844a','down'],
  moss_generator:['565943','sprig'],nature_altar:['658a54','sprig'],oak_generator:['bd945b','tree'],
  pickup_stopper:['544445','stop'],placer:['515648','arrow'],potion_generator:['a6c8c2','flask'],
  powder_placer:['9c4335','dust'],projectile_generator:['793c42','arrow'],rf_converter:['778581','bolt'],
  slime_split_generator:['623140','slime'],snow_creator:['a5bdd4','snow'],spawn_lamp:['83744d','lamp'],
  time_changer:['c1adca','clock'],weather_changer:['a4aa9c','sun'],aura_timer:['b5aea6','clock'],
  aura_detector:['bfb3c3','eye']
};
function paint(name,k){
  const {ink,brass,iron,shade,fill,stone,pen,r,bauble,panel,repeat,spin,leaf,sprig}=k;
  const green='b0df59',gold='efb442';
  if(name.startsWith('ancient')||name.includes('leaves')||name.includes('stripped')){
    const c=name.startsWith('golden')?gold:name.startsWith('decayed')?'8c8274':'a3adaf';
    return k.use('grove')(k,name,name.startsWith('ancient')?'583223':'87603c',
      name.startsWith('ancient')?'91516a':'bd965d',c);
  }
  if(name==='light')return fill('ffffff');
  if(name==='animal_container_eye')return fill('265164')+bauble(4,4,2.37,'7dffff',true)+bauble(11,4,2.7,'528fa1');
  if(name==='aura_bloom'||name==='end_flower')return {free:true,body:pen('M8 16L7 4','637c35',1)+
    leaf(8,13,-5,-4,1.81,'889531')+leaf(8,10,5,-3,1.67,'507a28')+
    repeat(7,j=>spin(360*j/7,7,5,leaf(7,5,1,-4.6,2,name==='end_flower'?'5950aa':gold)))+
    bauble(7,5,1.92,green,true)};
  if(name==='aura_cactus')return fill('759844')+repeat(3,j=>panel(3+3*j,0,3,16,'799b3e'))+
    repeat(3,j=>k.star(j%2?4:12,3+4*j,2,gold));
  if(name.includes('mushroom'))return {free:true,body:panel(6.5,8,3,8,'ddbd80')+
    k.p([[1,10],[2,6],[7,3],[11,4],[15,9],[11,10]],name.startsWith('warped')?'269c9b':
      name.startsWith('crimson')?'943047':'c44136')+bauble(6,6,1.1,gold)+bauble(10,8,.83,green)};
  if(name==='aura_timer_glass_top')return fill('b8dae4')+k.gleam(1,1,6,5);
  if(name.startsWith('dimension_rail')){
    const c=name.endsWith('nether')?'a44028':name.endsWith('end')?'785498':'799547';
    return fill('554a43')+repeat(4,j=>panel(0,j*4,16,2.7,'79553a'))+
      repeat(2,j=>panel(2+j*10,0,2,16,iron)+r(2.5+j*10,0,.82,16,c));
  }
  if(name.startsWith('spring'))return name==='spring_water'?k.liquid('91d649','f1fa83',0,false):
    stone('d5cec4')+pen(k.box(3.5,3.5,9,9),'688545',1);
  if(name.includes('nether_grass'))return k.tile('soil',{color:'8f2029',pebbles:9})+
    (name.endsWith('top')?k.sprig(2,12,10,-9,3,'c83538'):r(0,0,16,4,'bb2c34'));
  if(name.includes('brick'))return k.tile('masonry',{color:name.startsWith('gold')?
    name.includes('nether')?'783531':'9d8353':'c8b5ce',mortar:name.includes('gold')?gold:'ae96b2',columns:2});
  if(name==='infused_stone')return stone('ccbed4')+k.star(8,8,2.7,'dcd6ff',4);
  if(name.endsWith('block')){
    const c={depth:'574a63',sky:'9cd8f8',tainted:'986944',infused:'92d6cd'}[name.split('_')[0]];
    return fill(ink)+panel(0,0,16,16,c,1.13)+k.gleam(1,1,11,14,.17)+k.star(8,8,3,shade(c,25),4);
  }
  if(name==='field_creator')return fill('e0d8df')+k.gleam(1,1,9,12,.77);
  if(name==='field_creator_center')return fill('329a98')+bauble(3,3,2.94,'72f4ec',true);
  if(name==='powder_placer')return fill('5d2b29')+panel(0,12,16,4,'ad5752')+
    repeat(4,j=>bauble(2+4*j,14,.67,'502d24'));
  if(name==='spawn_lamp')return fill('694b2d')+panel(0,0,8,2,gold)+panel(0,10,8,2,gold)+
    panel(0,2,8,8,'97b768')+bauble(4,6,3.86,green,true)+panel(8,8,8,8,'765437')+k.star(12,12,3.1,gold,5)+
    panel(12,0,4,8,'f4df86')+panel(8,2,4,4,green);
  if(name==='nature_altar')return stone('c1bcb1')+panel(0,4,16,1.62,'68813d')+
    repeat(2,j=>k.move(j*16,0,k.scale(j?-1:1,1,sprig(8,4,5,8,2.4,'70893a'))))+bauble(8,6,1.7,green);
  if(name==='nature_altar_top')return stone('c1bcb1')+repeat(4,j=>spin(j*90,8,8,leaf(8,8,0,-8,2.13,'61813b')))+
    k.port(8,8,4.64,'54813b',green);
  if(name==='oak_generator')return k.wood('95683a',90,5)+panel(0,5,16,6,'e2ddd2')+
    repeat(3,j=>leaf(1+j*5,9.8,4,-3.6,1.33,'729340'));
  if(name==='weather_changer')return stone('cbbed6')+repeat(4,j=>pen('M0 '+(2+4*j)+'h16','908c96',.5))+
    repeat(3,j=>leaf(2+5*j,6,0,6,1.56,'528b85'));
  if(name==='time_changer')return k.tile('masonry',{color:'b9a3c4',mortar:'827088'})+
    panel(2,2,12,12,'758254')+bauble(8,8,5.26,green,true);
  const id=Object.keys(devices).find(key=>name===key||name.startsWith(key+'_'));
  if(!id)throw Error(name);
  const [c,mark]=devices[id],edge=shade(c,-47),light=shade(c,42);
  const top=name.endsWith('top')||name.endsWith('center'),base=name.endsWith('bottom');
  const frame=(/crate|oak|crafter|flower|firework/.test(id)?k.wood(c,90):stone(c,9,6))+
    k.rim(edge,1.36)+k.screws(light);
  if(base)return frame+panel(3,3,10,10,edge,.74,-27);
  const symbol={
    paw:bauble(8,9,2.2,gold)+repeat(3,j=>bauble(5.8+j*2.2,6-(j%2),.86,gold)),
    egg:k.move(8,8,k.scale(.8,1.24,bauble(0,0,3,'e6d5ba'))),cog:k.cog(8,8,4.6,gold),
    flower:repeat(6,j=>spin(60*j,8,8,leaf(8,8,1,-4.6,1.9,'e896bb')))+bauble(8,8,1.33,gold),
    eye:bauble(8,8,3.4,id==='ender_crate'?'9a5abc':green)+k.disk(8,8,1.21,ink,6),
    vent:k.grate(3,4,10,8,4,iron),exchange:pen('M4 7L7 4H11L9 2M12 9L9 12H5L7 14',gold,1.27),
    hammer:pen('M5 12L10 6M7 3L13 9',iron,2.18),star:k.star(8,8,5,green,6),
    spark:k.star(8,8,4.67,'f29cdb',7),heat:bauble(8,8,3.52,'ef643a',true),
    grate:k.grate(3,3,10,10,5,edge),arrows:repeat(4,j=>spin(90*j,8,8,pen('M6 5L8 3L10 5',green,1))),
    down:pen('M4 6L8 10L12 6',green,2),sprig:sprig(5,12,6,-8,2.64,green),
    tree:panel(7,8,2,5,'97623e')+bauble(8,6,3.12,green),stop:k.disk(8,8,3.55,'a6332a',8),
    arrow:pen('M8 12V4M5 7L8 4L11 7',green,1.42),flask:bauble(8,9,3.13,'ba6db4')+panel(7,3,2,4,iron),
    dust:repeat(5,j=>bauble(5+j*1.51,7+j%2*2,.76,'efa557')),bolt:pen('M10 3L6 8H10L6 13','63f3eb',1.2),
    slime:panel(5,5,6,6,green)+r(6,7,1,1,ink)+r(9,7,1,1,ink),snow:k.star(8,8,4.7,'ebfbff',6),
    lamp:bauble(8,8,3.4,gold,true),clock:k.dial(8,8,4.89,brass,-36),sun:k.star(8,8,5,gold,8)
  }[mark];
  return frame+(top?k.ring(8,8,6.6,light):panel(3,3,10,10,edge,.65,-30))+symbol+
    (name.includes('_nether')?k.rim('963e32'):'');
}

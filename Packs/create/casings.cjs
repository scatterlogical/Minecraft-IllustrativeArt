'use strict';
const kit=require('./kit.cjs');
const shapes={
  andesite_casing:['835c38','858788',90],brass_casing:['513326','c69143',0],
  copper_casing:['4d464a','b96142',90],refined_radiance_casing:['918d7d','e8edd9',0],
  railway_casing:['383947','c69143'],railway_casing_side:['353441','c69143'],
  shadow_steel_casing:['272331','514964'],creative_casing:['1d152a','995397'],
  linear_chassis_side:['553322','858788',0],secondary_linear_chassis_side:['835c38','858788',90],
  linear_chassis_end:['af8956','858788',0],linear_chassis_end_sticky:['6ba94f','858788']
};

function casing(ctx,key,linked) {
  const {plank,gel,rolled,grid,surround,connected,rectangle,turn,shade,bolt,polygon}=kit(ctx);
  const [field,metal,grain]=shapes[key];
  const creative=key==='creative_casing';
  const core=grain===undefined?key.endsWith('sticky')?gel():rolled(field):plank(field,grain);
  function draw(mask) {
    if(creative)return grid(mask);
    let body=core;
    if(key==='linear_chassis_side'||key==='secondary_linear_chassis_side') {
      for(const i of [0,2])if(!(mask&1<<i))body+=turn(90*i,rectangle(0,0,128,21,shade(metal,-22))+
        rectangle(0,0,128,16,metal)+rectangle(0,6,128,2,shade(metal,34)));
    }
    if(key==='shadow_steel_casing') {
      for(let i=0;i<4;i++)if((mask&1<<i)&&(mask&1<<((i+1)%4))) {
        body+=turn(90*i,polygon([[91,0],[97,0],[128,31],[128,37]],metal));
      }
    }
    const chassis=key.includes('chassis');
    body+=surround(mask,metal,chassis?11:14,chassis||key.startsWith('railway'));
    if(key==='railway_casing') {
      for(let i=0;i<4;i++)if(!(mask&1<<i)&&!(mask&1<<((i+1)%4))) {
        body+=turn(i*90,polygon([[95,10],[117,10],[117,32]],metal)+bolt(110,18,6,shade(metal,16)));
      }
    }
    return body;
  }
  return linked?connected(ctx.sheet,creative?'rectangle':'omni',draw):draw(0);
}

function machine(ctx,name) {
  const {rectangle,bevel,shade,slab,plank,oak,dark,steel,iron,brass,black,gel,casing,panel,fit,turn,strap,bolt,
    tube,bearing,surround,fill,signal,board,polygon}=kit(ctx);
  if(name.startsWith('andesite_casing_')) {
    const very=name.endsWith('very_short'),piston=name.endsWith('piston'),y=very?57:38;
    return fill(black)+strap(0,0,128,26,steel,24)+fit(0,y,128,128-y,casing())+
      (piston?slab(39,50,50,64,iron)+bearing(64,81,20,steel):'');
  }
  if(name==='gearbox'||name==='brass_gearbox'||name==='machine_base_top') {
    const gold=name.startsWith('brass');
    return casing(gold?dark:oak,gold?brass:steel,0,gold?0:90)+bearing(64,64,34,iron);
  }
  if(name==='gearbox_top'||name==='smooth_dark_log_top')return ctx.use('timber')({
    color:name==='gearbox_top'?oak:dark,endgrain:true,turns:2.2})+
    (name==='gearbox_top'?surround(0,steel,12,false):'');
  if(name.startsWith('radial_chassis_')) {
    const end=name.endsWith('end');
    return (name.endsWith('sticky')?gel():plank(end?dark:'b28a53',0))+
      surround(end?10:5,end?'8b6540':steel,16,!end);
  }
  if(name==='bearing_top'||name==='cart_assembler_top')return gel()+surround(0,steel,16)+
    (name==='bearing_top'?strap(0,54,128,17,iron,18)+tube(55,0,17,128,iron,18):bearing(64,64,31,steel));
  if(name==='cart_assembler_side')return plank(dark)+surround(10,iron,30,false);
  if(name.endsWith('bearing_side')) {
    const clock=name.startsWith('clock'),wind=name.startsWith('wind');
    return plank(clock?dark:wind?'494246':oak)+surround(10,clock?brass:steel,15,false)+
      strap(0,0,128,29,iron,21)+bolt(64,12,8,steel)+slab(43,47,42,53,clock?brass:steel)+bolt(64,75,10,iron);
  }
  if(name==='clutch_on'||name==='clutch_off')return casing()+signal(14,48,100,32,name.endsWith('on'))+
    board(31,0,66,47,oak)+board(31,81,66,47,oak);
  if(name.startsWith('gearshift_')||name.startsWith('sequenced_gearshift')) {
    const seq=name.startsWith('sequenced'),level=seq?Number(name.slice(-1))||0:name.endsWith('on')?5:0;
    let body=casing(seq?dark:oak,seq?brass:steel,0,90);
    for(const x of [14,97])for(let i=0;i<5;i++)body+=signal(x,102-19*i,17,18,i<level);
    return body+board(36,0,56,128,seq?dark:oak);
  }
  if(name.startsWith('adjustable_chain_gearshift')) {
    return casing(oak,steel,10,0)+strap(0,30,128,68,dark,22)+slab(22,29,84,69,oak)+
      signal(39,42,50,45,name.endsWith('powered'));
  }
  if(name.startsWith('encased_chain_drive')) {
    if(name==='encased_chain_drive') {
      let body=casing(oak,steel,10,0);
      for(let x=-6;x<128;x+=28)body+=slab(x,50,30,28,dark)+slab(x+5,56,20,16,iron,-25);
      return body;
    }
    const middle=name.endsWith('middle');
    return casing(oak,steel,middle?10:2,0)+rectangle(middle?0:60,52,middle?128:68,24,black)+bearing(64,64,32,iron);
  }
  if(name.startsWith('gantry_shaft')) {
    const color=name.includes('powered')?'b72b22':'591b18';
    let body=tube(0,0,128,128,color,31);
    for(let i=-2;i<=3;i++) {
      const y=i*64;
      body+=polygon([[0,y],[128,y-64],[128,y-41],[0,y+23]],shade(color,17))+
        polygon([[0,y+23],[128,y-41],[128,y-31],[0,y+33]],shade(color,-19));
    }
    return name.endsWith('flipped')?ctx.use('core').group('translate(128 0) scale(-1 1)',body):body;
  }
  throw Error('Missing drivetrain '+name);
}

module.exports=function casings(add) {
  for(const name of Object.keys(shapes)) {
    const omni=name!=='creative_casing';
    add(name,ctx=>casing(ctx,name));
    add(name+'_connected',ctx=>casing(ctx,name,true),omni?'sheet':'opaque',
      omni?{layout:'Create',borders:true}:{});
  }
  for(const name of ['fluid_tank','fluid_tank_top','fluid_tank_inner','creative_fluid_tank']) {
    add(name,ctx=>ctx.use('legacy/hydraulics').tank(ctx,kit(ctx),name));
    add(name+'_connected',ctx=>ctx.use('legacy/hydraulics').tank(ctx,kit(ctx),name,true),
      name.endsWith('tank')?'opaque':'cutout');
    if(name.endsWith('tank'))for(const single of [true,false]) {
      add(name+'_window'+(single?'_single':''),
        ctx=>ctx.use('legacy/hydraulics').window(kit(ctx),name,single),'cutout');
    }
  }
  for(const key of ['andesite_encased_cogwheel_side','brass_encased_cogwheel_side','crafter_side']) {
    for(const linked of [true,false])add(key+(linked?'_connected':''),ctx=>{
      const {connected,brass,dark,steel,oak,board,tube,strap}=kit(ctx);
      const gold=!key.startsWith('andesite'),metal=gold?brass:steel;
      const draw=mask=>board(0,0,128,48,gold?dark:oak)+board(0,80,128,48,gold?dark:oak)+
        strap(0,0,128,16,metal,28)+strap(0,112,128,16,metal,28)+
        (mask&2?'':tube(0,0,16,128,metal,21))+(mask&8?'':tube(112,0,16,128,metal,22))+
        (key==='crafter_side'?strap(0,17,128,30,brass,20):'');
      return linked?connected(ctx.sheet,'horizontal',draw):draw(0);
    },'cutout');
  }
  for(const name of ['andesite_casing_piston','andesite_casing_short','andesite_casing_very_short',
    'gearbox','brass_gearbox','machine_base_top','gearbox_top','smooth_dark_log_top','radial_chassis_end',
    'radial_chassis_side','radial_chassis_side_sticky','bearing_top','cart_assembler_side','cart_assembler_top',
    'mechanical_bearing_side','windmill_bearing_side','clockwork_bearing_side','clutch_on','clutch_off',
    'gearshift_on','gearshift_off','sequenced_gearshift','sequenced_gearshift_1','sequenced_gearshift_2',
    'sequenced_gearshift_3','sequenced_gearshift_4','sequenced_gearshift_5','adjustable_chain_gearshift',
    'adjustable_chain_gearshift_powered','encased_chain_drive','encased_chain_drive_middle','encased_chain_drive_end',
    'gantry_shaft','gantry_shaft_flipped','gantry_shaft_powered','gantry_shaft_powered_flipped']) {
    add(name,ctx=>machine(ctx,name));
  }
};

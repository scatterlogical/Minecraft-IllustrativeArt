'use strict';
const fluids={
  biofuel:['723796','c285dd'],essence:['70ae32','d6f775'],ether_gas:['8bc3cf','defefe'],latex:['dfddd3','fffffd'],
  meat:['95542e','d1844c'],milk:['c9c7c5','fefcfa'],pink_slime:['d68ace','fce4f4'],raw_ore_meat:['bd9178','f6d7b0'],
  sewage:['9f5018','c66e25'],sludge:['471379','8f37c1']
};
function animate(ctx,key,index,phase) {
  const {rectangle,move,shade,bevel,polygon,turn,spiral}=ctx.use('core');
  const {bolt,strap,tube,disk}=ctx.use('hardware');
  const {compose}=ctx.use('surface');
  const {lip,back,window,slots,cap,skin,iron,rubber,slate,lamp,colors,stamp,scale}=ctx.use('composition/workcase');
  const {rotor,roller}=ctx.use('pilot/machining');
  const {prism}=ctx.use('pilot/flux');
  const angle=phase*360;
  const pulse=(1-Math.cos(phase*2*Math.PI))*0.5;
  if(key.startsWith('fluids/')) {
    const name=key.slice(7).replace(/_(still|flow)$/,'');
    const [color,glow]=fluids[name];
    const flow=key.endsWith('_flow');
    const [seed,bubbles,bands,depth]={
      biofuel:[41,9,6,13],essence:[823,16,4,15],ether_gas:[76,0,7,9],latex:[57,0,4,12],meat:[539,6,3,13],
      milk:[31,0,3,6],pink_slime:[803,12,4,14],raw_ore_meat:[81,17,5,17],sewage:[714,5,4,11],sludge:[28,7,5,15]
    }[name];
    return ctx.use('fluid')({color,glow,flow,phase,bubbles,depth,seed,opacity:name==='milk'?180/255:1,
      bands:flow?bands+1:bands});
  }
  if(key.startsWith('conveyor_color')) {
    // White carrier, tinted by the block. The .mcmeta reverses frame selection on descending runs.
    return rectangle(16,0,96,128,'e1e6ed')+slots(5,i=>strap(16,(i-phase)*32,96,30,'e3e8ee',32));
  }
  const casing=back()+lip(8,8,112,112,'abb2bc',6);
  const lit=shade('9e3f4b',pulse*120-65);
  if(key==='animal_growth_increaser_front') {
    return casing+scale(23,28,82,82,stamp('pig',lit))+slots(3,i=>lamp(28+36*i,100,lit));
  }
  if(key==='animal_resource_harvester_back') {
    return casing+window(18,18,92,92,shade('351518',pulse*72))+
      turn(angle,spiral(64,64,38,40,1.6,8,lit));
  }
  if(['animal_independence_selector_front_back','animal_stock_increaser_front_back'].includes(key)) {
    const tone=key.startsWith('animal_stock')?'e9527b':'b070ec';
    const c=shade(tone,26*pulse);
    return casing+turn(angle,slots(4,i=>turn(i*90,bevel(57,21,14,36,3,3,c))))+
      disk(64,64,27+pulse*8,c,8,-38,6)+prism(64,64,17+pulse*6,'fff2ff');
  }
  if(['block_destroyer_back','block_placer_back'].includes(key)) {
    const gap=key.includes('destroyer')?pulse:1-pulse;
    return casing+bevel(18,17,46-35*gap,94,3,4,iron)+bevel(64+35*gap,17,46-35*gap,94,3,4,iron)+
      tube(24,25,5,78,slate,22)+tube(99,25,5,78,slate,22);
  }
  if(['crop_recolector_back','tree_fluid_extractor_back','mob_slaughter_factory_back'].includes(key)) {
    const arm=key.startsWith('tree')?'8c664f':key.startsWith('crop')?'849775':'8b474d';
    const edge=key.startsWith('tree')?7:key.startsWith('crop')?5:3;
    const cutter=polygon([[56,62],[36,32],[47,21],[64,19],[56,30],[71,57]],arm)+
      polygon([[37,32],[47,21],[64,19],[49,26],[42,36]],shade(arm,72))+
      polygon([[52,58],[36,32],[42,36],[60,56]],shade(arm,-28));
    return casing+turn(angle/edge,slots(edge,i=>turn(i*360/edge,cutter)))+
      disk(64,64,18,slate,8)+bolt(64,64,12,iron);
  }
  if(key==='dye_mixer_front') {
    const paints=['bd3447','ef8d36','dfc147','6fc042','3c9881','5b80c2','663697','994991','d64b77','b53e50'];
    return skin()+lip(15,31,98,39)+slots(10,i=>rectangle(24+i*8,39,8,23,paints[(index+i)%10]))+
      strap(44,76,40,9,paints[index],23);
  }
  if(key==='energy_field_provider_side'||key==='laser_drill_back') {
    const laser=key.startsWith('laser');
    const c=shade(laser?'3690a8':'327589',pulse*117);
    return back()+lip(18,14,92,90,slate)+slots(laser?1:3,i=>tube(laser?52:27+27*i,24,laser?24:18,70,c,41))+
      lamp(64,114,shade(colors.red,pulse*54));
  }
  if(['fluid_pump_bottom','water_resources_collector_bottom','mob_detector_back'].includes(key)) {
    const c=key.startsWith('mob')?'bf4056':'73d4eb';
    return casing+rotor(64,64,44,phase)+disk(64,64,17+pulse*8,c,8,-32,5)+prism(64,64,13,'ecebf2');
  }
  if(key.startsWith('reactor_')) {
    const c=index?'217579':'633683';
    if(key.includes('front'))return skin(c)+window(30,11,68,30,'b0e6f4')+window(19,47,90,44,c);
    if(key.includes('side'))return skin(c)+window(29,18,70,66,c)+prism(64,51,21,shade(c,28),6);
    return casing+disk(64,64,41,c,8,22,5)+spiral(64,64,34,33,2,9,shade(c,32));
  }
  if(key==='ore_fermenter'||key==='plant_interactor_front') {
    const plant=key.startsWith('plant');
    const c=plant?'62a966':'a2724e';
    return casing+slots(4,i=>roller(19+23*i,20,19,88,phase+(i%2)*0.5,c));
  }
  if(key==='plant_fertilizer_back') {
    const soil=rectangle(18,17,92,94,shade('354f24',pulse*44))+
      slots(3,i=>scale(18+i*31,61-pulse*33,29,35+pulse*28,stamp('seed','88ba43')));
    return casing+soil+strap(18,93,92,13,iron,23);
  }
  if(key==='mob_relocator_back')return casing+turn(angle/4,slots(4,i=>turn(90*i,
    polygon([[56,26],[64,15],[72,26],[72,48],[56,48]],shade(iron,pulse*74)))))+prism(64,64,15,slate);
  if(['ore_sieve','ore_processor_front','material_stonework_front','froster'].includes(key)) {
    const [color,count]={ore_sieve:['aa7045',5],ore_processor_front:['7e7977',3],
      material_stonework_front:['99938c',4],froster:['69b1d3',4]}[key];
    const bars=slots(count+1,i=>strap(23+(i%2)*3,38+(i+phase-1)*24/count,81,22/count,color,26));
    return skin()+lip(16,27,96,44)+compose({body:bars,mask:'M24 35H104V63H24Z'})+lamp(64,81,shade(color,pulse*31));
  }
  throw Error('Unbound movement '+key);
}
module.exports=animate;

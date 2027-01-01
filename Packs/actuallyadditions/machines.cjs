'use strict';
const graphite='464c57',tin='939ca4',iron='757982',charcoal='20212a',black='0d1016';
const red='cb3335',amber='f8cf49',blue='447ad4',green='5ece6a',violet='8c54ba',ivory='dfdeda';
function machine(ctx,key,index,t) {
  const {rectangle,polygon,move,shade,turn,bevel}=ctx.use('core');
  const {bolt,strap,disk,tube}=ctx.use('hardware');
  const {cap,back,lip,window,scale,slots,lamp,stamp,ring}=ctx.use('composition/workcase');
  const {prism,socket,radial}=ctx.use('pilot/flux');
  const {grate,rotor,roller}=ctx.use('pilot/machining');
  const {compose}=ctx.use('surface');
  const base=cap(graphite);
  const chamber=(size=80,color=black)=>base+window(64-size/2,64-size/2,size,size,color);
  const pane=(x,y,w,h,c)=>window(x,y,w,h,c);
  const vent=(x,y,w,h,n=3)=>grate(x,y,w,h,n);
  const light=(x,y,c)=>lamp(x,y,c);
  const pulse=(1-Math.cos(t*Math.PI*2))/2;
  const led=c=>strap(25,92,78,12,c,19);
  const meter=(x,c=red)=>lip(x,17,30,94)+slots(4,i=>strap(x+6,26+19*i,18,16,shade(c,35-i*14),20));
  const toggle=(x,up,c)=>lip(x,21,34,84)+tube(x+10,33,14,58,c,26)+strap(x+3,up?28:79,28,19,tin,25);
  const chip=c=>base+window(23,26,82,66)+prism(64,59,23,c,7)+led(shade(c,-36));
  const divider=base+strap(17,28,94,15,iron,23)+strap(17,85,94,15,iron,23);
  function fire(x,y,w,h) {
    const firebody=slots(5,i=>{
      const x=6+i*25,top=20+23*Math.sin(i*4+t*2*Math.PI);
      return polygon([[x-6,128],[x,top+46],[x+12,top],[x+16,top+32],[x+31,31+top],[x+27,128]],'ee531b')+
        polygon([[x+4,128],[x+12,top+43],[x+23,128]],'ffdc4c');
    });
    return scale(x,y,w,h,compose({body:firebody,mask:'M0 0H128V128H0Z'}));
  }
  if(key.startsWith('base_texture')) {
    switch(key) {
      case 'base_texture':return base;
      case 'base_texture_arrow':return base+scale(31,32,66,66,stamp('arrow',iron));
      case 'base_texture_back':return base+strap(25,88,37,7,tin,28);
      case 'base_texture_large':return chamber(94);
      case 'base_texture_panel':return base+bevel(23,23,82,82,4,5,iron,26)+
        radial(bolt(34,34,6,graphite))+bevel(51,51,26,26,2,4,graphite,-22);
      case 'base_texture_small':return chamber(64);
      case 'base_texture_vent':return base+vent(14,17,61,49,4);
      default:throw Error(key);
    }
  }
  if(key.startsWith('animal_feeder_side_')) {
    const animal=key.slice(19);
    const face={pig:'e19496',chicken:'e6ddcb',cow:'775d50',sheep:'c3b4a5'}[animal];
    if(!face)throw Error(key);
    let body=base+lip(16,18,96,96,iron)+bevel(22,24,84,84,9,6,face,19);
    if(animal==='sheep')body+=radial(disk(38,37,17,ivory,6,16,3));
    if(animal==='cow')body+=polygon([[24,28],[47,24],[61,45],[48,77],[24,68]],'383232')+
      polygon([[103,48],[78,37],[76,24],[97,24]],'392d2b');
    body+=slots(2,i=>disk(44+40*i,50,8,black,6)+disk(42+40*i,47,3,ivory,5));
    if(animal==='chicken')return body+bevel(50,78,28,26,4,4,red)+bevel(37,63,54,20,4,5,amber);
    return body+bevel(35,63,58,29,6,5,animal==='pig'?'d87e85':'b49784')+
      slots(2,i=>disk(49+30*i,78,5,black,5));
  }
  if(key.startsWith('phantomface_')) {
    const [c,mark]={breaker:[red,'mine'],energy:['a92b3f','power'],liquid:[blue,'water'],
      placer:[green,'arrow'],redstone:['ed3731','pin'],standard:['24bda5','rod']}[key.slice(12)];
    return cap('736353')+bevel(14,14,100,100,6,6,c,28)+window(21,21,86,86,shade(c,-72))+
      scale(30,30,68,68,stamp(mark,shade(c,50)));
  }
  const tool=/^block_(breaker|placer|dropper)_(side|front)(_extended)?$/.exec(key);
  if(tool) {
    const c={breaker:red,placer:green,dropper:blue}[tool[1]],extended=!!tool[3];
    if(tool[2]==='side') {
      return divider+slots(3,i=>extended?tube(33+24*i,37,15,54,c,31):strap(30+24*i,54,19,20,c,29));
    }
    return divider+light(101,27,green)+strap(14,56,100,16,iron,28)+
      socket(64,64,extended?34:26,c,iron)+scale(44,44,40,40,stamp(tool[1]==='breaker'?'mine':'arrow',ivory));
  }
  const fluid=/^fluid_(collector|placer)_(side|front)$/.exec(key);
  if(fluid) {
    const c=fluid[1]==='collector'?red:green;
    if(fluid[2]==='side')return divider+strap(23,53,82,22,c,27);
    return base+ring(43,iron,8)+radial(bolt(64,29,5,c))+prism(64,64,20,c)+light(100,26,green);
  }
  switch(key) {
    case 'advanced_esd_side':return cap(iron)+bevel(20,20,88,88,5,6,ivory)+socket(64,64,33,black,red);
    case 'advanced_esd_top':return cap(iron)+bevel(20,20,88,88,5,6,ivory)+bevel(34,34,60,60,2,6,red,-30)+
      bevel(42,42,44,44,2,4,charcoal);
    case 'atomic_reconstructor_front':return chamber(68)+socket(64,64,24,'6fc7e1')+
      light(27,26,amber)+light(101,103,green);
    case 'atomic_reconstructor_side':return base+scale(33,30,62,70,stamp('power',amber))+light(102,26,green);
    case 'battery_box_side':return base+pane(9,26,110,62,'223128')+
      slots(4,i=>tube(24+i*19,48,15,29,i>1?green:red,26))+strap(22,36,84,9,green,28);
    case 'battery_box_top':return base+radial(bevel(50,12,28,36,5,5,red,24)+bolt(64,25,7,tin))+ring(27,iron);
    case 'bioreactor_front':return base+light(30,72,green)+light(49,72,green)+light(68,72,green)+led('f3e3a6');
    case 'bioreactor_side':return chamber(88)+rotor(64,64,33,0.08)+prism(64,64,18,'71864b');
    case 'bioreactor_top_animation':return back('283225')+prism(64,64,32,shade('78f153',index*-55),8);
    case 'coal_generator_fire_animated':return rectangle(0,0,128,128,charcoal)+fire(8,3,112,50)+fire(20,61,88,58);
    case 'coal_generator_front':return base+pane(10,20,108,38,'835337')+vent(12,56,104,61,3);
    case 'crusher_front':case 'crusher_front_double':return base+toggle(79,key.endsWith('double'),red)+
      light(26,26,green)+light(43,26,key.endsWith('double')?amber:charcoal)+socket(40,82,19,red);
    case 'crusher_side':return chamber(103)+radial(bolt(26,26,5,iron));
    case 'crusher_rotation_animation':return rectangle(0,0,128,128,charcoal)+
      slots(3,i=>roller(32+21*i,30,21,68,t+(i%2)*0.5,tin));
    case 'display_stand_side':return base+led('107c50')+light(64,105,green);
    case 'display_stand_top':return back('256757')+ring(49,iron)+radial(bolt(64,22,7,'b34243'))+prism(64,64,24,red);
    case 'empowerer_side':return base+strap(25,75,78,18,charcoal,30)+slots(3,i=>light(42+i*22,84,i?green:ivory));
    case 'empowerer_top':return base+radial(strap(33,20,62,9,tin,27)+bolt(30,26,7,red))+ring(31,iron);
    case 'energizer_side':case 'enervator_side':return base+meter(28,amber)+toggle(71,key==='energizer_side',red);
    case 'energizer_top':case 'enervator_top':return base+toggle(79,key==='energizer_top',red)+
      light(26,28,green)+light(45,28,amber)+socket(40,78,19,key==='energizer_top'?red:amber);
    case 'exp_solidifier_side':return chamber(75)+prism(64,64,26,'1bdfa5');
    case 'exp_solidifier_top':return chamber(105)+prism(64,64,44,'39d597',8);
    case 'farmer_front':return chamber(88);
    case 'farmer_front_animation':return rectangle(0,0,128,128,charcoal)+rotor(64,64,22,t)+bolt(64,64,7,tin);
    case 'farmer_top_animation':return rectangle(0,0,128,128,charcoal)+rotor(64,64,27,t)+bolt(64,64,9,green);
    case 'feeder_top':return chamber(83,'a49046')+slots(3,i=>tube(41+i*18,37,12,54,'d9b64a',22));
    case 'firework_box_side':return chamber(76,red)+turn(43,strap(54,21,20,86,ivory,24));
    case 'firework_box_top':return base+radial(socket(43,43,17,red,tin));
    case 'generator_top':return base+vent(26,25,76,78,4)+strap(29,49,70,8,'957756',28);
    case 'heat_collector_glow_animated':return rectangle(0,0,128,128,'3c1327')+
      prism(64,64,31,shade('b6242f',index*-54),7);
    case 'heat_collector_side':return base+slots(4,i=>strap(23,22+22*i,82,17,tin,29));
    case 'iron_casing':return cap(tin)+slots(2,i=>tube(i*102+5,7,16,114,'81644d',28));
    case 'item_interface_hopper':return base+vent(16,17,96,49,4)+window(54,66,54,43)+bolt(26,89,11,'ac7a44');
    case 'item_interface_side':case 'item_interface_top':return chamber(93,'785535')+
      (key.endsWith('side')?slots(2,i=>tube(42+30*i,29,14,70,tin,24)):radial(strap(47,29,34,15,tin,26)));
    case 'lamp_controller_front':return chamber(82)+socket(64,64,23,red);
    case 'lamp_controller_side':return base+toggle(78,true,tin)+light(29,36,red)+light(29,63,green);
    case 'lava_factory_top_animation':return rectangle(0,0,128,128,'63231c')+fire(30,28,68,70);
    case 'leaf_gen_animated':return back('242927')+turn(90*t,radial(ctx.use('composition/grove').leaf(64,64,
      '779347',25,0.95)))+bolt(64,64,6,iron);
    case 'leaf_gen_front':return chamber(92)+radial(ctx.use('composition/grove').leaf(64,64,'5c813f',22,1.13))+
      bolt(64,64,9,tin);
    case 'oil_generator_front_animation':return back(graphite)+pane(18,54,91,48,'726d43')+
      strap(26,78-pulse*13,76,14,'85adaa',23)+light(88,40,shade(amber,pulse*35));
    case 'oil_generator_top_animation':return ctx.use('fluid')({color:'857647',glow:'a89959',phase:t,bubbles:5});
    case 'player_interface':return chamber(91,'ab7251')+strap(25,44,78,9,'4a2b21',24)+
      slots(2,i=>pane(28+i*40,50,32,30,'82aa6e'))+bevel(54,57,20,38,2,4,'976049');
    case 'powered_furnace_front':return base+slots(2,i=>window(18+i*48,23,44,42))+window(18,68,92,40);
    case 'powered_furnace_front_animation':return back(charcoal)+strap(31,81,65,22,shade('7d1729',index*86),28);
    case 'powered_furnace_top':return base+meter(79,'b92f41')+vent(16,23,53,82,4)+light(27,20,green);
    case 'ranged_collector_glow':return back(charcoal)+prism(64,64,43,shade('37aa9e',-42*index),7);
    case 'shock_absorber_springs':return base+socket(26,23,15,amber)+
      slots(5,i=>tube(19+19*i,39,13,47,tin,31))+strap(17,83,95,8,iron,24);
    case 'vertical_digger_front':return base+toggle(18,true,tin)+toggle(78,false,tin)+light(84,26,green);
    case 'vertical_digger_side_a':return cap(tin)+bevel(26,25,76,77,5,6,iron,-23);
    case 'vertical_digger_top_animation':return back(charcoal)+rotor(64,64,32,t/4)+bolt(64,64,8,tin);
    case 'wood_casing':return ctx.tile('oak',{boards:3,color:'906039',grain:3})+radial(bolt(13,13,10,tin));
    default:throw Error('Unassigned machine '+key);
  }
}
module.exports=machine;

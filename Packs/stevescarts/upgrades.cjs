'use strict';
// The actual face is only 10 by 10 model units. Render the symbol locally, then fit it to that space.
function upgrades(ctx,key) {
  const {bevel,polygon,rectangle,turn}=ctx.use('core');
  const {prism,inset}=ctx.use('pilot/flux');
  const {disk,tube,bolt,strap}=ctx.use('hardware');
  const {path,fill}=ctx.use('surface');
  const {text}=ctx.use('pilot/terminal');
  const dark='342f32',coal='534e4f',iron='a7a4a0',gilt='d99334',wood='885133',red='be2425';
  const symbol=()=>{
    switch(key) {
      case 'batteries_icon':return bevel(53,18,22,19,4,4,iron)+bevel(38,28,52,80,7,5,dark)+
        tube(43,34,42,68,coal,21)+strap(42,30,44,19,'cd6332',25)+
        path('M65 49L51 76H62L58 96L79 66H67L74 49Z','fed65a');
      case 'cart_crane_icon':return strap(28,90,62,14,gilt,24)+tube(46,34,15,62,gilt,26)+
        polygon([[30,69],[47,32],[101,32],[69,22],[40,20]],gilt)+strap(21,32,84,12,gilt,24)+
        rectangle(84,44,5,33,coal)+path('M81 73L94 73L92 81L99 91L93 102L75 101L69 88L80 93L88 90Z',dark);
      case 'cart_deployer_icon':return bevel(23,23,82,60,5,8,coal)+bevel(31,34,66,49,4,7,dark,-30)+
        [65,83,102].map(y=>strap(29,y,70,10,wood,19)).join('')+tube(35,57,10,54,iron,30)+
        tube(84,57,10,54,iron,30)+strap(24,26,80,22,'706969',22);
      case 'cart_modifier_icon':return turn(42,tube(54,34,18,74,wood,28)+strap(22,27,65,23,iron,39)+
        strap(19,21,29,37,coal,26)+bolt(63,38,6,'83725f'));
      case 'co2_friendly_icon':return ctx.use('composition/grove').leaf(66,85,'378044',-41,1.6)+
        ctx.use('composition/grove').leaf(63,95,'5b9739',41,1.5)+bevel(23,91,83,8,3,3,'508236');
      case 'creative_mode_icon':return text(39,31,8,'C','8c4225')+text(37,27,8,'C',gilt)+prism(87,65,10,'f9ca57');
      case 'entropy_icon':return turn(-36,disk(64,64,41,dark,7,33,8)+prism(64,60,33,'7f4398')+
        prism(54,48,10,'c6aed5'));
      case 'experienced_assembler_icon':return bevel(28,34,72,70,8,6,'906046')+
        rectangle(32,58,65,16,'524050')+bevel(55,61,18,28,4,4,'bc8560')+
        [47,81].map(x=>bevel(x-11,53,22,18,3,4,'ced7c6')+rectangle(x-3,56,8,10,'47734e')).join('')+
        bevel(30,24,68,24,9,6,gilt)+strap(19,43,90,9,'db7027',27);
      case 'generic_engine_icon':return bevel(24,29,80,67,7,5,'706d6e')+disk(50,64,25,dark,7)+
        disk(50,64,17,'918e89',7)+strap(51,59,59,12,coal,34)+tube(77,23,16,33,coal,26)+bolt(50,64,8,iron);
      case 'industrial_espionage_icon':return strap(27,49,74,58,'744227',25)+
        bevel(44,31,40,23,7,6,dark)+bevel(52,38,24,15,2,2,'b9b6b0')+
        strap(23,48,82,24,coal,26)+bevel(57,63,14,22,3,4,gilt);
      case 'manager_bridge_icon':return bevel(24,26,80,77,6,6,dark)+
        [0,1,2].map(y=>[0,1,2].map(x=>prism(43+x*21,44+y*20,9,red)).join('')).join('');
      case 'module_input_icon':return bevel(26,40,76,62,5,5,wood)+
        [0,1].map(i=>strap(32,63+i*16,64,16,'b7733e',19)).join('')+
        strap(23,31,82,28,'c6853f',28)+bevel(56,47,16,25,3,4,iron);
      case 'module_knowledge_icon':return ['9d3540','386884','458e77','b08337'].map((c,i)=>
        bevel(26+19*i,34-i%2*8,18,65+i%2*8,4,4,c)+rectangle(28+19*i,83,14,6,'e2b762')).join('');
      case 'new_era_icon':return [0,1].map(i=>turn(i*180,path('M58 23L20 65L54 106L59 83L42 65L60 43Z',
        i?'424694':gilt))).join('');
      case 'power_crystal_icon':return disk(64,66,38,'285142',8)+prism(64,61,37,'3aae6f');
      case 'production_line_icon':return bevel(23,64,82,33,5,6,'504a4b')+strap(18,54,92,11,dark,24)+
        [34,64,94].map(x=>bevel(x-10,32,20,21,4,4,'7b6250')+bolt(x,80,9,iron)).join('');
      case 'quick_demolisher_icon':return turn(-42,tube(55,24,16,83,wood,27)+
        path('M18 53L23 34L44 22L88 25L111 40L114 57L84 42L45 41Z',coal)+strap(55,22,17,22,iron,33));
      case 'redstone_control_icon':return prism(64,59,32,'bb1d22',5)+
        [30,88,55].map((x,i)=>prism(x,83+i*4,12,'c92125')).join('');
      case 'solar_panel_icon':case 'solar_panel_icon_active':
        return bevel(21,25,86,77,8,6,key.endsWith('active')?'efbe39':coal)+
          Array.from({length:9},(_,j)=>bevel(30+j%3*23,33+Math.floor(j/3)*21,22,20,1,3,'435799')).join('')+
          polygon([[29,85],[74,33],[91,33],[46,86]],'95d6ea',0.49);
      case 'thermal_engine_icon':return bevel(26,28,76,75,9,8,coal)+bevel(35,35,58,60,7,5,dark)+
        path('M52 91L38 77L47 55L59 66L68 37L87 67L82 83L70 92Z','e5421b')+
        path('M61 93L50 78L66 62L73 80L69 93Z','ffcf4c');
      default:throw Error(key);
    }
  };
  return fill('aca69c')+inset(24,24,80,80,fill(coal)+bevel(2,2,124,124,7,8,'c3c0b8',26)+symbol());
}
module.exports=upgrades;

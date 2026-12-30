module.exports=k=>{
  const {paint:p,place,steel,brass,amber,wood,leaf,grey,teal,violet,cloth,at,rot,around,rect,poly,line,
    oct,nut,rail,cog,fan,rod,chip,raw,drill,ingot,dust,plate,battery,ring,wire,bar,coil,bolt,ramp,color,fluids}=k
  const bucket=p(steel,[
    [3,'M6 32 L24 18 98 14 121 29 104 103 86 117 40 115 21 101Z',4],
    [2,'M20 50 L57 61 110 47 102 102 85 115 41 113 24 101Z'],
    [1,'M84 55 L109 50 101 99 85 112 44 110 29 98 69 102Z'],
    [4,'M17 45 L34 54 39 101 26 95Z M44 57 L52 60 54 89Z'],
    [5,'M10 31 L24 20 86 16 34 24 21 34 16 55Z'],
    [0,'M11 33 L28 23 97 20 116 30 96 50 40 55Z']
  ])+nut(steel,25,57,15)+nut(steel,105,55,15)
  const content=m=>p(m,[
    [3,'M16 34 L31 28 95 24 112 31 94 47 42 51Z'],
    [1,'M18 33 L34 29 95 24 106 30 69 30 51 35Z'],
    [4,'M28 39 L61 32 53 37 91 35 66 42 39 45Z M88 44 L103 35 94 45Z'],
    [5,'M34 40 L50 36 40 41Z']
  ])
  // Inventory badges identify material families, even for identical registered colours.
  const badge=(key,m,gas)=>{
    const drop=poly(m,3,'0 -20L14 -2 13 10 4 16 -7 15 -14 6 -12 -4',3)+poly(m,5,'-2 -11L-7 4 -9 0')
    const bead=(x,y,d)=>place(x-d/2,y-d/2,d,oct(m,10))
    const bubbles=bead(-7,6,21)+bead(9,-9,17)+bead(9,11,10)
    const flash=poly(m,4,'2 -19L-15 3 -4 3 -9 19 15 -5 4 -5 10 -19',3)
    const snow=k.sun(6,line('M0 0V-50 M-13 -36L0 -22 13 -36',m,6))
    const flame=poly(m,3,'-16 7L-13 -12 -6 -6 0 -20 8 -3 13 -8 17 8 6 16 -6 16',3)+
      poly(m,5,'-5 12L0 -1 6 11')
    const heat=around(3,i=>k.stroke(`M${i*11-12} 14l5 -10 -5 -9 5 -9`,m[4],5))
    const mark=/acid|hydroxide/.test(key)?at(0,-4,drop,0,.77)+rail(steel,-16,12,32,6):
      /steam$/.test(key)?heat:/plasma|molten|matter/.test(key)?flash:
      /rubber|glue|nylon|^poly/.test(key)?place(-17,-17,34,ring(m)):
      /solution/.test(key)?bead(-8,6,18)+bead(9,6,18)+bead(0,-8,18):
      /cryofluid|liquid_air/.test(key)?place(-21,-21,42,snow):
      /diesel|fuel|naphtha/.test(key)?flame:gas?bubbles:drop
    const band=/sulfuric|acid/.test(key)?amber:/high_pressure|boosted/.test(key)?wood:
      /steam_cracked|raw_/.test(key)?steel:/plant|bio/.test(key)?leaf:null
    return at(64,81,place(-24,-24,48,oct(steel,6))+place(-21,-21,42,oct([steel[0],...m.slice(0,5)]))+
      at(0,0,mark,gas?180:0,.86)+(band?rail(band,19,-9,18,14)+rail(band,-37,-9,18,14):''))
  }
  const pcb=(m,level)=>rot(-12,rail(m,19,20,89,88)+around(4,i=>
    rect(32+i*14,97,8,16,brass[4])+rect(35+i*14,32,9,14,steel[4]))+
    line('M28 44V78H44V96 M71 96V84H97V56 M58 96V32',brass,3)+
    (level?rail(steel,37,46,51,33)+rect(43,51,38,19,m[1])+
      around(level,i=>rect(46+i*7,54,4,12,m[4])):''))
  const cells=(m,n)=>around(n,i=>at(0,i*23,rail(m,21,22,86,17)))
  const torus=(m,n)=>rot(-35,rail(steel,36,9,57,108)+cells(m,n)+nut(m,64,20,18))
  const pump=(m,fanBlade)=>rot(-24,rail(m,22,9,39,96)+rail(steel,15,10,55,15)+
    rail(m,43,58,75,31)+rail(steel,99,53,19,42)+place(7,23,95,oct(m))+
    place(23,36,67,fanBlade?fan(steel):cog(steel))+nut(brass,55,70,20))
  const canister=m=>rail(m,25,12,76,105)+rail(steel,18,18,88,16)+rail(steel,19,90,88,18)+
    place(32,31,62,fan(m))+nut(brass)
  const chest=m=>p(m,[
    [3,'M10 29 L41 10 49 29 73 30 86 10 119 25 109 57 96 52 97 110 66 120 29 110 31 51 15 57Z',4],
    [1,'M32 72 L62 87 96 61 95 108 65 118 31 108Z M87 20 L116 31 108 54 94 49Z'],
    [4,'M12 31 L39 13 43 23 20 36 18 51Z M35 49 L59 58 62 77 40 67Z']
  ])+nut(brass,64,53,36)
  const helmet=m=>p(m,[
    [3,'M14 100 L10 43 44 13 89 9 117 36 114 91 93 109 81 70 40 80 36 117Z',4],
    [1,'M34 61 L86 46 116 49 112 90 95 104 82 68 39 78 34 111Z'],
    [4,'M13 44 L45 15 86 11 58 22 22 56 15 85Z'],
    [5,'M20 40 L43 17 64 16 39 25Z']
  ])+line('M46 68L78 59',teal,6)
  const boot=m=>p(m,[
    [3,'M32 1 L65 7 61 80 9 92 0 71 25 51Z',4],[1,'M3 71 L49 66 63 14 59 78 10 90Z'],
    [4,'M34 4 L56 7 38 12 29 54 3 70 25 48Z']
  ])+nut(brass,39,45,19)
  const prod=key=>({
    analog:leaf,electronic:teal,digital:wood,processing:brass,quantum:violet,steel,basic:steel,
    advanced:teal,highly:violet,turbo:amber,rubber:ramp('514454')
  })[key]
  const circuit=level=>pcb([leaf,teal,wood,brass,violet][level],level+1)
  const grip=rot(42,rail(wood,48,10,28,108)+around(4,i=>rail(steel,45,72+i*10,33,7)))
  const wrench=grip+p(steel,[
    [3,'M50 55 L61 23 94 8 88 28 98 39 120 32 111 62 79 75Z',4],
    [1,'M55 56 L82 57 113 42 109 60 80 72Z'],[5,'M56 47 L63 25 90 12 75 26Z']
  ])
  const handheld=m=>at(18,108,rail(wood,0,-12,81,24),-45)+
    place(15,47,76,oct(m))+place(24,55,60,cog(steel))+nut(brass,52,85,20)
  const mixed=(keys,art)=>keys.map((key,i)=>place([18,2,53][i],[1,39,54][i],73,art(color(key)))).join('')
  const gear={
    wrench,guidebook:rot(-12,rail(wood,18,14,91,100)+rail(k.linen,23,92,82,16)+
      rect(26,20,8,67,brass[3])+place(34,21,65,cog(brass))),
    piston:rot(39,rail(steel,52,10,24,97)+rail(steel,21,10,83,24)+rail(brass,33,62,64,49)),
    air_intake:place(7,7,114,oct(steel))+place(17,17,94,fan(steel)),
    large_heat_exchanger:torus(wood,4),small_heat_exchanger:torus(brass,3),
    cooling_cell:canister(teal),portable_storage_unit:battery(violet),
    conveyor:rot(-28,rail(steel,10,32,107,62)+around(5,i=>rail(brass,16+i*20,37,14,48))),
    robot_arm:line('M19 106 L42 39 97 67',steel,19)+nut(amber,40,39,45)+nut(amber,19,106,30)+
      line('M109 26 L88 61 116 87',brass,12),
    diesel_mining_drill:place(28,2,100,drill(steel))+handheld(wood),
    steam_mining_drill:place(28,2,100,drill(brass))+handheld(steel),steam_mining_drill_handler:handheld(brass),
    diesel_chainsaw:rot(45,rail(steel,52,-3,24,88)+around(6,i=>
      poly(steel,3,`43 ${i*12}l10 10h23l10 -12 -14 8`,3)))+handheld(amber),
    quantum_sword:grip+rot(45,rail(brass,42,95,44,12)+poly(violet,4,'50 96 L50 16 64 -9 78 16 78 96',4)+
      poly(teal,3,'56 89 L64 12 72 89')),
    gravichestplate:chest(violet)+place(40,38,53,fan(teal)),
    diesel_jetpack:place(-2,5,92,battery(steel))+place(40,10,92,battery(wood))+rail(brass,26,47,80,23),
    quantum_chestplate:chest(azure()),quantum_leggings:rail(azure(),19,17,34,98)+rail(azure(),74,17,34,98)+
      rail(steel,12,9,103,33)+nut(brass,64,28,27),
    rubber_sheet:plate(prod('rubber')),red_card_upgrade:pcb(wood,1),
    analog_circuit:circuit(0),electronic_circuit:circuit(1),digital_circuit:circuit(2),processing_unit:circuit(3),
    quantum_circuit:circuit(4),config_card:pcb(amber,1),overdrive_module:pcb(wood,4)+nut(brass,84,34,29),
    capacitor:torus(teal,2),inductor:wire(wood),resistor:rot(-45,rail(steel,0,59,128,10)+
      rail(k.linen,26,44,75,41)+[wood,teal,brass].map((m,i)=>rail(m,38+i*20,46,9,37)).join('')),
    diode:rot(-42,rail(steel,0,60,128,11)+rail(wood,35,43,59,43)+rail(steel,74,41,10,45)),
    transistor:around(3,i=>rail(steel,33+i*25,51,12,65))+rail(steel,19,11,87,59)+nut(teal,62,31),
    op_amp:pcb(cloth,3)+poly(steel,4,'43 51L84 63 43 79',3),
    and_gate:pcb(teal,0)+poly(steel,4,'35 40L67 40 84 54 84 65 68 79 35 79',3),
    or_gate:pcb(leaf,0)+poly(steel,4,'34 40L65 44 90 60 61 78 35 78 47 59',3),
    not_gate:pcb(wood,0)+poly(steel,4,'35 39L72 59 35 80',3)+nut(steel,82,59,21),
    arithmetic_logic_unit:pcb(amber,4),random_access_memory:pcb(leaf,5),memory_management_unit:pcb(teal,5),
    qubit:place(6,6,116,ring(violet))+rot(80,place(5,5,116,ring(teal)))+nut(brass,64,64,45),
    packer_block_template:pcb(steel,0)+place(30,25,72,oct(brass)),
    packer_double_ingot_template:pcb(steel,0)+place(28,21,72,k.gearParts.double_ingot(brass)),
    redstone_control_module_high:pcb(wood,3)+nut(amber,64,58,36),
    redstone_control_module_low:pcb(wood,3)+nut(steel,64,58,36),
    mixed_ingot_iridium:mixed(['blastproof_alloy','iridium','blastproof_alloy'],ingot),
    mixed_plate_nuclear:mixed(['cadmium','beryllium','blastproof_alloy'],plate),
    mixed_ingot_blastproof:mixed(['stainless_steel','titanium','tungsten'],ingot),
    fire_clay_brick:ingot(wood),wax:ingot(k.linen),coke:raw(color('coal')),lignite_coal:raw(color('lignite_coal')),
    uncooked_steel_dust:dust(k.cavity),wood_pulp:dust(k.linen),monocrystalline_silicon:bar(cloth),
    silicon_wafer:oct(violet)+rot(-34,around(5,i=>rail(teal,30,28+i*15,69,6))),
    ultradense_metal_ball:oct(steel)+nut(steel,41,32,14)
  }
  function azure(){return ramp('4f78ce')}
  return (name,i)=>{
    if(name==='bucket')return bucket
    if(name==='bucket_content')return content(grey)
    if(name.endsWith('_bucket')){
      const [color,,gas]=fluids[name.slice(0,-7)]
      const m=ramp(color)
      return rot(gas?180:0,bucket+content(m)+badge(name.slice(0,-7),m,gas))
    }
    if(name==='singularity')return rot(i*15,fan(violet)+nut(steel,64,64,62)+place(33,33,62,ring(teal)))
    if(gear[name])return gear[name]
    const [tier]=name.split('_')
    const m=prod(tier)
    if(name.endsWith('_board'))return pcb(m,0)
    if(name.endsWith('_upgrade')){
      const n=['basic','steel','advanced','highly','turbo','quantum'].indexOf(tier)
      return oct(m)+poly(brass,4,'27 65 L64 26 99 64 76 63 76 96 51 96 51 63',4)+
        around(n+1,i=>nut(steel,64-5*n+10*i,102,9))
    }
    if(name.endsWith('motor')||name.endsWith('pump')){
      const art=pump(name.includes('advanced')?teal:brass,name.endsWith('motor'))
      return tier==='large'?place(-2,0,96,art)+place(35,33,94,art):art
    }
    if(name.endsWith('helmet'))return helmet(tier==='quantum'?azure():m)
    if(name.endsWith('boots'))return at(7,12,boot(m),0,.92)+at(52,29,boot(m),0,.98)
    throw Error(name)
  }
}

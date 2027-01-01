'use strict';
const contracts=require('./block-contracts.json')
const kit=require('../../Workshop/gear/base.cjs')
const create=require('../../BlockGenerators/legacy/contracts.cjs')
function terrain(kit){
  const {paint:p,group:g,steel,cloth,leaf,stroke,pin,place}=kit
  const result={}
  const tile=(name,body)=>{
    result['block/'+name]={body,w:128,h:128}
  }
  const pal=s=>s.split(' ')
  const ground=(m,i=2)=>'<rect width="128" height="128" fill="#'+m[i]+'"/>'
  const at=(x,y,body,r=0,s=1)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,body)
  const azure=pal('182342 214274 625ca4 a79adb ddd4fd f6ffff')
  const iron=pal('381629 722035 ae3042 e64d55 fb926d ffe7ba')
  const bort=pal('141420 251e35 35344a 564969 757b99 d2d6e2')
  const bark=pal('261532 451d3a 722549 b13d59 e95568 fca274')
  const ash=pal('140f26 292036 443046 553850 985170 f6977a')
  const lava=pal('351634 5b203e 912744 c63e48 f58b66 ffc893')
  const silver=pal('142636 0e4655 145172 207ca0 8fc6df e9ffff')
  const oreMetal={
    azure_silver:azure,azure_electrum:silver,crimson_iron:iron,bort,
    blaze_gold:pal('472030 942e1a e9601a ffac18 ffe15a fffbd0'),
    crimson_steel:pal('26152b 55193b 85204b be346f f4809e ffe1d2'),
    tyrian_steel:pal('23172f 49205a 7a358f b85bc7 ed96ee ffe6ff'),
    uru_metal:pal('1c1830 302850 554b81 827ec3 bab9eb f7f8ff')
  }
  const slabs=kit.production.sheet
  const seal=m=>p(m,[
    [1,'M32 66 L58 38 78 38 94 64 67 91 47 88Z',2],
    [3,'M36 65 L60 42 75 42 90 64 69 83 48 82Z'],
    [4,'M37 64 L61 41 72 42 47 66 49 83Z'],
    [1,'M51 68 L71 51 78 59 61 76Z'],
    [5,'M34 69 L48 86 66 89 80 79 69 93 46 91Z']
  ])
  const gem=m=>p(m,[
    [2,'M-22 -7 L-9 -20 14 -17 23 -6 17 10 0 21 -19 11Z',3.5],
    [1,'M-20 3 L-1 10 17 -4 20 -9 16 8 1 19 -16 9Z'],
    [3,'M-20 -7 L-7 -18 13 -15 19 -8 4 4 -9 6Z'],
    [4,'M-19 -8 L-9 -17 9 -15 1 -8 -9 2Z M4 5 L18 -8 11 4Z'],
    [5,'M-18 -7 L-9 -16 3 -14 -9 -12Z M-7 -1 L0 -9 2 -4Z']
  ])
  for(const [name,m] of Object.entries(oreMetal)){
    if(name==='uru_metal')continue
    const treatment=['tyrian_steel','azure_electrum','crimson_steel'].includes(name)?seal(m):''
    tile(name+'_block',slabs(m)+treatment+(name==='bort'?at(66,60,gem(m),-10,1.79):''))
  }
  const dyes={
    white:'dfdfdf',light_gray:'aba8a3',gray:'565c67',black:'302c36',brown:'8f5940',orange:'e88934',
    purple:'9757bc',red:'c34248',blue:'465ab3',yellow:'f3cf47',pink:'f299ac',magenta:'cb54b1',
    light_blue:'64b7e1',cyan:'229499',green:'667d37',lime:'93cb40'
  }
  const blade=m=>p(m,[
    [3,'M-1 1 L-15 -9 -11 -23 -1 -36 12 -23 14 -11Z',2.5],
    [1,'M-1 -1 L1 -28 10 -21 12 -12Z'],
    [4,'M-12 -11 L-9 -23 -2 -32 -4 -17Z']
  ])
  const tuft=m=>[-63,5,64].map((r,i)=>at(0,0,blade(m),r,[.95,1,.86][i])).join('')
  tile('netherwood_sapling',p(bark,[[2,'M54 133 L59 85 24 59 35 57 61 72 57 26 68 25 73 77 100 53 100 62 '+
    '71 99 76 132Z',3],[4,'M58 129 L62 85 66 91Z M60 32 L64 35 66 74Z']])+
    at(36,66,tuft(bark),-28,.93)+at(93,75,tuft(lava),34,.94)+at(64,45,tuft(lava),3,1.1))
  const sky=pal('22163e 35307a 5155b5 757aeb 96cfff eaeeff')
  const bloom=[0,72,144,216,288].map(a=>at(0,0,blade(sky),a,.5)).join('')+pin(0,0,.92)
  const puff=p(cloth,[
    [4,'M-20 4 L-16 -9 -10 -10 -6 -17 6 -19 12 -11 19 -6 20 7 9 17 -8 17Z',2.5],
    [2,'M-17 5 L-6 9 0 6 11 10 18 3 16 9 9 16 -7 15Z'],
    [5,'M-16 0 L-13 -6 -7 -7 -6 -15 6 -17 -1 -11 -2 -4Z']
  ])
  for(const type of ['flax','fluffy']){
    for(let stage=0;stage<4;stage++){
      const flower=type==='flax'?bloom:puff
      const shoots=[25,98,63].map((x,i)=>{
        const y=122-[10,35,59,96][stage]+[9,1,-9][i]
        const stalk=`M${x-5} 134 L${x+4} ${(y+128)/2} ${x} ${y}`
        let stem=stroke(stalk,leaf[0],6)+stroke(stalk,leaf[3],3)
        if(stage>0){
          const {ribbon}=require('../../BlockGenerators/ribbon.cjs').carving(83+i,0.42)
          const bend=[8,-7,5][i]*stage/3
          const stalkArt=ribbon([[x-5,134,1.2],[x+bend,(y+260)/3,1],[x-bend*0.7,(2*y+130)/3,0.8],[x,y,0.6]],6)
          stem=stalkArt.band(-1,1,leaf[0])+stalkArt.band(-0.65,0.48,leaf[3])+stalkArt.band(-0.6,-0.23,leaf[4])
        }
        return stem+
          at(x+2,119,tuft(leaf),0,.44+stage*.1)+
          (stage?at(x+3,y+19,tuft(leaf),i*11-13,.68):'')+
          (stage>1?at(x,y,flower,i*25,stage===2?.51:1):'')
      })
      tile(type+'_plant'+stage,shoots.join(''))
    }
  }
    const {raw,ore,timber}=kit.production
    tile('raw_azure_silver_block',raw(azure))
    tile('raw_crimson_iron_block',raw(iron))
    tile('netherwood_charcoal_block',raw(ash))
    tile('azure_silver_ore',ore('azure_silver',azure[3],'end'))
    tile('crimson_iron_ore',ore('crimson_iron',iron[3],'nether'))
    tile('blackstone_crimson_iron_ore',ore('crimson_iron',iron[3],'blackstone'))
    tile('bort_ore',ore('bort',bort[3]))
    tile('deepslate_bort_ore',ore('deepslate_bort',bort[3]))
    for(const [dye,color] of Object.entries(dyes)){
      tile(dye+'_fluffy_block',require('../../BlockGenerators/textile.cjs')({color,depth:21,density:3}))
    }
    const planks={color:bark[3],boards:4,grain:2,depth:24,seed:35}
    for(const prefix of ['','stripped_']){
      const side=prefix?bark:ash,cut=prefix?lava:bark
      tile(prefix+'netherwood_log',timber({...planks,bark:true,color:side[3],depth:prefix?14:27}))
      tile(prefix+'netherwood_log_top',timber({...planks,endgrain:true,color:cut[3]}))
    }
    tile('netherwood_planks',timber(planks))
    const halves=require('../../BlockGenerators/extension/furniture.cjs').door({...planks,style:'Glazed',trim:ash[3]})
    tile('netherwood_door_top',halves[0][0])
    tile('netherwood_door_bottom',ground(bark,2)+halves[1][0])
    const {bevel}=require('../../BlockGenerators/core.cjs')
    const trap=kit.clip('trap','M0 0H128V24H0Z M0 24H24V104H0Z M104 24H128V104H104Z M0 104H128V128H0Z',timber(planks))
    const bars=[46,73].map(x=>bevel(x,21,10,86,1,2,bark[3],26)).join('')
    const stile=bevel(17,59,94,10,1,2,bark[3],26)
    tile('netherwood_trapdoor',trap+bars+stile+bevel(43,105,42,16,2,3,ash[3],28)+pin(64,112,.86))
    tile('netherwood_leaves',require('../../BlockGenerators/foliage.cjs')({
      form:'spear',color:bark[3],variation:43,density:6,size:0.89
    }))
  return result
}
function machines(kit){
  const {paint,group,place,steel,brass,grey,wood,teal,violet,amber,leather,pin,alpha,clip,production}=kit
  const result = {}
  const key = name => 'block/'+name
  const tile = (name,body) => { result[key(name)]={body,w:128,h:128} }
  const shift = (x,y,s) => group('translate('+x+' '+y+')',s)
  const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('')
  function animate(name,count,frametime,draw,interpolate=false,frames) {
    const body = repeat(count,i=>shift(0,128*i,clip(name+i,'M0 0H128V128H0Z',draw(i))))
    const animation={frametime,interpolate}
    if(frames!==undefined)animation.frames=frames
    result[key(name)]={body,w:128,h:128*count,mcmeta:{animation}}
  }
  const plate = (p,i,x,y,w,h) => paint(p,[[i,'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z']])
  const forge = '191721 272331 3d3643 575367 827884 bdb4b3'.split(' ')
  const fire = '481627 8c2330 d44222 f57926 ffd850 fff8b2'.split(' ')
  const bevel = (p,reverse=false) => !reverse?production.sheet(p):paint(p,[
    [2,'M0 0H128V128H0Z'],[0,'M0 0H128V128H0ZM3 3H125V125H3Z'],
    [reverse?1:4,'M3 3H125L114 13H13V114L3 125Z'],[reverse?4:1,'M3 125L14 113H113V13L125 3V125Z'],
    [reverse?2:5,'M3 3H69L40 6H8L4 48Z'],[3,'M14 14H112V56L80 42 38 75 40 63 14 85Z'],
    [2,'M25 48L60 24 47 39Z M80 41L92 28 89 35Z'],[1,'M74 105L112 87V112H50Z']
  ])
  const bolts = repeat(4,i=>pin(i%2?110:18,i>1?110:18,1.12))
  const frame = (p,q,s='')=>bevel(p)+place(18,18,92,bevel(q,true))+bolts+s
  const ribs = (p,q,n=4) => repeat(n,i=>shift(0,i*17,paint(p,[
    [0,'M28 35L33 31H100L96 45H28Z'],[1,'M31 37H96L94 40H31Z'],[3,'M28 31H101L97 35H30Z']
  ])+plate(q,3,39,39,50,2)))
  const rim = (p,shine=4) => paint(p,[
    [2,'M10 43L41 10H87L118 43V85L87 118H40L10 85Z',5],
    [shine,'M13 44L42 13H85L99 27 80 21H46L20 49 13 78Z'],
    [1,'M23 93L49 106H79L106 80 115 49V83L85 115H42Z'],
    [0,'M27 50L48 27H80L102 50V78L80 102H48L27 78Z']
  ])
  const jewel = p => paint(p,[
    [3,'M30 51L50 30H78L99 51V76L78 99H50L30 76Z'],
    [1,'M30 51L50 30H78L94 46 66 39 48 47 30 74Z'],
    [4,'M43 74L70 82 96 66 88 83 77 98H51Z'],[5,'M37 57L51 40 70 42 53 48 44 61Z M72 90L95 72 89 81Z']
  ])
  const gear=p=>production.gear(p,8)
  const shred=i=>bevel(forge,true)+production.meshed(steel,64,61,56,i/32)
  const strips=production.boards
  const furnace = light=>frame(forge,steel,paint(forge,[
    [1,'M18 106V50L41 30H86L110 50V106Z',4],[3,'M20 53L43 33H85L103 48 81 42H47L26 61 20 93Z'],
    [0,'M31 97V61L50 46H78L97 61V97Z']
  ])+plate(light,2,34,72,60,22)+paint(light,[
    [3,'M33 92L42 59 55 78 62 50 82 76 93 64V94Z'],[5,'M43 90L50 76 56 85 67 65 82 93Z']
  ])+repeat(3,i=>plate(forge,0,46+i*16,51,5,45)))
  tile('alloy_forge_front',frame(forge,steel,paint(forge,[
    [1,'M18 106V50L41 30H86L110 50V106Z',4],[3,'M20 53L43 33H85L103 48 81 42H47L26 61 20 93Z'],
    [0,'M31 97V61L50 46H78L97 61V97Z'],[2,'M34 94V88L48 82 59 87 77 78 93 86V94Z'],
    [3,'M39 87L48 83 54 87Z M66 85L77 79 87 85Z']
  ])+repeat(3,i=>plate(forge,0,46+i*16,51,5,45))))
  animate('alloy_forge_front_on',2,10,i=>furnace(i?fire:amber),true)
  tile('alloy_forge_side',frame(forge,steel,ribs(forge,forge)))
  tile('alloy_forge_top',frame(forge,steel,place(18,18,92,rim(steel))))
  tile('alloy_forge_bottom',bevel(forge)+bolts)
  tile('alloyer_plate',bevel(steel)+place(14,14,100,bevel(forge,true))+
    place(20,20,88,gear(brass))+bolts)
  const heater = p=>plate(forge,0,88,24,40,64)+repeat(4,i=>shift(0,i*15,paint(p,[
    [3,'M91 28H125V39H91Z'],[5,'M92 29H123L112 34H95Z'],[1,'M93 38L125 34V38Z']
  ])))
  const smelter = plate(forge,2,0,0,128,128)+place(0,0,80,bevel(steel))+
    place(12,7,68,rim(forge))+place(88,88,40,bevel(brass))+pin(108,108,1.36)
  tile('alloy_smelter_pieces',smelter+heater(forge))
  animate('alloy_smelter_heater',4,10,i=>heater(i===0?fire:amber)+
    plate(fire,5,92,28+i*15,31,10),true)
  const pool = i=>plate(fire,3,0,0,128,128)+repeat(4,j=>shift(0,j*23-32+i*2,paint(fire,[
    [2,'M0 4L12 3 23 10 45 5 51 11 67 7V19L43 13 25 22 11 10 0 14Z'],
    [4,'M0 1L12 0 31 4 55 1 33 6Z M16 13L27 16 20 18Z'],
    [5,'M0 1H12L4 5Z M32 10L41 6 39 11Z']
  ])))
  animate('metal',20,2,pool,false,Array.from({length:38},(_,i)=>i<20?i:38-i))
  tile('gear_smithing_table_side',strips(wood)+place(13,12,102,bevel(leather))+place(22,20,84,gear(brass))+bolts)
  tile('gear_smithing_table_front',strips(wood)+place(4,4,120,bevel(leather))+ribs(wood,brass)+bolts)
  tile('gear_smithing_table_top',bevel(wood)+place(18,18,92,bevel(forge,true))+bolts+
    repeat(4,i=>pin(i%2?94:34,i>=2?94:34,1))+place(32,32,64,gear(steel)))
  tile('gear_smithing_table_bottom',strips(wood)+bolts)
  const pane=(x,y,w,h,shine,rim=6)=>{
    const glass='132d3e 366174 588393 8eb5c2 c4e7ee f6ffff'.split(' ')
    const rib=(a,b,c,d)=>plate(glass,3,a,b,c,d)+plate(glass,4,a,b,c,1.5)
    const highlight=paint(glass,[[5,'M13 28L15 20 28 9 23 17Z M18 30L24 22 24 25Z']])
    return shift(x,y,rib(0,0,w,rim)+rib(0,h-rim,w,rim)+rib(0,rim,rim,h-2*rim)+rib(w-rim,rim,rim,h-2*rim)+
      (shine?highlight+group('translate('+w+' '+h+') rotate(180)',highlight):''))
  }
  tile('glass_pieces',pane(48,0,80,80,true,8)+pane(0,24,48,56,false,8)+pane(32,80,96,48,false,8))
  tile('glass_small',pane(0,0,96,72,true)+alpha(.15,plate(teal,3,6,6,84,60)))
  const lens=p=>alpha(.84,plate(forge,1,0,0,48,48))+place(1,1,46,rim(steel)+jewel(p))
  tile('grader_lense',lens(steel))
  animate('grader_lense_on',6,20,i=>lens([teal,steel,violet,leather,amber,brass][i]),true)
  const hammer = p=>plate(forge,2,0,0,128,128)+place(0,0,80,bevel(steel)+place(14,14,100,rim(forge)+jewel(p)))+
    repeat(4,i=>shift(0,24*i,paint(steel,[
      [1,'M80 0H128V24H80Z'],[3,'M82 2H126V20H82Z'],[5,'M83 3H121L100 6H94L85 14Z'],[2,'M112 2H125V20H106Z']
    ])))
  tile('press_hammer_off',hammer(forge))
  animate('press_hammer_on',5,4,i=>hammer([leather,amber,brass,amber,leather][i])+pin(40,40,1+i*.29))
  tile('metal_press_side',frame(steel,violet,ribs(forge,steel)))
  tile('metal_press_top',bevel(violet)+place(22,22,84,hammer(steel))+bolts)
  function pistons(i) {
    const travel = Math.round(Math.sin(i*Math.PI/4)*12)
    return bevel(forge)+place(24,24,80,bevel(forge,true))+repeat(2,n=>shift(35+31*n,0,
      plate(steel,1,2,25,22,77)+plate(steel,3,5,26,12,75)+plate(steel,5,6,26,4,74)+
      place(-1,51+(n?-travel:travel),28,bevel(leather)+place(12,12,104,rim(brass))+pin(64,64,4))))
  }
  tile('salvager_piston',bevel(steel)+place(20,20,88,rim(steel))+pin(64,64,4.3))
  tile('salvager_pistons',pistons(0))
  animate('salvager_pistons_on',8,3,pistons)
  // A single rotor in the 5x5 island. The pair on the machine face shares the spur train.
  animate('salvager_shredders',4,2,i=>place(0,0,40,production.gear(steel,8,i*11.25)))
  tile('salvager_top',shred(0))
  tile('salvager_side',frame(steel,leather,place(21,21,86,gear(forge))))
  tile('salvager',frame(leather,steel,place(19,19,90,shred(1))))
  const core = p=>plate(forge,2,0,0,128,128)+repeat(2,n=>place(1+n*40,4,38,rim(brass)+jewel(p)))
  tile('crystalizer_core',core(steel))
  animate('crystalizer_core_on',4,20,i=>core([teal,violet,steel,teal][i]),true)
  animate('crystal',15,10,i=>plate(teal,3,0,0,128,128)+repeat(8,j=>shift(j*16,0,paint(teal,[
    [1,'M0 0H4L3 91 0 110Z'],[4,'M5 0H12L8 80Z'],[2,'M13 0H16V128H11Z'],
    [5,'M5 0H9L6 24Z']
  ])))+repeat(4,j=>shift(0,j*48-50+i*3.2,paint(teal,[
    [5,'M0 19L84 0V9L0 27Z M0 33L75 15 19 32Z']
  ]))),true)
  tile('recrystallizer_side',frame(brass,teal,ribs(steel,teal)))
  tile('recrystallizer_top',frame(teal,steel,place(18,18,92,rim(steel)+jewel(steel))))
  tile('recrystallizer_top_on',frame(teal,brass,place(18,18,92,rim(brass)+jewel(teal))))
  const wheels=group('rotate(40 64 64)',production.meshed(steel,64,64,46,0,brass))
  tile('refabricator',frame(wood,teal,wheels))
  const tread = i=>plate(wood,1,0,0,128,128)+repeat(10,j=>shift(0,j*16-16+i,paint(wood,[
    [2,'M0 1H128V14H0Z'],[4,'M0 2H128V5H0Z'],[3,'M0 5H128L0 12Z']
  ])))
  tile('belt',tread(0))
  animate('belt_on',16,2,tread)
  tile('cloth',plate(violet,2,0,0,128,128)+repeat(2,n=>shift(64*n,0,paint(violet,[
    [3,'M3 0H59L54 128H4Z'],[4,'M5 0H14L7 114Z M49 0H54L51 96Z'],
    [5,'M9 37L31 10 54 35 31 60Z'],[2,'M16 36L31 18 47 35 31 51Z'],
    [1,'M14 95L29 78 39 89 43 85 46 93 29 109Z']
  ]))))
  const star = p=>paint(p,[
    [3,'M64 15L75 48 115 64 79 75 64 111 51 75 13 64 51 51Z',4],
    [5,'M64 22L64 64H22L53 54Z'],[1,'M64 64H106L77 73 64 103Z']
  ])
  tile('small',pane(8,8,112,112,true))
  tile('starlight_charger',frame(brass,forge,star(violet)))
  tile('paint_mixer',frame(steel,forge,repeat(4,i=>group('rotate('+90*i+' 64 64)',
    paint([teal,amber,leather,violet][i],[
      [3,'M63 25L82 28 96 43 98 57 81 51 67 56 60 46Z',3],[5,'M65 28L79 31 88 40 71 35Z'],
      [1,'M65 47L76 41 93 49 79 48 67 54Z']
    ])))+pin(64,64,1.7)))
  tile('stone_anvil',plate(forge,2,0,0,128,128)+place(0,0,112,bevel(forge))+paint(forge,[
    [3,'M6 13L32 4 87 5 72 12 17 19Z'],[1,'M102 79L77 89 104 87Z M42 56L71 35 59 51Z'],
    [4,'M34 53L65 27 53 41Z M83 30L63 51 76 31Z']
  ]))
  tile('stone_torch',paint(steel,[
    [1,'M56 48H72V128H56Z'],[2,'M57 50H69V128H57Z'],[4,'M57 67H61V124H57Z'],
    [1,'M57 95L64 88 60 96 69 93 57 102Z']
  ])+paint(amber,[
    [2,'M56 48H72V69H56Z'],[4,'M57 48H71V61H57Z'],[5,'M59 48H66L61 60Z'],[1,'M56 67H72V70H56Z']
  ]))
  return result
}

const projection=require('./block-uv.json')
const recipes=create(contracts,kit,tools=>({...terrain(tools),...machines(tools)}),projection)
for(const recipe of recipes){
  const key=recipe.key
  const moduleName=key.includes('_plant')?'ribbon':key.includes('door_')?'extension/furniture':
    key.includes('_fluffy_block')?'textile':key.endsWith('_leaves')?'foliage':null
  if(!moduleName)continue
  const draw=recipe.draw
  recipe.draw=context=>{
    context.use(moduleName)
    return draw(context)
  }
}
module.exports=recipes

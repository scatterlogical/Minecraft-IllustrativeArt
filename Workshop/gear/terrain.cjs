// Original hand-faceted storage, terrain and plant tiles. Periodic motifs extend beyond the artboard.
module.exports=kit=>{
  const {paint:p,group:g,steel,cloth,leaf,stroke,pin,place}=kit
  const result={}
  const tile=(name,body,mod='silentgear')=>{
    result[mod+'/textures/block/'+name]={body,w:128,h:128}
  }
  const pal=s=>s.split(' ')
  const ground=(m,i=2)=>'<rect width="128" height="128" fill="#'+m[i]+'"/>'
  const at=(x,y,body,r=0,s=1)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,body)
  const periodic=motifs=>motifs.map(([x,y,art,r,s])=>{
    const horizontal=x<51?[0,128]:x>77?[-128,0]:[0]
    const vertical=[-128,0,128]
    return horizontal.map(a=>vertical.map(b=>at(x+a,y+b,art,r,s)).join('')).join('')
  }).join('')
  const azure=pal('182342 214274 4775b5 72b2ed b4e6fa f6ffff')
  const iron=pal('381629 722035 ae3042 e64d55 fb926d ffe7ba')
  const bort=pal('141420 251e35 35344a 564969 757b99 d2d6e2')
  const bark=pal('261532 451d3a 722549 b13d59 e95568 fca274')
  const ash=pal('140f26 292036 443046 553850 985170 f6977a')
  const lava=pal('351634 5b203e 912744 c63e48 f58b66 ffc893')
  const silver=pal('142636 0e4655 18888d 39ccbe 90f4e0 e9ffff')
  const oreMetal={
    azure_silver:azure,azure_electrum:silver,crimson_iron:iron,bort,
    blaze_gold:pal('472030 942e1a e9601a ffac18 ffe15a fffbd0'),
    crimson_steel:pal('26152b 55193b 85204b be346f f4809e ffe1d2'),
    tyrian_steel:pal('23172f 49205a 7a358f b85bc7 ed96ee ffe6ff'),
    uru_metal:pal('1c1830 302850 554b81 827ec3 bab9eb f7f8ff')
  }
  const slabs=m=>kit.production?kit.production.sheet(m):ground(m,0)+p(m,[
    [3,'M2 2 L126 2 126 126 2 126Z'],
    [1,'M2 126 L14 112 110 110 115 22 126 2 126 126Z'],
    [4,'M2 2 L126 2 112 15 18 15 9 44 11 87 2 126Z'],
    [2,'M16 113 L62 79 80 78 81 65 113 35 112 113Z M6 119 L12 74 17 113Z'],
    [3,'M41 112 L73 92 58 112Z M70 114 L114 76 113 88 84 114Z'],
    [4,'M14 68 L77 14 97 14 81 24 84 29 33 76 27 76 11 94Z M10 43 L39 14 56 14 11 54Z'],
    [5,'M5 6 L113 5 93 9 28 8 8 13 6 50Z M18 61 L64 27 33 57 28 56 16 72Z'],
    [2,'M87 56 L100 39 104 40Z M76 52 L99 33 94 42Z M23 107 L55 80 37 100Z'],
    [4,'M42 115 L104 112 112 108 106 116Z M113 65 L117 28 114 20Z']
  ])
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
  // A blue-white reflection crosses the face and catches the inset. Keep the original 278-tick cycle.
  const uru=oreMetal.uru_metal
  const reflections=p(uru,[
    [4,'M0 8 L51 8 -29 119 -82 119Z'],
    [5,'M28 8 L44 8 -36 119 -62 119Z M-13 8 L-7 8 -87 119 -95 119Z']
  ])
  const gleam=p(uru,[[5,'M0 -12 L3 -3 12 0 3 2 0 12 -2 3 -11 0 -2 -2Z']])
  // Keep the long strip below the texture limit on both exports.
  const frames=Array.from({length:139},(_,index)=>{
    const phase=index*14/139
    const flash=Math.max(0,1-Math.abs(phase-6)/3)
    const ray=kit.clip('uru-shine-'+index,'M14 15H113V112H14Z',at(phase*23-58,0,reflections))
    const inset=kit.alpha(flash*.85,p(uru,[[4,'M51 68 L71 51 78 59 61 76Z']]))
    const flare=flash?at(77,40,gleam,0,flash):''
    return at(0,128*index,slabs(uru)+kit.alpha(.39,ray)+seal(uru)+inset+flare)
  })
  result['sgearmetalworks/textures/block/uru_metal_block']={
    body:g('scale(.5)',frames.join('')),w:64,h:64*frames.length,mcmeta:{animation:{frametime:2}}
  }
  const fused=m=>{
    const crystal=gem(m)
    return ground(m,1)+periodic([
      [0,0,crystal,22,1.4],[48,4,crystal,-9,1.14],[92,9,crystal,-31,.91],
      [24,42,crystal,-32,1.21],[74,45,crystal,23,1.35],[118,41,crystal,41,1.13],
      [12,89,crystal,-7,1.34],[57,96,crystal,-37,1.33],[100,83,crystal,27,1.22],
      [85,119,crystal,-27,.71],[40,69,crystal,-20,.6]
    ])
  }
  tile('raw_azure_silver_block',fused(azure))
  tile('raw_crimson_iron_block',fused(iron))
  tile('netherwood_charcoal_block',fused(ash))
  const bedrock=m=>ground(m,2)+periodic([[13,13],[74,5],[42,59],[109,48],[12,98],[82,101]].map(([x,y],i)=>
    [x,y,p(m,[
      [3,'M-26 -11 L-9 -24 25 -19 30 -4 13 3 12 12 -13 21 -28 5Z'],
      [1,'M-27 6 L-12 21 11 15 16 6 32 -3 23 9 19 10 13 18 -13 25Z'],
      [4,'M-26 -10 L-8 -23 11 -20 -4 -17 -17 -9 -13 -4 -26 -1Z'],
      [2,'M-11 13 L9 -7 5 1 16 -1 4 6Z']
    ]),[-8,13,-23,11,25,-10][i],1]))
  const seams=(m,rock)=>{
    const stone=gem(m)
    return bedrock(rock)+periodic([[22,9,stone,35,.5],[19,28,stone,-31,.82],[55,51,stone,-12,.45],
      [112,90,stone,-8,.35],[97,111,stone,-12,.76],[81,80,stone,41,.61],[112,45,stone,-31,.37],
      [23,99,stone,4,.32],[56,111,stone,12,.29]])
  }
  tile('azure_silver_ore',seams(azure,pal('625442 928363 b9ab84 dbcc97 f5ebbb ffffd7')))
  tile('crimson_iron_ore',seams(iron,pal('2e1521 48212d 622f35 77393b 8f5149 b74d56')))
  tile('blackstone_crimson_iron_ore',seams(iron,pal('191627 221f31 322d40 3c3446 4b4052 72616f')))
  tile('bort_ore',seams(bort,pal('3e3941 57535d 77777d 88888a 989993 bfbcb4')))
  tile('deepslate_bort_ore',seams(bort,pal('211d29 292733 43434b 54535c 686975 838395')))
  const dyes={
    white:'dfdfdf',light_gray:'aba8a3',gray:'565c67',black:'302c36',brown:'8f5940',orange:'e88934',
    purple:'9757bc',red:'c34248',blue:'465ab3',yellow:'f3cf47',pink:'f299ac',magenta:'cb54b1',
    light_blue:'64b7e1',cyan:'229499',green:'667d37',lime:'93cb40'
  }
  function shades(hex){
    return [.57,.71,.85,1,1.1,1.18].map((f,i)=>hex.match(/../g).map((channel,k)=>{
      const lit=Number.parseInt(channel,16)*f+(i<3?k*4:(i-3)*5)
      return Math.min(255,Math.round(lit)).toString(16).padStart(2,'0')
    }).join(''))
  }
  function floof(m) {
    const curl=p(m,[
      [2,'M-34 10 L-29 -13 -10 -18 5 -27 25 -18 31 -8 26 14 9 26 -10 21 -12 26 -24 20Z'],
      [3,'M-34 9 L-29 -13 -10 -18 5 -27 25 -18 31 -8 21 5 5 12 -5 8 -14 19 -28 13Z'],
      [4,'M-30 -10 L-10 -18 5 -27 20 -19 11 -19 -1 -11 -13 -11 -22 -1Z'],
      [1,'M-19 18 L-7 14 -12 24 -24 20Z M6 18 L22 8 25 0 28 12 11 23Z'],
      [4,'M-6 -4 L6 -12 15 -7 8 -8 -1 4Z'],
      [5,'M0 -22 L7 -25 15 -20 7 -22Z M-29 -8 L-22 -11 -25 -6Z']
    ])
    return ground(m)+periodic([[0,4,curl,3,1.3],[68,5,curl,-7,1.28],[34,46,curl,6,1.36],
      [98,53,curl,17,1.32],[5,89,curl,-16,1.22],[66,94,curl,-4,1.4]])
  }
  for(const [dye,color] of Object.entries(dyes))tile(dye+'_fluffy_block',floof(shades(color)))
  const grain=(m,stripped)=>ground(m,stripped?3:2)+periodic([[16,0],[47,65],[83,9],[111,66]].map(([x,y],i)=>
    [x,y,p(m,[
      [stripped?2:1,'M-18 -71 L-13 -27 -17 -9 -12 18 -15 40 -12 67 -2 62 -6 27 -5 20 -10 -12 -4 -35Z'],
      [stripped?4:3,'M-4 -45 L9 -58 11 -31 5 -10 10 9 6 49 -2 58 1 25 -4 -10Z'],
      [stripped?2:0,'M-14 -39 L-13 -20 -11 -34 -13 22 -16 -4 -15 -13Z M5 -14 L10 5 4 27 6 4Z'],
      [4,'M0 -37 L5 -44 0 -9Z M-4 20 L2 32 -2 47Z']
    ]),0,1]))
  const rings=(m,solid)=>ground(m,solid?2:1)+[57,46,34,23,11].map((r,i)=>
    at(64+(i%2)*3,64-i,p(m,[
      [i%2===0?3:2,'M-60 -31 L-32 -59 36 -61 61 -30 56 35 38 60 -29 54 -61 34Z',3],
      [4,'M-58 -31 L-30 -57 35 -59 21 -53 -25 -51 -52 -26 -58 16Z']
    ]),0,r/64)).join('')
  tile('netherwood_log',grain(ash,false))
  tile('netherwood_log_top',rings(bark,false))
  tile('stripped_netherwood_log',grain(bark,true))
  tile('stripped_netherwood_log_top',rings(lava,true))
  const boards=ground(bark,1)+[0,1,2,3].map(i=>at(0,i*32,p(bark,[
    [3,'M0 2 H128 V31 H0Z'],
    [2,'M0 27 L25 24 52 26 84 22 119 28 128 27 128 31 0 31Z'],
    [4,'M0 2 H128 V5 L88 7 74 4 28 8 0 5Z'],
    [2,'M9 20 L39 13 55 15 28 16Z M59 19 L87 11 112 12 86 15Z']
  ])+at([31,102,64,15][i],0,p(bark,[[1,'M-2 1 L2 1 0 20 2 31 -2 31Z'],[4,'M3 4 L10 5 3 17Z']])))).join('')
  tile('netherwood_planks',boards)
  const hinge=at(0,0,p(ash,[
    [2,'M0 1 L41 1 56 8 42 16 0 18Z',3],[3,'M2 3 L39 3 47 7 15 5 3 10Z']
  ])+pin(12,9,.84)+pin(38,8,.57))
  const door=ground(bark,0)+at(0,128,ground(bark,0))+p(bark,[
    [3,'M2 3 H126 V253 H2Z'],[1,'M14 18 L114 13 116 240 13 238Z'],
    [3,'M21 27 L56 20 57 223 20 231Z M69 23 L107 19 106 224 70 231Z'],
    [4,'M23 28 L51 23 30 44 23 155Z M72 25 L104 20 79 56 72 116Z M4 6 L115 5 12 10 6 229Z'],
    [2,'M39 208 L50 120 53 222 25 227Z M74 218 L95 154 93 173 105 102 104 222 74 229Z']
  ])+at(0,39,hinge)+at(0,195,hinge)+pin(95,138,1.67)
  tile('netherwood_door_top',door)
  tile('netherwood_door_bottom',at(0,-128,door))
  tile('netherwood_trapdoor',boards+at(0,12,hinge)+at(0,100,hinge)+pin(106,65,1.56))
  const blade=m=>p(m,[
    [3,'M-1 1 L-15 -9 -11 -23 -1 -36 12 -23 14 -11Z',2.5],
    [1,'M-1 -1 L1 -28 10 -21 12 -12Z'],
    [4,'M-12 -11 L-9 -23 -2 -32 -4 -17Z']
  ])
  const tuft=m=>[-63,5,64].map((r,i)=>at(0,0,blade(m),r,[.95,1,.86][i])).join('')
  tile('netherwood_leaves',periodic([[3,10],[70,16],[29,56],[95,58],[3,100],[68,99]].map(([x,y],i)=>
    [x,y,tuft(i%2?bark:lava),[24,5,43,3,-33,7][i],1.31])))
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
        if(kit.production&&stage>0){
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
  if(kit.production){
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
    const halves=require('../../BlockGenerators/extension/furniture.cjs').door({...planks,style:'Lodge',trim:ash[3]})
    tile('netherwood_door_top',halves[0][0])
    tile('netherwood_door_bottom',halves[1][0])
    tile('netherwood_trapdoor',timber(planks)+at(0,12,hinge)+at(0,100,hinge)+pin(106,65,1.56))
    tile('netherwood_leaves',require('../../BlockGenerators/foliage.cjs')({
      form:'spear',color:bark[3],variation:43,density:6,size:0.89
    }))
  }
  return result
}

module.exports=f=>{
  const {at,pin,gear,gem,ring,plate,arrow,paint:p,fill,rot,repeat,path,stroke,ramp,metals,teal,steel,brass,
    leather,amber,leaf,violet,grey,wood,neutral,mirror,four,alpha}=f
  const upgrade=m=>p(m,[
    [1,'M8 23L23 9 96 4 117 19 122 99 105 119 25 124 8 106Z',4],
    [3,'M11 24L25 12 96 8 114 20 117 94 101 110 29 116 13 103Z'],
    [5,'M13 24L26 13 94 8 81 15 30 20 16 35Z M34 113L99 106 115 90 102 111Z'],
    [2,'M12 88L34 107 17 102Z M100 9L114 22 115 60 110 32Z']
  ])+plate(steel,20,19,88,87,11,true)+plate(teal,25,24,78,77,9,true)+
    [[20,23],[104,18],[22,106],[108,98]].map(([x,y])=>pin(x,y,1)).join('')
  const funnel=m=>p(m,[
    [2,'M26 34L100 31 94 58 76 75V94L54 100 48 73 28 58Z',4],[4,'M30 43L55 53 59 93 52 72 33 56Z'],
    [1,'M68 55L94 42 83 58 70 71Z'],[3,'M26 31H101V46L29 50Z',3],[5,'M28 33L99 32 37 39Z']
  ])
  const flame=m=>p(m,[
    [3,'M57 99L32 81 39 45 51 59 62 21 83 54 88 41 96 78 74 99Z',4],
    [4,'M43 77L54 81 66 48 82 76 73 94 56 94Z'],[5,'M55 88L63 70 71 89 68 95Z']
  ])
  const magnet=p(leather,[[3,'M27 29H49V69L58 79H71L80 69V29H101V76L80 99H48L27 76Z',4],
    [5,'M31 32H38L36 71 50 92 31 76Z'],[1,'M83 58H97V74L78 95 88 73Z']])+
    plate(steel,25,27,26,19,3)+plate(steel,78,27,26,19,3)
  const flask=m=>p(steel,[
    [4,'M49 25H79V38L74 41V56L96 88 89 100H39L32 88 54 56V41L49 37Z',4],
    [5,'M55 31H74L60 39V58L39 86 57 54Z']
  ])+path(m,3,'M43 81L55 63 76 68 90 90 84 95H41L38 89Z')+gem(m,58,80,.58)+pin(72,54,.69)
  const filter=plate(brass,29,29,70,70,8)+repeat(9,i=>plate(steel,35+20*(i%3),35+Math.floor(i/3)*20,17,17,3,true))
  const drops=m=>path(m,3,'M60 98L41 88 35 70 64 24 91 64 88 84 76 98Z',4)+
    path(m,5,'M43 72L61 38 50 72 56 89Z')
  const spiral=repeat(5,i=>rot(i*72,path(violet,4,'M62 63L31 61 28 42 51 29 41 43 46 54Z',2)))+
    ring(violet,64,64,.58)
  const inf=m=>path(m,4,'M23 51L37 39 50 40 83 73 91 69 93 57 85 52 76 59 68 50 81 39 95 42 105 53 '+
    '103 75 92 86 78 86 43 51 35 57 34 69 44 74 53 67 60 76 49 86 33 85 22 73Z',3)
  const stamps={
    filter,magnet,alchemy:flask(violet),hopper:funnel(steel),compacting:four(arrow(steel,64,36,.43,90))+
      gem(brass,64,64,.72),compression:four(plate(steel,49,29,30,14,3))+gem(teal,64,64,1.07),
    crafting:filter+rot(38,plate(wood,58,29,12,73,3)+plate(steel,37,27,58,22,3)),
    pump:drops(teal)+arrow(steel,82,75,.71,-90),xp_pump:drops(leaf)+gem(leaf,69,77,.93),
    smelting:flame(amber),blasting:flame(teal),smoking:flame(leather)+at(10,-7,flame(steel),.64),
    pickup:arrow(brass,64,56,1.22,-90)+plate(steel,31,87,66,11,3),
    feeding:path(leather,3,'M63 97L43 93 28 61 36 43 59 40 73 43 89 39 99 56 86 90 73 98Z',3)+
      path(leaf,4,'M60 45L66 28 89 23 79 36Z',2)+path(leather,5,'M35 56L45 47 53 47 39 71Z'),
    jukebox:plate(wood,27,30,74,68,4)+ring(steel,57,68,.68)+pin(57,68,.98)+
      path(brass,5,'M76 62V31L98 24V37L84 41V71L70 75 65 68Z',2),
    void:spiral,sawmill:gear(steel,64,64,.89)+rot(30,plate(wood,28,69,75,11,3)),
    stonecutter:gear(steel,64,55,.82)+plate(steel,26,69,76,27,4),
    infinity:inf(brass),survival_infinity:inf(leaf),alchemy_bench:flask(teal),
    botanist_workbench:repeat(5,i=>rot(i*72,gem(leaf,64,40,.83)))+gem(brass,64,64,.95),
    carpenters_table:rot(44,plate(wood,50,24,28,81,4)+pin(63,33,1.2)+pin(64,83,1.2)),
    glassblower:flask(steel)+gem(teal,70,80,.6),loom_table:plate(wood,29,27,70,72,4)+
      repeat(6,i=>plate(i%2?brass:leather,33+i*10,31,10,64,1)),
    mason_table:repeat(3,i=>plate(steel,28,27+i*24,72,23,3)+fill(steel,1,44+26*(i%2),30+i*24,4,18)),
    tinkering_table:gear(brass,64,64,.89)
  }
  const ranks=[wood,steel,brass,teal,violet,leaf]
  function tier(level){
    const n=parseInt(level),m=ranks[n]
    return plate(m,-21,-29,42,58,6)+repeat(n,i=>plate(steel,-14,17-i*9,28,7,1,true))+
      (level.endsWith('plus')?path(brass,4,'M-5 -36H5V-26H15V-16H5V-6H-5V-16H-15V-26H-5Z',2):'')
  }
  function conversion(k){
    const [from,to]=k.replace(/^stack_upgrade_tier_/,'').replace('_conversion','').split('_to_tier_')
    const sign=to?arrow(brass,64,64,.66):arrow(k.includes('down')?leather:leaf,88,67,.59,k.includes('down')?90:-90)
    const rank=to?from:k.split('tier_')[1]
    return upgrade(ranks[parseInt(to||rank)])+at(to?39:52,64,tier(rank),to?.69:1)+
      (to?at(89,64,tier(to),.69):'')+sign
  }
  const tape=m=>ring(m,63,75,1.33)+at(17,32,path(m,3,'M41 18L78 0 101 24 96 59 79 47 69 26 54 30Z',4))+
    ring(m,51,65,1.32)+ring(steel,51,65,.76)
  return k=>{
    if(k.startsWith('stack')){
      if(k.includes('omega'))return upgrade(violet)+path(brass,4,
        'M27 81H43L32 65 34 44 51 29H77L95 43 97 68 84 81H101V96H70V77L81 62 77 47 65 41 49 49 46 64 58 77V96H27Z',4)
      return conversion(k)
    }
    if(k.endsWith('_tier_upgrade')){
      const [a,b]=k.replace('_tier_upgrade','').split('_to_')
      const m=ramp(metals[b||a])
      return upgrade(m)+ring(ramp(metals[a]),45,74,.64)+gem(m,81,48,1.1)+arrow(m,62,63,.8,-45)
    }
    if(k.startsWith('empty_')){
      const col=k.includes('red')?leather:k.includes('green')?leaf:teal
      return alpha(.74,k.includes('dye')?drops(col):neutral(k.includes('filter')?
        filter+arrow(brass,64,64,1.22,k.includes('input')?90:-90):
        k.includes('compression')?stamps.compression:gem(steel,64,64,2.2)))
    }
    if(k==='upgrade_base')return upgrade(steel)+four(pin(38,39,.66))
    if(k.includes('packing_tape'))return tape(k.startsWith('super')?teal:brass)
    if(k==='paintbrush')return rot(43,plate(wood,52,45,25,79,6)+plate(steel,41,31,47,31,4)+
      path(teal,3,'M42 32L39 8 59 12 75 5 84 7 88 32Z',4)+pin(65,112,.85))
    if(k.includes('tool'))return rot(43,plate(wood,52,33,25,91,5)+plate(steel,33,13,62,56,7)+
      gear(k.startsWith('debug')?violet:brass,64,40,.6)+pin(64,109,1.11))
    const stamp=stamps[k.replace(/^(advanced_|auto_)/,'').replace('_upgrade','')]
    if(!stamp)throw Error('Missing upgrade '+k)
    return upgrade(k.startsWith('advanced')?brass:k.startsWith('auto_')?teal:steel)+stamp+
      (k.startsWith('auto_')?gear(brass,91,87,.48):'')
  }
}

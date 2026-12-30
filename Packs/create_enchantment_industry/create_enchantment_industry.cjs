// 2.5.4b. Frame timings use DragonsPlusMinecraft/CreateEnchantmentIndustry 7cb2e9f.
module.exports=(kit,paths)=>{
  const {p,at,fit,turn,box,rect,times,plate,panel,disc,glass,bolts,cog,star,slats,fixed,anim,steel,soot,
    copper,brass,volt,leaf,violet,teal,wood,leather,linen,amber,pin,stroke,alpha,clip}=require('./create-kit.cjs')(kit)
  const art={}
  const add=(name,body,w,h)=>{art[name]=fixed(body,w,h)}
  const indigo='271632 482456 693986 8b60d5 cba9fb fff1fe'.split(' ')
  const pink='3e1b43 812c66 ab3897 e066ba f2aeed fff1fa'.split(' ')
  const dyes={experience:volt,crystal_essence:indigo,apotheotic_essence:amber,infused_dragon_breath:pink}
  const shard=(m,x,y,r)=>fit(x-r,y-r,2*r,2*r,p(m,[
    [3,'M8 53L33 15 91 10 121 48 67 120Z',6],[1,'M67 117L76 56 116 48Z'],
    [4,'M13 52L33 18 60 14 46 49Z M68 108L52 58 72 55Z'],[5,'M37 22L82 16 66 32 29 38Z']
  ]))
  const swill=(m,i,n)=> {
    const t=2*Math.PI*i/n
    const ribbons=times(7,j=>{
      const x=(j*57+12*Math.sin(t+j)+144)%128,y=(j*47+128*i/n)%128
      const splinter=p(m,[[j%2?2:4,'M-21 -5L9 -12 25 -6 21 4 -5 13 -24 6Z'],[j%3?3:5,'M-19 -4L8 -10 -8 -1Z']])
      return at(x,y,splinter)+(x<25?at(x+128,y,splinter):'')+(x>103?at(x-128,y,splinter):'')+
        (y<13?at(x,y+128,splinter):'')+(y>115?at(x,y-128,splinter):'')
    })
    return box(m,3,0,0,128,128)+clip('swill'+i,rect(0,0,128,128),ribbons)
  }
  const bucket=(m,j=0)=>p(steel,[
    [1,'M31 25L54 4 88 5 108 33 100 39 82 14 58 13 39 31Z',3],
    [3,'M8 35L26 15 80 9 117 24 120 39 105 103 76 118 36 113 20 97Z',4],
    [2,'M17 48L61 65 94 59 116 44 104 102 78 115 69 78 29 60Z'],
    [1,'M85 73L107 59 102 100 91 107Z'],[5,'M27 63L40 69 47 108 36 101Z M53 73L60 74 59 94Z']
  ])+p(m,[
    [3,'M14 33L30 20 81 13 114 27 99 44 61 51Z',3],[4,'M19 33L40 22 90 20 73 27 34 33 71 37 57 47Z'],
    [2,'M72 48L82 31 110 28 98 42Z']
  ])+star(m,49+10*Math.sin(j*.19635),26,13)+pin(93,67,1.18)+
    stroke('M16 47L20 63 50 85 81 86 93 67',steel[0],7)+stroke('M17 47L21 62 51 84 80 85 93 67',steel[3],3)
  for(const [id,m] of Object.entries(dyes)){
    const xp=id==='experience',breath=id==='infused_dragon_breath'
    art['fluid/'+id+'_flow']=anim(xp?16:32,(i,n)=>swill(m,i,n),xp?3:breath?1:id==='crystal_essence'?5:2)
    art['fluid/'+id+'_still']=xp?anim(20,(i,n)=>swill(m,i,n),2,false,
      [...Array.from({length:20},(_,i)=>i),...Array.from({length:18},(_,i)=>18-i)],64):
      breath?anim(64,(i,n)=>swill(m,i,n),1,false,null,64):fixed(swill(m,0,1))
    art['item/'+id+'_bucket']=breath?anim(64,i=>bucket(m,i),1):fixed(bucket(m))
  }
  const pastry=p(wood,[
    [3,'M8 55L29 29 78 20 118 45 116 87 73 113 29 104 8 88Z',5],
    [1,'M10 71L35 89 75 95 115 70 114 86 73 110 30 102 10 87Z'],
    [4,'M13 57L34 71 74 79 114 54 116 66 76 89 36 83 13 69Z'],
    [2,'M13 54L31 31 79 22 115 45 76 74 31 66Z'],
    [4,'M17 53L33 33 78 25 104 41 79 34 59 45 38 43Z M49 60L70 49 93 52 76 67Z'],
    [1,'M46 38L52 35 57 39 50 44Z M78 46L83 42 88 47 82 51Z']
  ])
  const icing=p(volt,[
    [3,'M6 41L30 20 78 14 115 29 121 46 117 67 100 69 92 83 81 73 54 79 48 66 21 62 9 71Z',4],
    [1,'M16 53L64 62 116 42 115 63 102 62 93 78 82 67 57 74 46 61Z'],
    [4,'M12 40L32 23 77 17 103 30 69 26 31 35 58 49 88 40 66 57Z'],[5,'M22 36L38 21 64 20 42 28Z']
  ])+pin(42,37,1.1)+pin(83,32,1.18)+star(volt,64,20,15)
  add('item/experience_cake_base',pastry)
  add('item/experience_cake',pastry+icing)
  add('item/experience_cake_slice',p(wood,[
    [3,'M9 68L91 31 118 51 117 91 94 108 10 95Z',4],[1,'M11 72L92 89 116 67 115 90 92 106 11 93Z'],
    [4,'M12 78L91 92 116 78 114 84 91 99 11 88Z']
  ])+p(volt,[[3,'M6 60L89 16 120 41 118 64 94 83 74 73 55 79 50 70 8 73Z',4],
    [4,'M9 59L87 20 98 31 68 34 40 49 86 58 78 65Z'],[1,'M96 54L117 43 115 63 94 79Z']])+pin(81,38,1.4))
  add('item/super_experience_nugget',shard(volt,64,64,57)+star(volt,40,25,21))
  const marks={
    apotheotic_affix:'M40 67L52 40 60 57 81 38 80 68 62 81Z',
    crystal_affix:'M41 55L59 35 86 48 83 67 61 85Z M41 55L68 60 86 48 M68 60L61 85',
    brass_affix:'M39 68L63 39 85 52 75 55 59 51 52 70 68 78 84 61',
    enchanting:'M41 47L65 55 85 41 85 70 65 80 41 74Z M65 55V80',
    super_enchanting:'M39 64L64 37 87 62 64 84Z M49 60H79 M64 45V77'
  }
  const rune=(m,i,key)=>p(m,[
    [3,'M10 46L42 12 98 6 119 33 109 94 74 120 18 111Z',5],
    [1,'M13 75L23 98 74 108 103 87 115 34 107 93 74 117 20 109Z'],
    [5,'M14 45L44 14 88 10 56 19 22 53Z']
  ])+disc(soot,65,60,40)+stroke(marks[key],m[1],9)+stroke(marks[key],m[4],5)+
    turn(i*360,star(m,65,22,12),65,60)+pin(30,93,.78)
  for(const [key,m] of Object.entries({apotheotic_affix:amber,crystal_affix:indigo,brass_affix:brass,
    enchanting:teal,super_enchanting:volt})){
    const enchant=key.includes('enchanting'),metal=key==='brass_affix'
    art['item/'+key+'_template']=anim(enchant?7:metal?2:5,(i,n)=>rune(m,i/n,key),enchant?4:metal?10:2,false,
      enchant?[0,1,2,3,4,1,5,6,0,1,5]:null)
  }
  const folio=(m)=>plate(m)+plate(m,9,9,110,110)+bolts(brass,18,7)+star(brass,64,64,39)+glass(volt,13)
  add('item/blazes_enchanting_handbook',p(leather,[
    [2,'M11 38L75 7 116 66 111 92 49 120 11 63Z',5],[5,'M15 48L54 93 113 67 108 85 49 110 15 62Z']
  ])+p(wood,[[3,'M11 36L76 6 120 64 55 94Z',4],[4,'M15 37L72 11 39 31 62 85Z']])+
    turn(-26,star(brass,66,47,30),66,47)+pin(66,47,1.3))
  // Book model UVs, 64x32 units. Two 6x10 covers, spine, page blocks and turning leaves.
  const pages=box(linen,4,0,0,48,80)+times(6,i=>box(linen,2,4,9+11*i,36-i%3*5,3))
  add('block/blaze_enchanter_book',box(leather,2,0,0,224,80)+
    fit(0,0,48,80,folio(leather))+fit(128,0,48,80,folio(leather))+
    plate(brass,96,0,16,80,3)+at(0,80,box(linen,3,0,0,272,72)+at(8,0,fit(0,0,40,72,pages))+
    at(104,0,fit(0,0,40,72,pages)))+at(192,0,pages)+at(240,0,pages),512,256)
  const shelf = n=>box(soot,0,0,0,128,128)+times(2,r=>at(0,r*64,
    times(6,j=>{
      const x=6+j*19,h=30+((n*11+j*17+r*47)%20)
      const m=[wood,teal,brass,violet,leather,leaf][(j+n+r*2)%6]
      return plate(m,x,56-h,18,h,3)+box(brass,4,x+2,47-h/2,14,3)+box(brass,3,x+2,49,14,2)
    })+plate(brass,0,56,128,8,2)))+plate(brass,0,0,7,128,1)+plate(brass,121,0,7,128,1)
  for(let i=1;i<=4;i++)add('block/brass_bookshelf_side_'+i,shelf(i))
  add('block/brass_bookshelf_top',panel(brass)+plate(wood,12,12,104,104)+bolts()+star(brass))
  add('block/brass_bookshelf_bottom',panel(wood)+plate(brass,0,49,128,30)+bolts())
  add('block/creative_bookshelf',shelf(3)+plate(violet,0,55,128,16,3)+star(violet,64,62,27))
  add('block/copper_belt_casing',panel(copper)+slats(steel,4)+bolts(steel))
  add('block/experience_lantern_bottom',plate(brass,8,8,112,112)+disc(soot)+glass(volt,27))
  add('block/experience_lantern_bulb',box(volt,3,0,0,128,128)+glass(volt,59)+star(volt,54,55,34))
  add('block/experience_lantern_side',plate(brass,0,16,112,14,3)+plate(brass,0,112,112,16,3)+
    times(3,j=>plate(brass,j*48,28,16,86,3)+pin(j*48+8,70,.86)))
  add('block/experience_hatch',panel(copper)+disc(brass,64,64,53)+glass(volt,32)+bolts())
  add('block/experience_hatch_open',plate(steel,16,24,96,88)+plate(soot,24,32,80,72)+
    fit(21,30,86,78,slats(volt,3)))
  for(const [name,m] of Object.entries({composer:teal,enchanter:violet,forger:copper})){
    for(const small of [false,true]){
      const h=small?76:99,w=small?64:80
      const hat=panel(m)+plate(brass,0,76,128,23,4)+star(brass,66,78,25)+pin(66,78,1.6)
      add('block/'+name+'_hat'+(small?'_small':''),name==='enchanter'?fit(0,0,w,h,hat):
        fit(0,0,small?88:120,112,hat))
    }
  }
  const woven=panel(teal)+times(5,j=>stroke('M12 '+(19+j*19)+'h102',teal[2],4))
  add('block/ender_woven_bag_body',times(3,j=>fit(48*(j%2),48*(j>>1),48,48,woven)))
  add('block/ender_woven_bag_light',box(volt,4,20,0,8,96)+box(volt,5,20,0,3,96))
  add('block/ender_woven_bag_frame',times(4,j=>plate(brass,0,16*j,128,16,3)+pin(11,16*j+8,.9)))
  add('block/ender_woven_bag_pocket',times(2,i=>at(0,64*i,plate(wood,0,0,64,64)+pin(32,28,1.4))))
  add('block/ender_woven_bag_item',fit(0,0,108,128,woven+plate(wood,0,48,128,28)+glass(violet,16)))
  for(const on of [true,false]){
    const tail=on?'_powered':'',m=on?volt:soot
    add('block/affix_augmentor'+tail,fit(0,0,96,128,panel(violet)+disc(brass,64,64,52)+star(m,64,64,48)+bolts()))
    add('block/gem_cutter'+tail,panel(steel)+times(4,j=>turn(j*90,plate(brass,48,0,32,58,4)))+
      shard(on?indigo:teal,64,64,39))
  }
  add('block/infuser_body',panel(copper)+slats(brass,6)+plate(teal,48,0,32,128,5)+glass(volt,16))
  add('block/infuser_head',panel(steel)+disc(brass,64,64,55)+glass(volt,34)+bolts())
  add('block/mechanical_grinder_front',fit(0,24,128,104,panel(steel)+cog(brass,10,54)+bolts()))
  add('block/mechanical_grinder_back',fit(0,24,128,104,panel(steel)+slats(copper,4)+bolts()))
  art['block/super_experience_block']=anim(16,i=>panel(volt)+disc(leaf,64,64,55)+
    turn(90*i/16,star(volt,64,64,52))+glass(volt,11)+bolts(volt),3)
  add('gui/icons',fit(0,0,64,64,folio(volt))+fit(64,0,64,64,shard(amber,64,64,60))+
    fit(128,0,64,64,star(violet,64,64,57)+glass(violet,15)),1024,1024)
  return art
}

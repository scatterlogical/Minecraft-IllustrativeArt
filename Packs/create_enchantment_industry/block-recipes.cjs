'use strict';
const contracts=require('./block-contracts.json')
module.exports=require('../../BlockGenerators/legacy/contracts.cjs')(contracts,require('./base.cjs'),kit=>{
  const {p,at,fit,turn,box,rect,times,plate,panel,disc,glass,bolts,cog,star,slats,fixed,anim,steel,soot,
    copper,brass,volt,leaf,violet,teal,wood,leather,linen,amber,pin,stroke,alpha,clip}=require('./create-kit.cjs')(kit)
  const art={}
  const add=(name,body,w,h)=>{art[name]=fixed(body,w,h)}
  const indigo='271632 482456 693986 8b60d5 cba9fb fff1fe'.split(' ')
  const folio=(m)=>plate(m)+plate(m,9,9,110,110)+bolts(brass,18,7)+star(brass,64,64,39)+glass(volt,13)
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
  add('block/brass_bookshelf_bottom',panel(wood)+disc(brass,64,64,48)+disc(soot,64,64,34)+bolts())
  // Six inset faces, each with its own mitred rim. The model samples the covers independently.
  const library=box(violet,0,0,0,128,128)+[[0,0],[0,64],[0,32],[32,96],[60,96],[96,96]]
    .map(([x,y],i)=>fit(x,y,32,32,panel(violet)+
      (i<2?star(indigo,64,64,51)+glass(teal,14):fit(7,7,114,114,shelf(i))))).join('')
  add('block/creative_bookshelf',library)
  const rail=(m,x,y,w,h,b=2)=>box(m,1,x,y,w,h)+plate(m,x,y,w,h,b)
  const tread=(x,y,w,h)=>rail(soot,x,y,w,h)+rail(brass,x,y,w,3)
  add('block/copper_belt_casing',times(3,j=>j===1?rail(brass,0,32,32,32)+box(soot,0,3,35,26,26):
    tread(0,32*j,32,32))+rail(copper,32,0,32,22)+rail(copper,64,0,32,22)+tread(32,22,32,22)+
    rail(brass,64,22,32,12)+rail(brass,32,44,32,10)+tread(32,54,32,10)+tread(32,64,32,12))
  add('block/experience_lantern_bottom',rail(copper,8,8,112,112,7)+fit(7,7,114,114,slats(soot,4)))
  add('block/experience_lantern_bulb',times(4,j=>fit(64*(j%2),64*(j>>1),64,64,
    box(volt,3,0,0,128,128)+disc(volt,64,64,59)+star(volt,54,55,34))))
  add('block/experience_lantern_side',rail(copper,0,16,48,48,5)+disc(copper,24,40,16)+
    rail(soot,0,64,32,16)+rail(copper,0,80,48,16)+rail(copper,0,96,112,32,4)+
    times(2,i=>pin(10+92*i,112,.78)))
  add('block/experience_hatch',rail(copper,8,0,56,8)+rail(copper,0,8,64,64,5)+rail(soot,11,14,46,50,4)+
    rail(copper,72,12,8,56)+rail(copper,84,16,8,48)+rail(copper,12,76,48,45,5)+
    rail(leaf,12,76,48,7)+pin(36,94,1.1)+p(copper,[[3,'M76 76H120V120Z'],[1,'M81 81H115V116Z']])+
    p(leaf,[[4,'M76 76H120V83H83Z']]))
  add('block/experience_hatch_open',rail(leaf,16,24,96,88,7)+fit(21,30,86,78,slats(volt,3)))
  for(const small of [false,true]){
    const suffix=small?'_small':'',width=small?48:64
    const crownTop=80-width
    add('block/composer_hat'+suffix,rail(leaf,0,crownTop,width,width)+
      (small?'':times(3,i=>rail(copper,24*i,0,23,16)))+
      times(small?2:1,i=>at(width*i,80,rail(leaf,0,0,width,48)+rail(copper,0,0,width,8)+
        rail(copper,0,28,width,8)+pin(width/2,18,.9))))
    const height=small?32:40,base=small?72:64
    const goggle=rail(steel,8,0,width,8)+rail(steel,0,8,width+16,height)+
      times(2,i=>rail(soot,11+i*width/2,12,width/2-6,height-11)+rail(steel,13+i*width/2,14,width/2-10,7))
    add('block/forger_hat'+suffix,goggle+at(0,base,p(leather,[
      [2,'M0 19L34 15 78 0 93 0 58 13 41 27 9 29Z'],
      [4,'M2 19L34 15 74 0 56 9 27 20Z']
    ]))+rail(leather,0,base+17,width,10)+
      rail(leather,width,base+5,width-8,10))
    const size=small?32:40,h=small?24:32
    const wine='230b1a 430f23 651435 882040 b03959 ee7389'.split(' ')
    add('block/enchanter_hat'+suffix,times(2,i=>at(i*size,0,rail(wine,0,0,size,size)+
      rail(wine,0,size,size,h)+rail(wine,0,size+h,size,h)+rail(wine,0,size+h-6,size,6)+
      (i?fit(8,size,18,18,glass(teal,47)):''))))
  }
  const woven=(x,y,size)=>fit(x,y,size,size,panel(teal)+times(5,j=>stroke('M12 '+(19+j*19)+'h102',teal[2],4)))
  const fabric=woven(0,0,48)+woven(48,0,48)+woven(0,48,48)
  const pocket=woven(0,48,48)+woven(0,96,32)+woven(32,96,32)+rail(brass,48,0,8,80)+rail(teal,56,0,8,72)
  const pink='3e1b43 812c66 ab3897 e066ba f2aeed fff1fa'.split(' ')
  const lights=times(2,i=>at(0,48*i,times(2,j=>rail(pink,20,j*21+4,8,15)+box(pink,i?2:5,21,j*21+5,5,7))))
  add('block/ender_woven_bag_body',fabric+rail(teal,104,0,8,40)+rail(steel,11,48,26,48)+pin(24,73,1.1))
  add('block/ender_woven_bag_light',lights)
  add('block/ender_woven_bag_frame',times(2,i=>at(i*64,0,times(4,j=>
    turn(j*90,rail(i?leather:brass,4,0,56,6)+rail(i?leather:brass,0,0,7,7),32,32)))))
  add('block/ender_woven_bag_pocket',pocket)
  add('block/ender_woven_bag_item',fabric+pocket+at(80,32,lights))
  for(const on of [true,false]){
    const tail=on?'_powered':'',m=on?volt:indigo
    const pad=(x,y,top)=>at(x,y,rail(leather,0,0,56,56,4)+
      times(4,i=>turn(90*i,rail(brass,0,25,28,6)+pin(7,7,.6),28,28))+
      disc(brass,28,28,18)+disc(soot,28,28,14)+(top?star(m,28,28,13):pin(28,28,1.3)))
    const columns=rail(brass,64,64,16,64)+rail(brass,80,64,16,64)+
      rail(brass,56,0,16,32)+rail(brass,72,0,8,8,1)+rail(brass,72,8,20,36)+pin(78,29,1.1)
    add('block/affix_augmentor'+tail,times(on?2:1,j=>
      rail(brass,j*56,0,56,8)+pad(j*56,8,true)+pad(j*56,64,false))+(on?'':columns))
    const prism=on?pink:indigo
    const crystal=(x,y,w,h)=>rail(prism,x,y,w,h)+box(prism,on?5:4,x+1,y+1,w>h?w-2:2,w>h?2:h-2)
    add('block/gem_cutter'+tail,crystal(4,28,56,8)+crystal(28,12,8,40)+crystal(12,52,40,8)+
      crystal(28,72,8,40)+crystal(12,88,40,8)+times(4,i=>turn(90*i,crystal(92,4,8,8),96,32))+
      crystal(120,80,8,40)+(on?'':rail(brass,64,64,16,64)+rail(brass,84,64,8,64)+rail(brass,104,120,24,8)))
  }
  // The Infuser renderer draws its own fluid and three independently suspended needles.
  add('block/infuser_body',rail(copper,8,0,48,16)+rail(copper,8,48,48,16)+rail(brass,8,9,48,7)+
    rail(brass,8,48,48,7)+rail(copper,8,16,14,32)+rail(copper,42,16,14,32)+rail(steel,22,16,4,32)+
    rail(steel,38,16,4,32)+rail(copper,4,72,56,48)+rail(brass,4,72,56,5)+rail(brass,4,115,56,5)+
    rail(copper,68,68,56,56)+rail(leather,74,74,44,44)+pin(96,96,1.5)+
    times(2,i=>rail(copper,68+i*52,16,4,32)+rail(brass,88,4+i*52,16,4)))
  add('block/infuser_head',rail(leather,8,8,48,48)+rail(brass,12,64,40,48)+
    times(4,i=>turn(90*i,pin(18,18,.84),32,32))+
    times(3,i=>rail([teal,pink,volt][i],68+i*12,8,12,36)+pin(74+i*12,16,.55))+
    rail(brass,68,44,24,8)+rail(steel,72,24,8,8))
  for(const front of [true,false]){
    const bearing=disc(soot,64,64,30)+(front?cog(brass,10,28):rail(leather,37,37,54,54))
    add('block/mechanical_grinder_'+(front?'front':'back'),rail(copper,0,24,128,104,7)+
      rail(copper,0,96,128,32)+rail(brass,32,24,64,8)+rail(soot,32,32,64,64)+bearing+
      times(2,i=>pin(15+98*i,112,.96)))
  }
  art['block/super_experience_block']=anim(16,i=>panel(teal)+disc(leaf,64,64,55)+
    turn(90*i/16,star(volt,64,64,52))+glass(volt,11)+bolts(volt),3)
  return art
})

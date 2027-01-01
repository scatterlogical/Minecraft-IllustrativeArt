// Native geometry uses different UV islands for straight runs, junctions and connector plugs.
module.exports=(kit,paths)=>{
  const {paint:p,at,rot,repeat,fill,path,plate,ring,gear,gem,pin,arrow,ramp,four,tile,panel,inventory,slot,
    steel,brass,teal,violet,leather,leaf,amber,alpha,group,neutral,grey,wood}=
    {...require('./fittings.cjs')(kit),...kit.production?.standard}
  const colours={item_pipe:'e89838',fluid_pipe:'25b6cc',lv_cable:'ba4448',mv_cable:'e07737',hv_cable:'efba2d',
    ev_cable:'26c99c',superconductor_cable:'9464d7',invar:'ba4448',electrum:'efba2d',enderium:'26c99c',
    lead:'e07737',signalum:'9464d7'}
  const metals={attractor:violet,extractor:leather,filter:teal,inhibitor:brass}
  const blocked=path(leather,4,'M-7 -5L-5 -7 7 5 5 7Z',1)
  function badges(name,m){
    if(name==='attractor'||name==='extractor')return arrow(m,0,0,.34,name==='attractor'?-90:90)
    if(name==='filter')return path(m,5,'M-7 -5H7L2 1 1 6 -2 7 -2 1Z',1)
    return fill(m,5,-6,-2,12,4)
  }
  // 8x8 front and back faces, plus the four repeating 8x4 side samples in the 32x32 source.
  function plug(m,name='',stuffed=false,open=false){
    const collar=fill(steel,0,0,0,32,32)+fill(steel,3,1,1,30,30)+fill(m,0,3,3,26,26)+
      fill(m,2,4,4,24,24)+fill(m,4,4,4,24,2)+fill(m,1,4,26,24,2)
    const rim=group('translate(0 0)',path(steel,0,
      'M0 0H32V32H0Z M4 4H28V28H4Z')+path(m,4,'M1 1H30L27 3H3V28L1 31Z')+path(m,2,'M31 31H1L5 29H29V4L31 1Z'))
    const surface=stuffed?collar+at(16,16,blocked,1.45):open?rim:collar+gem(m,16,16,.68)
    const band=fill(steel,0,0,0,32,16)+fill(steel,2,1,1,30,14)+fill(m,3,3,2,26,12)+
      path(m,5,'M3 2H29L26 4H4Z M4 5L9 5 4 11Z')+path(m,1,'M4 14L28 10V14Z')+
      (name?at(16,8,badges(name,stuffed?leather:steel),.76):pin(16,8,.7))
    return at(32,0,surface)+at(64,0,surface)+repeat(4,i=>at(i*32,32,band))
  }
  function tube(m,style){
    const open=style.endsWith('pipe')
    const rail=fill(steel,0,0,40,128,8)+fill(steel,3,0,41,128,4)+fill(steel,5,0,41,128,1.25)+
      path(steel,2,'M0 44L44 41 28 44Z M64 44L117 41 100 44Z')
    const centre=fill(m,1,0,48,128,32)+fill(m,3,0,52,128,22)+fill(m,4,0,54,128,4)+
      path(m,2,'M0 71L31 63 17 70 88 59 83 65 128 59V73H0Z')+
      repeat(4,i=>at(i*32,0,path(m,5,'M4 59L19 55 9 59Z')))
    const edge=fill(steel,1,0,0,10,48)+fill(brass,3,2,1,7,46)+fill(brass,5,3,4,4,8)+fill(brass,1,3,37,6,8)
    return rail+rot(180,rail)+alpha(open?.13:1,centre)+at(0,40,edge)+at(118,40,edge)
  }
  function junction(m,k){
    const open=k.endsWith('pipe')
    let center=fill(steel,0,40,40,48,48)+fill(m,2,44,44,40,40)+ring(brass,64,64,.53)+gem(m,64,64,.56)
    if(open)center=four(path(steel,0,'M40 40H48V48H40Z')+pin(44,44,.57))
    return four(fill(steel,0,40,0,8,40)+fill(steel,3,41,0,4,40)+fill(steel,5,42,0,1,40)+
      fill(steel,0,80,0,8,40)+fill(steel,2,82,0,4,40)+alpha(open?.14:1,fill(m,3,48,0,32,40)+
      fill(m,4,50,0,6,40)+fill(m,1,73,0,7,40))+fill(brass,3,40,15,8,5)+fill(brass,3,80,15,8,5))+center
  }
  function device(k,m){
    return p(steel,[
      [1,'M9 41L69 10 118 36 118 88 60 120 9 95Z',5],[3,'M10 41L69 12 116 37 58 66Z'],
      [4,'M11 41L67 13 46 30 56 28 23 46Z'],[2,'M60 67L116 39V87L60 117Z'],[0,'M14 47L53 68 53 109 14 91Z']
    ])+group('matrix(.78 .4 -.78 .4 64 39)',ring(brass,0,0,.81)+gem(m,0,0,.88))+
      group('matrix(.84 -.46 0 .84 88 78)',ring(m,0,0,.87)+at(0,0,badges(k,m),1.7))+
      group('matrix(.72 .38 0 1 16 53)',repeat(3,i=>plate(m,0,i*12,46,9,2)))
  }
  const wrench=m=>p(m,[
    [2,'M5 105L61 51 63 26 87 6 103 6 81 28 86 44 100 46 121 25 120 45 99 67 76 68 23 124 9 120Z',4],
    [4,'M9 105L64 52 66 28 85 10 72 31 70 53 24 106Z M83 46L102 48 118 30 106 53Z'],
    [1,'M23 121L76 65 97 64 116 46 92 58 73 59Z'],[3,'M16 106L60 64 67 70 25 113Z']
  ])+pin(19,110,1.28)+plate(brass,56,50,19,19,4)+gem(teal,65,59,.43)
  const items={wrench:wrench(steel),debug_tool:wrench(violet)+gear(brass,93,88,.73),
    relay:plate(steel,14,25,100,83,12)+ring(brass,64,64,1)+gem(teal,64,64,1.05)+
      repeat(3,i=>pin(35+i*29,107,1.4))}
  const wall=plate(steel,0,0,128,128,6)+four(pin(13,13,1.3))
  const braces=repeat(3,i=>plate(steel,8+39*i,0,34,128,4)+plate(teal,16+39*i,16,18,96,3,true))
  const block={column:braces,end:wall+gear(brass,64,64,1.12),side:wall+plate(steel,24,17,80,94,7,true)+
    repeat(5,i=>plate(teal,31,26+i*16,66,12,3)),side_top:wall+arrow(brass,64,65,1.63,-90)}
  const yes=path(leaf,4,'M-7 0L-4 -3 -1 0 5 -7 8 -4 -1 7Z',1.1)
  const chip=plate(steel,-6,-7,12,14,1.4)+fill(teal,1,-4,-6,7,5)+fill(steel,5,-4,1,8,4)
  const book=path(teal,3,'M-8 -2L0 -7 8 -4V2L0 7 -8 3Z',1)+path(teal,5,'M-7 0L0 4 7 0V2L0 6 -7 2Z')
  const pick=path(brass,3,'M-7 6L2 -4 -5 -5 -1 -7 5 -5 7 3 4 0 3 -2 -5 8Z',1)
  const mod=path(steel,5,'M-7 6V-6H-4L0 -2 4 -6H7V6H4V-1L0 3 -4 -1V6Z',.8)
  const die=plate(steel,-7,-7,14,14,2)+repeat(5,i=>pin([-4,4,0,-4,4][i],[-4,-4,0,4,4][i],.22))
  const cycle=repeat(4,i=>rot(i*90,arrow(steel,0,-5,.15),0))
  const controls=[yes,blocked,chip,chip+blocked,pick,pick+blocked,book,book+blocked,mod,mod+blocked]
  const button=(x,y,i,s=20)=>plate([steel,teal,grey][i],x+.3,y+.3,s-.6,s-.6,1.5,i===2)
  let sheet=panel(176,204)+inventory(7,122)+slot(216,162,18,18,grey)
  for(let state=0;state<3;state++){
    controls.forEach((art,i)=>{
      const x=176+i%4*20,y=Math.floor(i/4)*60+state*20
      sheet+=button(x,y,state)+at(x+10,y+10,state===2?neutral(art):art)
    })
    const y=120+state*14
    sheet+=button(216,y,state,14)+button(230,y,state,14)+fill(grey,5,218,y+6,10,2)+
      fill(grey,5,232,y+6,10,2)+fill(grey,5,236,y+2,2,10)+button(176+state*16,180,state,16)
    sheet+=repeat(3,i=>button(176+i*20,196+20*state,state)+at(186+i*20,206+state*20,
      [repeat(3,j=>pin(j*5-5,0,.25)),blocked,arrow(steel,0,0,.29)][i]))
    sheet+=at(248,216+state*16,[gem(leather,0,0,.34),gem(amber,0,0,.28),gem(steel,0,0,.28)][state])
  }
  sheet+=repeat(2,j=>repeat(8,i=>button(20*i,204+20*j,j)+at(10+20*i,214+20*j,
    [arrow(steel,0,0,.3),arrow(steel,0,0,.3,180),die,cycle,'','','',''][i])))
  const icons=[chip,gear(steel,0,0,.17),arrow(leaf,0,0,.28,-90),gem(leaf,0,0,.35),pick,gem(teal,0,0,.3),book]
  const gui={attachment:sheet,tab_right:panel(256,256),icons:icons.map((s,i)=>at(8+16*i,8,s)).join('')}
  const output={}
  for(const key of paths){
    const [kind,id,type]=key.split('/'),name=id.replace('_stuffed','')
    const m=ramp(colours[kind==='base'?type:id]||'737e93')
    if(kind==='gui')output[key]=tile(gui[id],256,256,4)
    if(kind==='item')output[key]=tile(items[id]||device(id,metals[id]))
    if(kind==='block'){
      const part=id.replace('machine_extender_','')
      const face=block[part]
      if(kit.production){
        const stripes=require('../../BlockGenerators/industrial.cjs')({
          finishType:'hazard',color:'282327',accent:'e6b132',trim:'4b4749',density:3
        })
        output[key]=tile(stripes+(part==='column'?'':kit.production.fit(27,27,74,74,face)))
      }else output[key]=tile(face)
    }
    if(kind==='attachment')output[key]=tile(plug(metals[name],name,id!==name,true))
    if(kind==='base'||type==='base')output[key]=tile(junction(m,id))
    if(type==='straight')output[key]=tile(tube(m,id))
    if(type==='connector')output[key]=tile(plug(m,'',false,id.endsWith('pipe')))
  }
  return output
}

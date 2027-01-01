// Oritech 1.21.1 / 1.2.13. Dimensions, sprite addressing and frame order follow the model ABI.
const {layouts,timing}=require('./oritechUV.cjs')
module.exports=(kit,paths)=>{
  const {paint:p,group:g,steel,brass,grey,wood,leather,teal,violet,amber,leaf,cloth,linen,pin,place,alpha,clip}=kit
  const pal=s=>s.split(' ')
  const iron=pal('181a25 272938 414556 575d6d 8690a0 d2d7df')
  const aqua=pal('132333 114864 208097 3bc9d3 94f2ef f7ffea')
  const lime=pal('19242e 255137 689223 abd83b e2fd77 fffff0')
  const hot=pal('371326 741635 bc1843 eb4245 ff946a fff6a1')
  const grape=pal('251732 45216e 8036a1 b367d8 e5aaf5 fffff9')
  const azure=pal('171e33 1d3270 295699 397ccc 68baff d7f7ff')
  const coal=pal('16151d 22202c 33303e 444150 635d73 aa9fb7')
  const pale=pal('30283b 725977 b3a2b5 dfd4d9 fff9de ffffff')
  const materials={adamant:leather,biosteel:leaf,duratium:azure,electrum:brass,energite:aqua,fluxite:grape,nickel:linen,
    platinum:cloth,steel,uranium:lime,iron:steel,carbon:coal,copper:wood,gold:amber,emerald:teal,diamond:aqua,
    lapis:azure,coal,silicon:iron,redstone:hot,plutonium:violet,prometheum:hot,netherite:coal,camo:leaf,sculk:teal,
    white:pale,industrial:iron,orange:amber,quartz:pale,biomass:leaf,machine:iron,reactor:steel,capacitor:brass}
  function hue(name){
    for(const part of name.split('_'))if(materials[part])return materials[part]
    if(/lava|generator|forge|powered|furnace|motor|laser|foundry|heat/.test(name))return amber
    if(/tank|fluid|water|steam|pump|cool|plasma/.test(name))return azure
    if(/bio|fertili|crop|tree|camo/.test(name))return leaf
    if(/unstable|arcane|enchant|tainted|creative|ender|portal|black_hole/.test(name))return violet
    return teal
  }
  const box=(m,n,x,y,w,h)=>p(m,[[n,'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z']])
  const full=(m,n)=>box(m,n,0,0,128,128)
  const rot=(d,s)=>g('rotate('+d+' 64 64)',s)
  const shift=(x,y,s)=>g('translate('+x+' '+y+')',s)
  const fit=(x,y,w,h,s)=>g('translate('+x+' '+y+') scale('+(w/128)+' '+(h/128)+')',s)
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const field=(m,bright=3)=>p(m,[
    [bright,'M0 0H128V128H0Z'],[2,'M0 94L39 86 49 74 78 77 76 69 128 44V128H0Z'],
    [4,'M0 0H128L59 10 39 23 50 12 0 41Z'],[1,'M72 128L114 105 128 82V128Z'],
    [bright,'M81 101L106 82 94 97Z M17 117L65 94 42 109Z']
  ])
  const border=(m,inset=false)=>p(m,[
    [0,'M0 0H128V128H0ZM4 4V124H124V4Z'],[inset?1:4,'M3 3H125L115 13H13V115L3 125Z'],
    [inset?4:1,'M3 125L13 115H115V13L125 3V125Z'],[inset?2:5,'M3 3H85L59 6H7L4 68Z']
  ])
  const plate=(m,inset=false)=>kit.production&&!inset?kit.production.sheet(m):field(m)+border(m,inset)
  const screws=many(4,i=>pin(i%2?110:18,i>1?110:18,1.12))
  const lens=m=>p(m,[
    [2,'M16 44L42 15H86L112 39V86L86 113H42L16 88Z',5],
    [4,'M19 44L44 17H84L104 37 82 29H49L29 50 19 81Z'],
    [1,'M25 92L45 100 81 96 104 80 109 55V85L84 110H44Z'],
    [3,'M33 52L50 33H80L96 48V76L75 94H52L33 78Z'],
    [2,'M36 72L70 75 92 56 92 74 74 91H54Z'],[5,'M34 54L50 34H72L53 43 37 64Z M60 21H79L92 28Z']
  ])
  const gear=m=>kit.production?kit.production.gear(m):
    many(8,i=>rot(i*45,p(m,[[3,'M48 29L51 7 75 5 78 28Z',4],[5,'M52 23L53 9 72 8 58 13Z']])))+
    lens(m)+place(34,34,60,lens(iron))
  const bolt=p(amber,[[4,'M62 10H106L68 54H96L34 119 54 74H27Z',6],[5,'M35 68L65 14H88L67 21Z']])
  const kit2={...kit,p,g,iron,aqua,lime,hot,grape,azure,coal,pale,hue,box,full,rot,shift,fit,many,field,
    border,plate,screws,lens,gear,bolt}
  const items=require('./oritechItems.cjs')(kit2)
  const gui=require('./oritechGui.cjs')(kit2)
  const sprites={}
  const groups={
    energy:amber,fluid:azure,item:leaf,superconductor:violet,reactor:brass,tech:leather,accelerator:teal
  }
  function layoutId(path){
    const id=path.split('/').pop().replace(/_glowmask$/,'').replace(/_sculk_backup$/,'_sculk')
    let base=path.includes('/colored/')?id.slice(0,id.lastIndexOf('_')):id
    base=base.replace(/_(off|powered)$/,'_on')
    if(id==='machine_frame')return 'machine_frame_block'
    if(id==='machine_efficiency_addon')return 'machine_efficiency_addon_on'
    return layouts[base]?base:null
  }
  const attachments={acceptor:aqua,burst:amber,capacitor:brass,combi:violet,efficiency:lime,fluid:azure,
    hunter:leather,processing:teal,redstone:hot,silk:cloth,speed:amber,ultimate:grape,yield:leaf,
    crop:lime,quarry:brass,steam:pale,inventory:steel}
  function addonGlyph(name,m){
    if(/speed|burst/.test(name))return many(2,i=>shift(i*44,0,
      p(m,[[4,'M7 15H41L75 63 43 113H8L39 63Z',6],[2,'M42 65H69L40 109H15Z']])))
    if(/processing|efficiency/.test(name))return gear(m)
    if(/capacitor|redstone/.test(name))return kit.inked(bolt,m)
    if(/steam|fluid/.test(name))return p(m,[[3,'M18 73L64 6 109 73 91 110 52 120Z',7],
      [5,'M26 73L64 19 45 74Z'],[1,'M35 86L101 74 86 105 55 114Z']])
    if(/yield|crop/.test(name))return p(m,[[3,'M23 105L16 57 44 29 114 13 96 82 66 105Z',6],
      [5,'M25 88L23 60 48 36 92 23Z'],[1,'M19 114L90 36 40 111Z']])
    if(/hunter|quarry/.test(name))return lens(m)+many(4,i=>rot(90*i,box(coal,0,58,10,12,39)))
    if(/silk/.test(name))return many(4,i=>rot(90*i,p(m,[[4,'M59 58L27 9 68 27 96 9 71 58Z',5]])))
    return lens(m)+place(35,35,58,lens(m===iron?coal:aqua))
  }
  // Equipment faces in Bedrock cube UV order. The chest and jetpack share a pressure gauge.
  function suitFace(isJet,x,y,w,h){
    if(isJet&&w===3&&h===11)return plate(iron)+box(steel,3,15,11,98,105)+
      box(brass,3,15,75,98,18)+box(amber,5,21,78,36,10)+box(coal,1,17,101,94,11)
    if(!isJet&&w===9&&y===32)return plate(iron)+p(aqua,[
      [3,'M7 44L112 35 122 63 16 80Z',6],[5,'M15 47L81 41 43 58 15 61Z']])
    if(w>=6&&h>=8)return plate(iron)+p(steel,[
      [2,'M7 9H31L64 39 95 9H121L114 56 64 89 14 56Z',4],
      [4,'M11 13H29L44 35 14 24Z M83 35L97 14H116L111 21Z']])+
      place(27,27,74,lens(isJet?brass:aqua))+many(2,j=>box(steel,2,26,100+j*9,76,5))
    if(h===12)return plate(iron)+box(steel,2,10,8,108,43)+box(aqua,4,16,44,96,5)+
      box(steel,2,12,87,104,24)+box(steel,4,14,88,62,5)
    return w===9?plate(steel):field(iron)
  }
  const reactorPaint={energy:amber,fuel:lime,absorber:aqua,redstone:hot}
  function panelMark(id,trim,i){
    if(id.startsWith('reactor_')&&id.endsWith('_port')){
      const code=id.split('_')[1],m=reactorPaint[code]
      const badge=code==='energy'?bolt:code==='fuel'?many(3,j=>rot(j*120,
        p(m,[[4,'M43 16L83 16 73 47H53Z',4]])))+pin(64,64,2):
        code==='absorber'?many(3,j=>box(m,4,23,28+26*j,82,13)):lens(m)
      return place(11,11,106,lens(iron))+place(23,23,82,badge)
    }
    if(id==='black_hole_block')return full(coal,0)+many(8,j=>rot(45*j,p(grape,[
      [2,'M7 69L15 33 46 10 75 12 35 25Z'],[4,'M17 39L45 16 30 29Z']])))
    if(i>3)return ''
    if(/motor|pulverizer|destroyer|assembler/.test(id))return place(16,16,96,gear(trim))
    if(/generator|charger|power_pole/.test(id))return place(17,17,94,bolt)
    if(/sensor|accelerator_controller/.test(id))return addonGlyph('hunter',trim)
    if(/pump|fertilizer|refinery/.test(id))return place(18,18,92,addonGlyph('fluid',trim))
    if(/forge|furnace|foundry/.test(id))return place(18,16,94,p(amber,[
      [3,'M12 61L38 78 56 5 96 52 110 28 115 87 84 119H44L11 94Z',6],
      [5,'M37 90L56 95 69 53 94 95 79 113H50Z']]))
    return ''
  }
  // In the UV atlas, foil strips, moving shafts and glass use separate material treatments.
  function workshop(path,id,tick){
    const [width,height,faces]=layouts[id]
    const tinted=path.includes('/colored/')
    const neon=path.endsWith('_glowmask')
    const trim=tinted?materials[path.replace('_backup','').split('_').pop()]||amber:groups[id.split('_')[0]]||hue(id)
    const addon=id.includes('_addon')
    const attachment=attachments[id.replace(/^machine_/,'').split('_')[0]]||teal
    const primary=tinted?trim:/promethium/.test(id)?hot:/ex[o]|basic_jetpack/.test(id)?steel:iron
    const light=/_off$/.test(path)?iron:/_powered$/.test(path)?amber:tick?amber:addon?attachment:trim
    const opaque=!neon&&!faces.some(face=>face[4]===1)&&!/transparent|glasses|tank_block/.test(path)
    const ground=opaque?box(primary,1,0,0,width,height):''
    const body=ground+faces.map(([x,y,w,h,role],i)=>{
      const broad=Math.min(w,h)
      const ratio=w/h
      const flash=(role===4||i===0||i===6||i===13)&&broad>=2
      if(neon&&!flash)return ''
      const transparent=role===1||id==='transparent_item_pipe'||(id.endsWith('tank_block')&&role===4)
      const pigment=id==='creative_tank_block'&&role===2?grape:
        role===5?wood:role===2?iron:role===4?light:role===3?steel:
        i%8===4?trim:i%8===2?steel:primary
      if(neon)return box(light,4,x+w*.16,y+h*.24,w*.68,h*.13)+box(light,5,x+w*.16,y+h*.51,w*.27,h*.1)
      if(id==='exo_armor'||id==='basic_jetpack')return fit(x,y,w,h,suitFace(id==='basic_jetpack',x,y,w,h))
      if(id==='ceiling_light'&&i<4)return fit(x,y,w,h,plate(steel)+box(pale,5,19,9,90,110)+
        box(brass,5,24,11,17,97)+box(steel,4,92,12,11,103))
      if(id==='energy_pipe'||id==='fluid_pipe'||id==='item_pipe'){
        const band=groups[id.split('_')[0]]
        return fit(x,y,w,h,plate(iron)+box(band,2,16,10,96,108)+box(band,4,20,11,34,104)+
          many(2,j=>box(iron,1,9,16+j*84,110,12)+box(steel,3,9,18+j*84,110,3)))
      }
      if(transparent)return box(teal,3,x,y,w,h).replace('<path','<path opacity=".21"')+
        fit(x,y,w,h,p(aqua,[[4,'M0 0H128V128H0ZM6 6V122H122V6Z'],[5,'M10 34L34 9H55L9 60Z M77 114L116 88 103 113Z']]))
      if(broad<1.5)return box(pigment,i%4===0?4:2,x,y,w,h)
      if(ratio<.4||ratio>2.5){
        const shine=p(pigment,[
          [1,'M0 0H128V128H0Z'],[3,'M12 0H102V128H12Z'],[4,'M19 0H62L28 56 39 128H19Z'],
          [2,'M67 90L102 59V128H67Z']
        ])
        return fit(x,y,w,h,ratio>1?rot(90,shine):shine)
      }
      const detail=role===4?light:trim
      const badge=broad>=7&&panelMark(id,trim,i)
      const mark=addon&&i<6?place(15,15,98,addonGlyph(id,light)):
        /tech_lever/.test(id)?place(22,22,84,lens(id.endsWith('_on')?lime:hot)):
        role===4?place(15,15,98,lens(detail)):
        badge||(/solar/.test(id)?many(4,j=>box(azure,3,8+j*29,9,24,109)+box(aqua,2,9+j*29,10,2,108)):
        /camo/.test(path)?p(leaf,[[1,'M8 86L19 42H42V27H86V54H62V92Z'],[4,'M78 75H97V57H118V92H78Z']]):
        i%4===2?many(3,j=>box(iron,0,18,25+j*27,92,17)+box(detail,3,20,27+j*27,74,5)):
        i%4===3?box(detail,2,14,86,100,20)+box(detail,4,16,87,75,5):'')
      const paintMark=broad<9?'':path.endsWith('_industrial')?
        box(coal,1,15,87,98,24)+many(4,k=>shift(23*k,0,p(amber,[[4,'M17 107L26 90H38L29 107Z']]))):
        path.endsWith('_sculk')?p(aqua,[[3,'M12 74L26 91 43 92 59 116H52L40 98 23 96Z'],
          [4,'M15 101L21 99 26 107 18 110Z M30 104L37 102 38 111 33 112Z']]):
        path.endsWith('_diamond')?p(aqua,[[5,'M14 43L44 13H65L14 51Z M78 113L113 78V93L94 113Z']]):''
      return fit(x,y,w,h,plate(pigment)+(broad>=7?mark:'')+paintMark +(broad>=12?screws:''))
    }).join('')
    // Keep a whole number of pixels per UV unit in both packs. Spend more on dense models.
    const small=width<=32
    const sparse=faces.length<=100&&!/exo_armor|portable_laser|promethium/.test(id)
    const edge=width>=256?512:small?width*6:sparse?256:width===64?384:512
    return {body:g('scale('+(edge/width)+')',body),w:edge,h:edge}
  }
  for(const path of paths){
    const name=path.split('/').pop()
    if(path.startsWith('gui/')||path.startsWith('entity/portal')){sprites[path]=gui(path);continue}
    if(name.endsWith('_backup')){sprites[path]={skip:'Unused backup variant without a live model selection'};continue}
    const id=path.startsWith("item/")&&!path.includes("models")?null:layoutId(path)
    const [count,animation]=path==='block/superconductor'?[1]:timing[name]||[1]
    const draw=i=>{
      if(id)return workshop(path,id,i)
      if(path.startsWith('item/'))return {body:items(name,i),w:128,h:128}
      throw Error('Unexpected item '+path)
    }
    const first=draw(0)
    if(!animation){sprites[path]=first;continue}
    const {w,h}=first
    const body=many(count,i=>shift(0,i*h,clip('frame'+i,'M0 0H'+w+'V'+h+'H0Z',draw(i).body)))
    sprites[path]={body,w,h:h*count,mcmeta:{animation}}
  }
  return sprites
}

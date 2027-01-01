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
  const orePebble=m=>p(m,[
    [3,'M13 53L44 12 96 18 113 52 94 98 44 110 21 85Z',8],
    [1,'M25 82L66 74 101 42 109 55 91 96 44 106Z'],
    [4,'M18 54L46 16 91 22 59 33 42 57Z'],[5,'M24 49L44 19 63 20 47 30Z M67 90L89 75 84 86Z']
  ])
  function ore(name){
    const p0=hue(name)
    const rock=name.startsWith('deepslate')?coal:name.startsWith('endstone')?linen:steel
    const raw=name.startsWith('raw'),node=name.startsWith('resource_node')
    if(kit.production&&raw)return kit.production.raw(p0)
    if(kit.production&&!node)return kit.production.ore(name,p0[3],name.startsWith('endstone')?'end':null)
    return field(raw?p0:rock,2)+p(rock,[
      [1,'M0 42L39 55 62 37 58 49 94 61 116 53 99 73 48 56 34 65Z M57 128L76 91 98 81 81 99Z'],
      [3,'M13 91L36 77 33 93 56 99 21 115Z M110 17L97 40 72 17Z']
    ])+(raw?place(-8,-5,84,orePebble(p0))+place(53,-18,100,orePebble(p0))+
      place(-6,63,88,orePebble(p0))+place(55,63,80,orePebble(p0)):node?
      place(3,3,122,gear(iron))+place(13,13,102,orePebble(p0)):
      place(8,2,54,orePebble(p0))+place(69,13,40,orePebble(p0))+place(91,60,32,orePebble(p0))+
      place(32,54,65,orePebble(p0))+place(5,85,29,orePebble(p0)))
  }
  function tile(name,mode='empty'){
    const m=name==='reactor_wall'?coal:hue(name),glass=name.includes('glass')
    const b=glass?p(teal,[[5,'M8 47L42 16H56L8 58Z M36 45L59 26 49 41Z M91 104L120 75V85Z']]):
      field(m)+p(m,[[3,'M0 87L19 82 26 86 63 79 36 97 0 94Z']])
    const rail=p(glass?steel:m,[[1,'M0 0H128V11H0Z'],[4,'M0 2H128V6H0Z'],[3,'M0 6H128V8H0Z']])
    const etch=name.startsWith('reactor')?p(iron,[[2,'M0 31H128V44H0Z M0 84H128V97H0Z'],
      [4,'M0 30H128V34H0Z M0 83H128V87H0Z']]):
      name.startsWith('capacitor')?many(3,k=>box(brass,2,17+k*39,0,10,128)+box(brass,4,19+k*39,0,3,128)):
      name.startsWith('carbon')?alpha(.34,many(4,j=>many(4,k=>shift(j*32,k*32,p(coal,[
        [4,'M0 0H15V15H0Z M16 16H31V31H16Z'],[1,'M16 0H31V15H16Z M0 16H15V31H0Z']]))))):''
    if(glass){
      const strip=p(steel,[[1,'M0 0H128V8H0Z'],[4,'M0 1H128V4H0Z'],[3,'M0 4H128V6H0Z']])
      const edges=strip+rot(180,strip)
      const corners=many(4,j=>rot(j*90,box(steel,3,0,0,8,8)))
      return b+(mode==='particle'?edges+rot(90,edges):mode==='horizontal'?edges:
        mode==='vertical'?rot(90,edges):mode==='center'?corners:'')
    }
    return b+etch+(['horizontal','empty','particle'].includes(mode)?rail+rot(180,rail):'')+
      (['vertical','empty','particle'].includes(mode)?rot(90,rail)+rot(-90,rail):'')+
      (['empty','particle'].includes(mode)?screws:'')
  }
  const core=(m,tier)=>plate(iron)+place(3,3,122,rim(m,tier))+screws
  const rim=(m,tier)=>place(10,10,108,lens(m))+many(tier,i=>rot(360*i/tier,p(steel,[
    [1,'M48 28L52 8H76L81 28Z',3],[4,'M50 21L54 10H73L58 16Z']
  ])))+place(30,30,68,lens(teal))
  function crop(n){
    const art=p(leaf,[[2,'M58 128L52 77 65 33 72 78 68 128Z',3],[4,'M61 122L57 75 63 57Z']])+
      many(n+2,i=>g('translate(64 '+(112-i*11)+') scale('+(i%2?-1:1)+' 1)',p(violet,[
        [2,'M0 0L-36 -5 -55 -32 -23 -25Z',3],[4,'M-6 -6L-49 -28 -21 -21Z']
      ])))+(n>2?place(43-n*4,19-n*4,40+n*8,lens(coal)+place(21,21,86,lens(violet))):'')
    const size=49+n*15
    return place(64-size/2,128-size,size,art)
  }
  function ordinary(name,i){
    const m=hue(name)
    if(/_ore|^resource_node_|^raw_/.test(name))return ore(name)
    if(name.startsWith('wither_crop_block_stage'))return crop(Number(name.at(-1)))
    if(name.includes('plating'))return tile(name)
    if(name.includes('machine_core_'))return core([iron,steel,brass,teal,azure,violet,hot][+name.at(-1)-1],+name.at(-1))
    if(name.includes('nuke'))return plate(iron)+screws+place(8,8,112,lens(name==='nuke'?amber:lime))+
      many(3,n=>rot(n*120,p(iron,[[0,'M56 48L45 29 62 24 85 28 73 48Z']])) )+pin(64,64,1.72)
    if(name.includes('indicator'))return plate(iron)+place(10,10,108,lens(name.includes('hot')?hot:
      name.includes('cold')?aqua:name.includes('medium')?amber:teal))
    if(name==='uranium_crystal')return items('uranium_gem',0)
    if(name.includes('beam'))return plate(iron)+fit(34,0,60,128,plate(brass))
    if(name.includes('duct')||name==='generic_pipe')return plate(iron)+screws+
      place(5,5,118,lens(groups[name.split('_')[0]]||steel))+place(25,25,78,lens(coal))
    if(name.includes('extender'))return plate(iron)+screws+place(16,16,96,gear(name.endsWith('off')?steel:amber))
    if(name==='accelerator_ring')return plate(iron)+screws+
      many(8,k=>rot(45*k,p(aqua,[[3,'M45 16H82L76 35H51Z',4],[5,'M50 19H77L54 26Z']])))
    if(name==='machine_particle_texture')return field(iron)
    if(name.includes('motor')||name.includes('grinder')||name.includes('condenser')||name.includes('ring'))
      return plate(iron)+screws+rot(i*22.5,gear(name.includes('motor')?brass:m))
    if(name.includes('biomass'))return field(leaf)+many(10,k=>shift(k%3*42,Math.floor(k/3)*33,
      p(leaf,[[2,'M-10 26L4 4 41 9 18 28Z',2],[4,'M-6 22L6 7 37 11 11 13Z'],[1,'M1 25L30 13 19 24Z']])))
    if(name.includes('dust'))return field(m)+many(12,k=>
      place(3+(k%4)*30,7+Math.floor(k/4)*38,35+k%3*5,orePebble(m)))
    if(name.startsWith('plastic'))return plate(pale)+(name.endsWith('side')?box(cloth,3,0,82,128,18):'')
    if(name.endsWith('_block')||name==='machine_particle_texture')
      return plate(name==='machine_particle_texture'?iron:m)+
      p(m,[[5,'M15 49L49 15H77L15 68Z M15 88L88 15H99L15 100Z'],[1,'M64 108L110 63V79L79 108Z']])
    throw Error('No block design for '+name)
  }
  function liquid(name,i,n){
    const m=name.includes('colorshifting')?[hot,wood,brass,lime,teal,azure,violet,leather][i>>1]:
      name.includes('plasma')?aqua:name.includes('pale')?pale:name.includes('strange')?violet:
      name.includes('gas')?coal:grey
    if(kit.production)return require('../../BlockGenerators/fluid.cjs')({
      color:m[3],glow:m[5],flow:name.includes('flow'),
      phase:i/n,bubbles:6,opacity:/gas|steam/.test(name)?.55:1})
    const offset=i*128/n
    const stripe=p(m,[[2,'M0 0L19 5 49 2 94 10 106 5 128 0V14L99 17 86 25 65 20 49 16 27 19 0 14Z'],
      [4,'M11 11L49 4 66 8 41 9Z M72 21L87 13 112 9 91 20Z'],
      [5,'M44 24L51 18 57 22 52 28Z']])
    const vapour=/gas|steam/.test(name)
    const swirl=many(5,k=>{
      const x=(k*41+offset)%128,y=(k*21+offset)%128
      const bubble=p(m,[
      [vapour?4:2,'M0 10L10 1 25 3 33 11 24 22 8 21Z'],[5,'M4 10L11 3 24 5 14 7Z']])
      const copies=shift(x,y,bubble)+(x>95?shift(x-128,y,bubble):'')
      return copies+(y>106?shift(0,-128,copies):'')
    })
    if(vapour)return alpha(.55,full(m,3)+swirl)
    const body=full(m,3)+many(9,k=>shift(0,k*32-160+offset,k%2?g('translate(128 0) scale(-1 1)',stripe):stripe))
    return /strange|molten_metal/.test(name)?body+swirl:body
  }
  for(const path of paths){
    const name=path.split('/').pop()
    if(path.startsWith('gui/')||path.startsWith('entity/portal')){sprites[path]=gui(path);continue}
    if(name.endsWith('_backup')){sprites[path]={skip:'Unused backup variant without a live model selection'};continue}
    const id=path.startsWith("item/")&&!path.includes("models")?null:layoutId(path)
    const [count,animation]=path==='block/superconductor'?[1]:timing[name]||[1]
    const draw=i=>{
      if(id)return workshop(path,id,i)
      if(path.startsWith('block/fluid/'))return {body:liquid(name,i,count),w:128,h:128}
      if(path.startsWith('item/'))return {body:items(name,i),w:128,h:128}
      if(path.split('/').length===3)return {body:tile(path.split('/')[1],name),w:128,h:128}
      return {body:ordinary(name,i),w:128,h:128}
    }
    const first=draw(0)
    if(!animation){sprites[path]=first;continue}
    const {w,h}=first
    const body=many(count,i=>shift(0,i*h,clip('frame'+i,'M0 0H'+w+'V'+h+'H0Z',draw(i).body)))
    sprites[path]={body,w,h:h*count,mcmeta:{animation}}
  }
  return sprites
}

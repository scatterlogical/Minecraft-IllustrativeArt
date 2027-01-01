'use strict';
// Flight equipment. Rectangles in model-parts are resolved model UVs in a 128-unit square.
const parts=require('./model-parts.json')
const create=require('../../BlockGenerators/legacy/contracts.cjs')
module.exports=create(require('./block-contracts.json'),require('./base.cjs'),kit=>{
  const {g,p,at,fit,turn,box,rect,times,plate,panel,disc,glass,bolts,cog,star,slats,fixed,anim,steel,soot,
    copper,brass,volt,leaf,violet,teal,wood,leather,linen,amber,pin,stroke,alpha,clip,grey,inked,cloth,fire}=
    require('./create-kit.cjs')(kit)
  const {ramp}=require('./fittings.cjs')(kit)
  const ash=ramp('777468'),coral=ramp('c93636'),sky=ramp('5395bc')
  const oak=ramp('90613b')
  const boards=(m=oak)=>kit.production.clip(kit.production.boards(m,4))
  const colors={black:'292437',white:'e6e4d7',red:'cf4340',yellow:'f7c84c',orange:'de6b28',brown:'834525',
    blue:'3955a8',light_blue:'56b9d6',purple:'7b43b0',cyan:'228b92',gray:'605f67',light_gray:'afaba7',
    green:'487439',lime:'87be38',pink:'e88aa0',magenta:'b44194'}
  const scope=(m=teal)=>disc(steel,64,64,59)+disc(soot,64,64,51)+glass(m,40)+
    times(4,i=>turn(90*i,box(brass,4,61,8,6,23)))
  const power = (m,x,y,r)=>disc(soot,x,y,r+3)+disc(m,x,y,r)
  const surface=(m=steel,trim=brass)=>panel(m)+bolts(trim,12,6)
  const rail=m=>plate(m,0,0,128,27,5)+times(4,j=>pin(13+j*34,13,.85))
  const drum=(m=steel)=>panel(m)+times(2,j=>turn(j*180,rail(soot)))+
    times(6,i=>plate(m,i*21,30,20,68,4))
  const dial=plate(soot)+plate(linen,8,8,112,112)+times(11,j=>turn((j-5)*9,
    box(j>7?leather:soot,1,61,18,6,j%2?11:20),64,86))+disc(soot,64,91,15)+pin(64,91,1.2)
  // Rotating narrow cuboid. The taper is painted on the blade, from the pivot to its upper edge.
  const needle=box(leather,1,56,8,16,112)+plate(leather,56,8,16,112,2)+
    p(amber,[[4,'M61 10L67 10 69 55 59 55Z'],[5,'M62 12H65L63 43Z']])+pin(64,103,1.12)
  const pipe=(m=steel)=>plate(m,0,0,128,128)+box(m,1,0,88,128,34)+box(m,5,0,17,128,12)+
    plate(brass,18,0,21,128,4)+plate(brass,99,0,22,128,4)
  const wires = times(4,i=>at(0,i*32,fit(0,0,128,32,pipe([leather,teal,amber,soot][i]))))
  const rotors=(m,n)=>times(n,i=>turn(i*360/n,p(m,[
    [3,'M49 62L28 28 33 12 52 4 71 12 68 60Z',3.2],[1,'M31 29L62 20 68 13 64 54 58 64Z'],
    [4,'M32 26L35 14 50 7 63 11 46 14Z']
  ])))+disc(soot,64,64,21)+pin(64,64,2)
  const stand = panel(ash)+disc(soot,64,64,58)+disc(steel,64,64,48)+disc(soot,64,64,27)+bolts()
  const glyph=(d,m=brass,w=9)=>stroke(d,m[0],w+5)+stroke(d,m[4],w)
  const compass=scope()+p(leather,[[3,'M46 68L89 29 78 64 38 100Z',3],[5,'M52 68L83 38 64 65Z']])+pin(64,64,1)
  const controller=(m,i=0)=>surface(m)+plate(soot,9,12,110,53)+fit(16,18,92,38,slats(steel,4))+
    glass(volt,7+i,22,81)+glass(coral,9,48,82)+disc(brass,90,89,25)+box(soot,0,86,68,8,23)
  const tablet=(m=teal)=>plate(soot,16,5,96,118)+plate(steel,21,9,86,110)+plate(m,26,16,76,78)
  const arrow=glyph('M17 64H107 M79 34L109 64 79 94',brass,11)
  const signal=times(3,i=>stroke('M'+(20+i*15)+' '+(46+i*16)+'L64 '+(22+i*18)+' '+
    (108-i*15)+' '+(46+i*16),volt[4],7))+disc(volt,64,92,10)
  function record(key){
    const m=key.includes('kinetic')?amber:key.includes('twisted')?leather:teal
    const cut=m===amber?'M64 39L86 62 64 87 40 62Z':m===teal?'M39 54H89M41 72H84':'M44 44L79 80M81 45L45 78'
    return disc(soot,64,64,59)+disc(soot,64,64,49)+disc(soot,64,64,39)+disc(m,64,64,29)+
      stroke(cut,m[4],5)+disc(soot,64,64,8)+p(soot,[[5,'M22 36L45 18 58 16 35 43Z M92 91L115 67 107 92Z']])
  }
  function puff(n,m,wide=false){
    const r=wide?1:.49+.045*n
    const fog=p(m,[
      [2,'M15 88Q-5 59 21 50Q9 29 31 24L48 25Q57 3 80 14L94 34Q119 36 114 61Q132 83 106 97'+
        'Q95 118 67 109Q34 127 15 88Z'],
      [3,'M13 75Q4 61 25 52L36 61Q24 34 49 33Q62 10 80 23L92 41Q108 35 110 57Q117 82 93 84'+
        'L85 78Q67 111 43 85Q22 92 13 75Z'],
      [4,'M29 48Q30 28 48 31Q57 11 75 21L85 34Q63 27 56 47Q39 39 29 48Z M16 63L28 55 34 68Z'],
      [5,'M50 35Q59 14 76 25L63 26Z']
    ])
    return alpha(.92-.046*n,fit(64-64*r,64-64*r,128*r,128*r,turn(12*n,fog)+
      disc(m,18,101,5)+disc(m,114,26,4)))
  }
  // The 8-wide layout encodes cardinal edges and inside corners separately.
  function edges(x,y){
    if(y>=4&&x<3)return [[1,1,1,0],[1,1,0,1],[1,0,1,1],[0,1,1,1]][y-4]
    if(x>=3&&y>=3)return [1,1,1,1]
    if(x>3)x-=3
    return [x&1,x&2,y&1,y&2]
  }
  function joining(type,n=8){
    const border=type.includes('border'),screen=type.includes('display'),small=type.includes('small')
    const tank=type.includes('tank'),inner=type.includes('inner'),cap=type.includes('top')
    const size=small?64:n===8?64:128
    const result=times(n*n,i=>{
      const x=i%n,y=i/n|0
      if(n===8&&x>=[4,6,6,7,7,7,7,3][y])return ''
      if((cap||inner)&&((x===0)!==(y===3)))return ''
      const [u,d,l,r]=n===2?[0,0,i&2,i&1]:n===8?edges(x,y):[y===1||y===2,y<2,x>1,x===1||x===2]
      const m=screen?teal:tank?(inner?soot:cap?steel:copper):soot
      const frame=screen?brass:tank?(inner?steel:copper):m
      const H=small?64:128,b=small?8:screen?16:12
      const x1=screen&&!l?b:0,x2=screen&&!r?128-b:128,y1=screen&&!u?b:0,y2=screen&&!d?H-b:H
      const surface=screen?box(m,0,x1,y1,x2-x1,y2-y1)+
        times(4,j=>box(m,1,x1,y1+(y2-y1)*j/4,x2-x1,2)):
        box(m,inner?1:2,0,0,128,H)+p(m,[[inner?2:3,'M0 38L58 7 101 7 50 34 79 21 0 63Z']])
      let corners=''
      if(n===8){
        // Top left, top right, bottom right, bottom left.
        const connected=[u&&l,u&&r,d&&r,d&&l]
        const mask=x>=3&&y>=3?[(x-3)&2,(x-3)&1,(y-3)&2,(y-3)&1]:y>=4?
          [[(x+1)&2,0,0,(x+1)&1],[0,(x+1)&2,(x+1)&1,0],
            [(x+1)&1,(x+1)&2,0,0],[0,0,(x+1)&2,(x+1)&1]][y-4]:Array(4).fill(x>3)
        corners=times(4,j=>connected[j]&&!mask[j]?turn(90*j,box(frame,3,0,0,b,b)+pin(b/2,b/2,.5)):'')
      }
      const edge=(!u?box(frame,4,0,0,128,b):'')+(!d?box(frame,1,0,H-b,128,b):'')+
        (!l?box(frame,3,0,0,b,H):'')+(!r?box(frame,2,128-b,0,b,H):'')+corners
      const center=type==='blackstone_casing_connected'?box(teal,1,0,0,128,128)+lattice:surface
      return fit(x*size,y*size,size,size,(border?'':center)+(screen&&!border?'':edge))
    })
    return fixed(result,n*size,n*size)
  }
  // A hollow cast rim exposes the shaft or belt. The casing on its own has a timber insert.
  const rim=(m,thick=15)=>times(4,j=>turn(j*90,plate(m,0,0,128,thick,3)+pin(9,8,.65)))
  const casing=m=>boards()+rim(m)
  const lattice=times(3,j=>at(j*40,0,box(teal,2,5,0,14,128)+box(teal,4,5,0,4,128)))+
    times(3,j=>at(0,j*40,box(teal,3,0,15,128,16)+box(teal,5,0,15,128,3)))
  const blackstone=box(teal,1,0,0,128,128)+lattice+rim(soot,17)
  const burner=m=>fit(0,0,64,64,axle(ash)+fit(27,28,74,74,fire(m)))+
    fit(64,0,64,64,panel(steel)+rim(ash))+fit(0,64,64,64,manifold(ash))+
    fit(64,64,64,64,drum(steel))+plate(coral,116,68,12,24,2)+plate(soot,85,108,20,16,3)
  const docking=()=>fit(0,0,64,64,drum(ash)+power(coral,25,72,19)+power(coral,103,72,19))+
    fit(64,0,64,64,axle(soot))+fit(0,64,64,64,rim(ash))+fit(64,64,64,64,casing(soot))
  function display(id){
    if(id.endsWith('connected'))return joining(id,id.includes('small')?2:8)
    if(id.endsWith('back'))return fixed(surface(steel)+slats(soot,6))
    if(id.endsWith('side')){
      const vent=(x,y,w,h)=>fit(x,y,w,h,manifold(soot)+plate(steel,0,0,8,128,2))
      return fixed(vent(0,0,64,128)+vent(64,0,64,128)+vent(128,0,32,128)+vent(192,0,32,128)+
        vent(128,160,64,32)+vent(192,160,32,32)+times(4,i=>plate(steel,64*i,192,5,i===3?32:64,1)),256,256)
    }
    const h=id.includes('small')?64:128,s=h===64?8:16
    if(!id.includes('border'))return fixed(box(soot,1,s,s,128-2*s,h-2*s)+box(teal,0,s,s,128-2*s,4))
    return fixed(plate(brass,0,0,128,s,3)+plate(brass,0,h-s,128,s,3)+plate(brass,0,0,s,h,3)+
      plate(brass,128-s,0,s,h,3))
  }
  function vault(id) {
    const battery=id.includes('battery'),m=battery?copper:steel
    const side=id.includes('side'),top=id.includes('top'),front=id.includes('front')
    const n=id.endsWith('small')?1:id.endsWith('large')?3:2
    const charge=p(volt,[[3,'M69 23L39 70H56L51 104 89 54H71L80 23Z',4],
      [5,'M70 25L46 67 60 62 74 25Z']])
    const lock=disc(soot,64,64,54)+disc(m,64,64,45)+
      (battery?disc(soot,64,64,40)+charge:cog(brass,8,41,false)+disc(steel,64,64,15))
    if(n===1)return fixed(surface(m)+(front?lock:
      side?slats(soot,5):top?plate(soot,28,28,72,72)+disc(m,64,64,23):rail(soot)))
    if(front){
      // The middle row and column are unused on medium vaults.
      const door=surface(m)+lock
      if(n===3)return fixed(fit(128,0,384,384,door),512,512)
      return fixed(times(4,j=>{
        const x=j%2,y=j>>1
        return at(128+x*256,y*256,clip('quadrant'+j,rect(0,0,128,128),fit(-x*128,-y*128,256,256,door)))
      })+at(0,384,door),512,512)
    }
    return fixed(times(16,i=>{
      const x=i%4,y=i>>2
      if(x===(n===3?0:2))return ''
      const trim=side?slats(soot,5):top?plate(soot,32,32,64,64)+disc(m,64,64,26):rail(soot)
      return at(x*128,y*128,panel(m)+trim+(y===0||y===3?rail(steel):'')+
        (y>1?turn(180,rail(steel)):'')+(battery?times(3,j=>power(volt,35+j*29,66,8)):''))
    }),512,512)
  }
  // The renderer can select a dye-specific blank. Only the undyed clipboard carries the working sheet.
  const manifest=name=>{
    const bare=name==='shipping_manifest_model'
    const dye=bare?leaf:ramp(colors[name.slice('shipping_manifest_model_'.length)])
    const edge=plate(wood,0,8,8,112,1)+plate(wood,8,0,80,8,1)+plate(wood,8,120,80,8,1)
    const face=plate(wood,8,8,80,112,5)+plate(dye,15,14,66,99,3)
    const slip=bare?plate(linen,21,26,54,70,3)+times(6,i=>box(wood,1,27,32+i*10,40-i%3*5,2)):''
    const back=box(wood,1,0,8,88,112)+box(wood,1,8,0,80,128)+box(steel,1,96,0,32,8)
    return back+edge+face+slip+plate(steel,32,8,32,15,3)+pin(48,13,.62)+plate(steel,96,0,32,8,2)
  }
  const frame=(m,detail)=>surface(m)+detail
  const axle=m=>panel(m)+disc(soot,64,64,49)+disc(brass,64,64,38)+plate(soot,42,42,44,44)
  const hub=m=>surface(m)+disc(soot,64,64,45)+disc(steel,64,64,29)+pin(64,64,2)
  const turbine=m=>surface(soot)+rotors(m,6)+pin(64,64,2)
  const manifold=m=>surface(m)+slats(soot,4)
  const piston=m=>panel(soot)+times(3,i=>plate(m,22,19+i*32,86,25,4))+bolts()
  const hose=(m,wide)=>turn(wide?90:0,p(m,[
    [1,'M0 0H128V128H0Z'],[3,'M6 0H106V128H6Z'],[4,'M13 0H52L35 60 51 128H13Z'],
    [2,'M82 66L106 38V128H77Z'],[5,'M15 0H25L15 33Z']
  ]))
  const clamp=(m,wide)=>turn(wide?90:0,hose(m,false)+rail(soot)+turn(180,rail(soot)))
  const dialFace=(m,active)=>surface(m)+disc(soot,64,64,47)+glass(active?teal:steel,30)
  function hardware(id,step){
    const alias={
      'advanced_controller/advanced_controller_base':'advanced_portable_controller/advanced_controller_base',
      'analogue_controller/analogue_controller_base':'portable_controller/analogue_controller_base',
      'aileron_bearing/body_alt':'aileron_bearing/body',
      'alternator/ion_engine_powered':'alternator/ion_engine'
    }
    const shape=parts[alias[id]||id]
    const name=id.split('/').at(-1)
    const active=/_powered$|_on$/.test(name)
    const powered=active?amber:soot
    function draw(part,[x,y,w,h,side]){
      const short=Math.min(w,h),wide=w>h,narrow=short/Math.max(w,h)<.43
      const small=short<10,upper=side==='up'||side==='down'
      const strut=m=>hose(m,wide)
      const bracket=(m,f)=>narrow?strut(m):f
      if(id.startsWith('ship_docking_connector/')){
        if(part.includes('head'))return axle(steel)
        if(part.startsWith('foot'))return hub(soot)
        if(part.includes('upper'))return clamp(steel,wide)
        return bracket(soot,piston(soot))
      }
      if(id.startsWith('thruster/')||id.startsWith('alternator/ion_engine')){
        if(part.includes('winding'))return clamp(active?amber:copper,wide)
        if(part.includes('indicator'))return panel(powered)
        if(part.includes('interior')||part==='core'||part.includes('bore'))return strut(powered)
        if(part.includes('nozzle')||part.includes('barrel'))return bracket(steel,
          surface(steel)+disc(soot,64,64,49)+disc(powered,64,64,35)+(active?star(linen,64,64,31):''))
        if(part.includes('ring')||part.includes('band'))return bracket(copper,hub(copper))
        if(part==='base'||part.includes('housing'))return bracket(ash,dialFace(copper,active))
        if(part.includes('rail')||part.includes('strut')||part.includes('plate'))return clamp(steel,wide)
        return bracket(copper,small?panel(copper):manifold(soot)+pin(64,64,1.25))
      }
      if(id.includes('rcsthruster')){
        const m=id.startsWith('creative')?violet:copper
        return bracket(steel,upper?hub(m):panel(m)+disc(soot,64,64,46)+disc(m,64,64,30))
      }
      if(id.includes('fuel_oxidizer')){
        if(name.endsWith('main'))return bracket(steel,upper?axle(steel):manifold(steel))
        if(name.endsWith('sheet'))return bracket(copper,cover)
        return bracket(soot,upper?turbine(copper):manifold(steel))
      }
      if(id.includes('gearshift'))return bracket(brass,
        upper?hub(soot):frame(brass,turn(y>60?180:0,fit(20,24,88,80,arrow))))
      if(id.includes('ratchet')||name==='cogwheel'){
        if(part.includes('tooth')||narrow)return strut(wood)
        if(part.includes('case')||part.includes('shroud'))return surface(steel)
        return upper?hub(wood):panel(wood)+rail(steel)+turn(180,rail(steel))
      }
      if(id.includes('aileron')){
        if(name==='heads')return bracket(steel,hub(part==='cyanhead'?teal:copper))
        const m=name==='body_alt'?soot:steel
        return bracket(m,upper?hub(m):manifold(m))
      }
      if(id.includes('bearing'))return bracket(steel,upper?hub(steel):axle(ash))
      if(id.startsWith('scissor_')){
        if(side==='down')return times(4,j=>turn(90*j,rail(soot)))
        if(part==='head')return panel(soot)+disc(volt,64,64,49)+disc(leaf,64,64,32)+bolts()
        if(part==='base')return panel(soot)+plate(steel,9,9,110,110,6, true)+bolts()
        return clamp(steel,wide)
      }
      if(id.startsWith('claw/'))return bracket(steel,name==='claw_part'?
        panel(steel)+rail(ash)+pin(64,64,2):dialFace(copper,active))
      if(name==='joystick_handle')return upper?hub(coral):clamp(x<42?leather:steel,wide)
      if(name==='joystick')return bracket(soot,axle(brass))
      if(id.startsWith('camera/')){
        if(part.includes('stand'))return strut(steel)
        if(narrow)return strut(ash)
        return surface(soot)+glass(active?teal:steel,38)+power(step%6<3&&active?coral:soot,18,15,9)
      }
      if(name.includes('controller')||name.includes('cntrptn')||name==='ship_control_module'){
        const main=name.startsWith('advanced')?copper:ash
        if(part.includes('button'))return panel(coral)+pin(64,64,3)
        if(part==='clock')return upper?dial:rail(brass)
        if(narrow)return strut(side==='down'?wood:steel)
        if(name.endsWith('details'))return panel(soot)+glass(step===1?brass:volt,34)
        if(name.endsWith('base')&&x>=64&&y>=52)return panel(steel)+glass([teal,sky,volt][step],33)
        return small?panel(main):upper?controller(main,step*2):manifold(main)
      }
      if(name.includes('navigation_table'))return bracket(oak,upper?boards()+compass:casing(brass))
      if(name.includes('advanced_data_link'))return bracket(teal,
        name.endsWith('base')?controller(steel):frame(copper,signal))
      if(name==='ship_port')return part.includes('flag')?strut(sky):bracket(wood,upper?hub(brass):controller(wood))
      if(name.includes('adapter'))return bracket(ash,upper?scope():manifold(steel))
      throw Error('No drawing for '+id+' '+part)
    }
    const cover=panel(copper)+bolts()
    const faces=Object.entries(shape).flatMap(([label,uvs])=>uvs.map(uv=>[label.toLowerCase(),uv]))
      .sort((a,b)=>b[1][2]*b[1][3]-a[1][2]*a[1][3])
    const body=faces.map(([part,uv])=>{
      const [x,y,w,h]=uv
      const art=draw(part,uv)
      const cell=kit.production.clip(art)
      return fit(x,y,w,h,cell)
    }).join('')
    // The item model samples tiny side surfaces from its own atlas and the dial from the placed block.
    if(name==='navigation_table_item')return fit(0,0,64,64,axle(soot))+fit(64,0,64,64,casing(brass))+
      fit(64,64,64,64,casing(brass))+fit(32,64,32,32,disc(brass,64,64,60))+body
    return body
  }
  return key=>{
    const id=key.slice(6),name=id.split('/').at(-1)
    const on=/_powered$|_on$/.test(name),lamp=on?coral:soot
    const pad=(art,w=128,h=128,x=0,y=0)=>fixed(fit(x,y,w,h,art))
    if(name.startsWith('music_disc_'))return fixed(record(name))
    if(name.startsWith('shipping_manifest_model'))return fixed(manifest(name))
    if(parts[id]||name==='analogue_controller_base'||name==='advanced_controller_base'||
      id==='aileron_bearing/body_alt'||id==='alternator/ion_engine_powered'){
      const draw=i=>hardware(id,i)
      if(name==='camera_on')return anim(12,draw,1)
      // The bearing has 1/128-wide faces. Keep a complete texel on each even in the smaller export.
      if(name==='vector_bearing')return fixed(fit(0,0,256,256,draw(0)),256,256)
      if(name==='advanced_contraption_controller_base')return anim(3,draw,5,true,null,256)
      if(id.startsWith('alternator/ion_engine'))return fixed(fit(0,0,256,256,draw(0)),256,256)
      if(name==='advanced_contraption_controller_details')return anim(4,draw,1)
      return fixed(draw(0))
    }
    if(name.startsWith('advanced_display'))return display(name)
    if(name.startsWith('vault_'))return vault(id)
    if(name.startsWith('fluid_tank')){
      if(name.endsWith('connected'))return joining(name,4)
      if(name.includes('window')){
        const k=name.endsWith('single')?64:128
        return pad(times(4,i=>turn(i*90,plate(copper,0,0,128,13,3)))+
          alpha(.4,p(teal,[[5,'M14 56L54 14 73 14 14 74Z M105 58L65 111 76 111 112 78Z']])),k,k)
      }
      return fixed(name.endsWith('top')?stand:name.endsWith('inner')?drum(soot):surface(copper))
    }
    if(name.startsWith('thruster_flame')){
      const frame=i=>fire(name.includes('superheated')?teal:amber,i)
      return /\d$/.test(name)?fixed(frame(+name.at(-1))):anim(4,frame,1,false,[0,1,2,3])
    }
    if(name==='steam_anim'){
      const sheet=anim(8,i=>puff(i,grey,true),1)
      if(id===name)delete sheet.mcmeta
      return sheet
    }
    if(name.startsWith('alternator_arc')){
      if(!['alternator_arc','alternator_arc_e'].includes(name)){
        return {skip:'Shader data for '+name+' must keep its calibrated channels.'}
      }
      return anim(4,i=>{
        const arc='M3 69L32 '+(36+i*13)+' 61 77 73 '+(28+i*5)+' 97 67 125 '+(33+i*19)
        return (name.endsWith('_e')?box(soot,0,0,0,128,128):panel(soot))+
          stroke(arc,teal[2],10)+stroke(arc,teal[5],4)
      },2)
    }
    if(name.startsWith('adjustable_burner')){
      return fixed(burner(name.endsWith('soulful')?teal:amber))
    }
    if(name.startsWith('gantry_shaft')){
      const shaft=drum(name.includes('powered')?copper:steel)+turn(90,fit(14,14,100,100,arrow))
      return fixed(name.includes('flipped')?turn(180,shaft):shaft)
    }
    if(name.includes('link_base')){
      const link=fit(4,4,48,56,panel(wood)+disc(soot,64,64,35))+fit(4,68,48,56,panel(wood)+rail(soot))
      const contacts=times(2,j=>fit(64,6+j*61,56,39,panel(steel)+power(lamp,64,64,42)))
      return fixed(link+contacts+plate(lamp,0,57,52,8,1))
    }
    if(name.includes('link_details')){
      const lamp=name.startsWith('gyro')?teal:violet
      return fixed(fit(0,0,50,56,pipe(copper))+fit(50,0,40,56,pipe(steel))+
        fit(96,0,32,64,panel(lamp))+fit(0,64,64,64,controller(wood))+fit(64,64,48,64,panel(wood))+
        (name.startsWith('gyro')?fit(104,68,20,56,hose(wood,false)):''))
    }
    if(name.endsWith('bearing_side'))return fixed(drum(name.includes('windmill')?wood:steel)+
      fit(0,45,128,38,pipe(name.includes('propeller')?copper:brass)))
    if(name.startsWith('redstone_')&&name!=='redstone_indicator')return pad(plate(lamp),80,24,24)
    const socket=panel(steel)+disc(soot,64,64,49)+disc(brass,64,64,38)+plate(soot,42,42,44,44)
    const block={
      redstone_indicator:[plate(coral),64,32],
      swivel_bearing:[stand+star(brass)],
      alternator_coil:[drum(copper)],
      alternator_vu:[dial],
      motor_stress_vu:[dial],
      alternator_vu_needle:[needle],
      cable:[wires],
      pipes_base:[pipe(steel)],
      pipes_connected:[wires,128,96],
      andesite_casing:[casing(id.startsWith('gantry/')?brass:steel)],
      axis:[pipe(),32,128,48],
      axis_top:[panel(steel),32,32,48,48],
      bearing_top:[stand],
      top:[rim(steel,17)+fit(15,15,98,98,rim(oak,12))],
      bidirectional_gearbox_casing:[socket+fit(0,4,128,42,arrow)+turn(180,fit(0,4,128,42,arrow))],
      'blackstone-alloy':[panel(soot)],
      blackstone_casing:[blackstone],
      contraption_network_linker_plane:[tablet(soot)+fit(23,15,82,82,signal)],
      gearbox_top:[surface(ash)+disc(steel,64,64,34)],
      industrial_iron_block:[surface(steel)],
      industrial_iron_block_top:[surface(steel)+rail(soot)],
      machine_base_top:[surface(soot)+plate(steel,24,24,80,80)],
      observer_box:[surface(steel)+slats(soot,6)],
      observer_indicator:[plate(coral),112,112,8,8],
      back:[panel(steel)+slats(steel),128,117],
      front:[panel(teal)+signal,128,117],
      launcher_cannon_1:[drum(ash)+bolts()],
      launcher_cannon_2:[socket,128,120],
      blades:[rotors(steel,6),112,112,8,8],
      casing:[surface(copper)+slats(steel)],
      side:[drum(id.includes('fuel')?copper:soot)],
      gearbox:[socket],
      gyroscopic_propeller_bearing:[stand+compass],
      ship_dock_item:[plate(volt),32,96],
      motor_terminal_off:[surface(soot)+power(soot,64,64,33)],
      motor_terminal_on:[surface(soot)+power(coral,64,64,33)],
      belt:[panel(soot)+times(4,i=>plate(leather,i*32,1,32,126))],
      pinion:[boards()+cog(steel,8)],
      pinion_bottom:[boards()+disc(steel,64,64,32)],
      propeller_bearing:[stand+disc(copper,64,64,23)],
      rope_knot:[panel(leather)],
      bundled_cable:[wires+plate(soot,56,0,18,128)],
      ship_dock:[casing(ash)+scope()],
      ship_dock_indicator:[plate(volt),112,112,8,8],
      dock_powered:[docking()],
      shipping_manifest_belt_casing:[drum(leather)+bolts()],
      steam_vent_base:[stand+slats(steel),116,120,4,4],
      steam_vent_head:[drum(steel)+slats(soot)],
      steam_vent_head_brass:[drum(brass)+slats(soot)],
      transmission_casing:[casing(steel)],
      transmission_opening:[panel(ash)+cog(steel,8)]
    }
    if(block[name])return pad(...block[name])
    if(name==='blackstone_casing_connected')return joining(name)
    if(name==='side_connected')return joining(name,2)
    if(name==='texture')return fixed(fit(0,0,32,64,panel(steel)))
    throw new Error('Unknown entry '+key)
  }
},require('./block-uv.json'))

module.exports=(k,items,blocks)=>{
  const {paint:p,place,steel,brass,amber,wood,leaf,grey,teal,violet,cloth,at,rot,around,rect,poly,line,
    oct,nut,rail,cog,fan,raw,drill,ingot,dust,plate,ring,wire,ramp,color,fluids,gearParts,alpha,group:g}=k
  const strip=(name,template)=>{
    const [hex,opacity,gas]=template?['bcbcbc',255,+name.includes('steam')]:fluids[name]
    const m=ramp(hex)
    const frames=template?({lava_like:20,steam_like:16,plasma_like:32,water_like:32})[name]:
      name==='soldering_alloy'?20:/^(high_pressure_)?(heavy_water_)?steam$/.test(name)?16:32
    const plasma=/plasma|uu_matter/.test(name)
    const viscous=/rubber|molten|lava|glue|nylon|poly/.test(name)
    const frame=i=>{
      const phase=Math.PI*2*i/frames
      const y=Math.round(7*Math.sin(phase))
      const x=Math.round(8*Math.cos(phase))
      const wave=p(m,[
        [2,'M-43 1 L-19 -10 6 -6 20 -9 46 -4 27 9 -2 6 -16 12Z'],
        [3,'M-32 -2 L-17 -9 10 -4 22 -6 38 -4 14 1 -5 -1Z'],
        [4,'M-34 -1 L-19 -10 6 -6 -3 -3 -16 -5Z M-5 4 L16 -3 31 0 25 4Z']
      ])
      return alpha(opacity/255,rect(0,0,128,128,m[3])+around(4,j=>{
        const a=(j%2?94:29)+(j%2?-x:x)
        const b=16+32*j+(j%2?-y:y)
        const glow=poly(m,5,'-16 9L-6 -2 -7 -7 11 -12 2 -2 10 0')
        const shape=plasma?wave+glow:gas?at(0,0,wave,18,.78):viscous?g('scale(.75 1.45)',wave):wave
        const bubbles=place(45-x,4+j*32,14+2*j,ring(m))+place(66+x,20+j*32,8,oct(m))
        const row=at(a,0,shape)+at(a>64?a-128:a+128,0,shape)
        return at(0,b,row)+(b<20||b>108?at(0,b<20?b+128:b-128,row):'')+
          (gas?bubbles:poly(m,4,`59 ${b}l15 -4 -9 5`))
      }))
    }
    const strip={w:128,h:128*frames,body:around(frames,i=>at(0,128*i,frame(i)))}
    if(!template){
      const animation={frametime:name==='helium_plasma'?1:2}
      if(frames===20)animation.frames=Array.from({length:38},(_,i)=>i<20?i:38-i)
      strip.mcmeta={animation}
    }
    return strip
  }
  const progress=(name)=>{
    const numerator=name==='long_arrow'?2:1
    const sign=m=>{
      const arrow=poly(m,4,'8 44L70 44 70 18 120 63 70 109 70 84 8 84',6)
      switch(name){
        case 'triple_arrow':return around(3,i=>place(42*i,41,42,arrow))
        case 'long_arrow':return g('scale(2 1)',arrow)
        case 'centrifuge':return fan(m)
        case 'circuit':return line('M10 72H42V24H82V72H119 M43 108H82V72',m,13)
        case 'compress':return place(2,28,61,arrow)+place(65,28,61,rot(180,arrow))
        case 'extract':return place(2,28,61,rot(180,arrow))+place(65,28,61,arrow)
        case 'macerate':return cog(m)
        case 'magnet':return poly(m,4,'18 24L43 24 43 82 85 82 85 24 110 24 110 92 95 112 31 112 18 92',5)
        case 'slice':return gearParts.blade(m)
        case 'wiremill':return wire(m)
        case 'canning':return rail(m,28,12,72,105)+line('M6 25H121 M6 101H121',m,5)
        case 'furnace':return poly(m,4,'12 86L20 40 45 56 68 6 83 63 100 47 116 86 95 119 41 117',5)
        default:return arrow
      }
    }
    return {w:128*numerator,h:256,body:sign(steel)+at(0,128,sign(amber))}
  }
  function suit(name){
    const lower=name.endsWith('_2')
    const m=name.startsWith('rubber')?ramp('665164'):name.startsWith('quantum')?ramp('2e7fb5'):
      name.startsWith('gravi')?violet:steel
    const section=(x,y,w,d,h)=>{
      const patch=(u,v,a,b)=>rect(u,v,a,b,m[1])+rect(u+1,v+1,a-2,b-2,m[2])+
        rect(u+1,v+1,a-2,2,m[4])+rect(u+1,v+b-4,a-2,2,m[3])
      return patch(x+d,y,w,d)+patch(x+d+w,y,w,d)+patch(x,y+d,d,h)+patch(x+d,y+d,w,h)+
        patch(x+d+w,y+d,d,h)+patch(x+2*d+w,y+d,w,h)
    }
    const rubber=name.startsWith('rubber')
    const full=name.startsWith('quantum')
    let body=''
    if(full||rubber)body+=section(0,64,16,16,48)
    if(lower&&rubber)return {skip:'No rubber leg armour. Leave the unused second UV sheet in the mod.'}
    if(!lower&&(full||rubber)){
      body+=section(0,0,32,32,32)+rect(32,42,32,13,steel[0])+rect(34,44,28,8,teal[4])
    }
    if(!rubber){
      body+=section(64,64,32,16,48)
      if(!lower)body+=section(160,64,16,16,48)+nut(brass,96,99,16)
      if(!full)body+=rail(brass,130,84,13,37)+rail(brass,145,84,13,37)
    }
    return {body,w:256,h:128}
  }
  const worker=zombie=>{
    const m=zombie?wood:brass
    const body=rect(64,43,64,10,steel[0])+rect(128,79,96,65,steel[2])+
      rect(144,80,32,59,wood[2])+rect(149,81,22,34,m[3])+rect(151,83,18,28,steel[1])+
      rect(152,102,16,6,m[4])+rect(12,80,60,15,wood[3])+rect(176,84,15,29,m[2])+
      rect(192,92,32,28,wood[2])+nut(brass,207,104,18)
    return {body,w:256,h:256}
  }
  const aroundOre=n=>Array.from({length:5+n%4},(_,i)=>{
    const a=(i*7+n)*2.4
    const d=13+i*5
    return [64+d*Math.cos(a),64+d*Math.sin(a),n*15+i*39,.36+(i+n)%3*.14]
  })
  const material=(path,kind)=>{
    const common={
      battery_underlay:rail(steel,48,5,31,16),drill_underlay:place(0,56,67,cog(steel)),
      fine_wire_overlay:rail(steel,48,32,19,69),fuel_rod_double_overlay:rot(-43,rail(steel,45,43,14,45)),
      fuel_rod_quad_overlay:rot(-43,rail(steel,50,21,14,89)),
      tank_overlay:alpha(.33,poly(grey,5,'15 77L74 16 83 17 15 91')),
      barrel_side_overlay:rail(steel,0,16,128,13)+rail(steel,0,99,128,13),
      magnetic:k.magnet,n_doped:line('M47 65L47 43 76 61 76 39',teal,4),p_doped:line('M55 67L55 40 74 40 55 55',wood,4)
    }
    if(path.includes('/blocks/')){
      if(kind==='coal')return k.neutral(blocks('lignite_coal_block'))
      const marks={
        copper:around(4,i=>nut(grey,18+i%2*92,18+Math.floor(i/2)*92,18)),
        emerald:poly(grey,3,'63 16L92 40 92 85 63 111 36 85 36 40',4)+poly(grey,5,'42 45L60 28 48 64'),
        diamond:poly(grey,4,'64 21L107 64 64 107 21 64',4)+poly(grey,5,'64 27L88 56 40 56'),
        iron:around(2,i=>rect(5,43+i*42,118,3,grey[1])),
        netherite:rail(grey,8,15,112,13)+rail(grey,8,100,112,13),
        lapis:place(24,24,80,oct(grey)),redstone:place(23,23,82,cog(grey))
      }
      return k.neutral(blocks('silver_block'))+(marks[kind]||'')
    }
    if(path.includes('/raw/')){
      const r=({gold:35,iron:-26,iridium:61,uranium:12,copper:0})[kind.split('_')[0]]
      if(kind.endsWith('_block'))return rot(r===35?90:r<0?180:0,k.neutral(blocks('raw_silver_block')))
      return place(6,6,116,rot(r,raw(grey)))
    }
    if(path.includes('/gems/'))return raw(grey)
    if(path.includes('/ores/')){
      const types=['coal','copper','diamond','emerald','gold','iron','lapis','nether_gold','old','quartz','redstone']
      const n=types.indexOf(kind)
      return rot(90*(n%4),k.flakes(grey,aroundOre(n)))
    }
    if(kind==='ore')return k.flakes(grey,[
      [22,20,5,.55],[57,34,-26,.4],[99,35,8,.65],[66,84,29,.63],[101,95,13,.49],[26,76,5,.55]
    ])
    if(path.includes('/shiny/')){
      const art=gearParts[kind.replace('_overlay','')](grey)
      return art.split('\n').filter(x=>!x.includes('<path')||x.includes('#ffffff')).join('\n')
    }
    if(common[kind])return common[kind]
    if(gearParts[kind])return k.neutral(gearParts[kind](grey))
    if(kind==='machine_casing_special')return k.neutral(blocks('steel_machine_casing'))+place(24,24,80,cog(grey))
    const part=kind
    return k.neutral(blocks('steel_'+part))
  }
  const gui=require('./miGui.cjs')(k)
  return path=>{
    const name=path.split('/').pop()
    if(path.startsWith('gradient_maps/'))return {skip:'MI reads a fixed 256-sample RGB table. Preserve native lookups.'}
    if(path.startsWith('template/'))return ingot(color(name.slice(0,-6)))
    if(path.startsWith('materialsets/'))return material(path,name)
    if(path.startsWith('fluid/template/'))return strip(name,true)
    if(path.startsWith('fluid/'))return name.endsWith('_still')?strip(name.slice(0,-6),false):items(name,0)
    if(path.startsWith('models/armor/'))return suit(name)
    if(path.startsWith('entity/'))return worker(path.includes('zombie'))
    if(path.startsWith('gui/progress_bar/'))return progress(name)
    if(path==='gui/container/slot_problem')return k.stroke('M16 16L112 112 M16 112L112 16',wood[3],12)
    if(path==='guidebook/coke_oven')return blocks('fire_clay_bricks')+
      blocks('machines/coke_oven/overlay_front_active',0)
    if(path==='gui/colorbar')return {skip:'Exact selection coordinates in the native multicolour lookup.'}
    if(gui[path])return gui[path]
    throw new Error('Missing MI extra '+path)
  }
}

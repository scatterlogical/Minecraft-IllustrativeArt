// Original foundry studies. The parts and block stamps use the same six-plane material ramp.
const {materials,fluids,timing}=require('./miData.cjs')
module.exports=(kit,paths)=>{
  const {paint:p,group:g,steel,brass,leaf,wood,grey,teal,cloth,violet,place,amber,stroke,alpha,pin}=kit
  const out={}
  const at=(x,y,art,r=0,s=1)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,art)
  const around=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const sun=(n,art,x=64,y=64)=>around(n,i=>at(x,y,art,360*i/n))
  const rot=(deg,art)=>g(`rotate(${deg} 64 64)`,art)
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#${c}"/>`
  const line=(d,m,w=7)=>stroke(d,m[0],w+5)+stroke(d,m[3],w)
  const ramp=hex=>{
    const rgb=hex.match(/../g).map(v=>parseInt(v,16))
    const combine=(base,f)=>base.map((v,i)=>Math.round(v*(1-f)+rgb[i]*f).toString(16).padStart(2,'0')).join('')
    return [.12,.39,.67,.93].map(f=>combine([20,14,34],f)).concat([.61,.17].map(f=>combine([255,251,244],f)))
  }
  const color=key=>materials[key]?ramp(materials[key]):({
    basic:steel,steel,advanced:teal,highly_advanced:violet,quantum:ramp('2666ca'),turbo:amber,
    creative:ramp('d05cdb'),netherite:ramp('504951'),old:grey,nether_gold:brass
  })[key]||steel
  const poly=(m,shade,d,w)=>p(m,[[shade,'M'+d+'Z',w]])
  const oct=(m,width=3.6)=>p(m,[
    [3,'M12 44 L39 13 87 11 116 38 117 86 91 115 42 118 11 91Z',width],
    [2,'M13 88 L32 74 54 93 87 89 105 71 114 41 115 85 89 113 42 116Z'],
    [1,'M41 112 L88 100 111 75 115 84 89 113 43 116Z'],
    [4,'M14 45 L40 15 86 13 106 33 79 23 51 25 23 50 14 79Z'],
    [5,'M14 46 L40 15 76 14 42 21 20 47 14 70Z']
  ])
  const nut=(m,x=64,y=64,d=22)=>place(x-d/2,y-d/2,d,oct(m,11)+poly(m,1,'26 71 L81 36 97 52 42 90'))
  const rail=(m,x,y,w,h)=>g(`translate(${x} ${y}) scale(${w/100} ${h/32})`,p(m,[
    [3,'M0 6 L7 0 96 0 100 6 100 24 94 32 5 32 0 25Z',3],
    [1,'M2 21 L11 24 92 21 98 8 98 23 92 30 6 30Z'],
    [4,'M2 6 L7 2 95 2 88 7 12 7 2 14Z'],[5,'M7 3 L54 2 18 5Z M33 9 L45 9 39 14 20 15Z']
  ]))
  const glass=m=>oct(m)+poly(m,1,'25 51 L50 29 85 32 103 49 100 83 82 99 43 100 23 78',3)
  const cog=(m,solid=false)=>{
    const tooth=p(m,[[3,'M-10 -37 L-9 -59 8 -59 12 -39Z',3],[1,'M4 -58 L7 -57 10 -42 4 -44Z']])
    const hole='M42 59L57 43 77 44 88 57 84 77 70 87 52 85 41 73Z'
    return sun(8,tooth)+p(m,[
      [3,'M19 48 L43 21 81 19 107 40 111 76 87 105 50 110 19 84Z '+(solid?'':hole),4],
      [1,'M21 73 L37 88 66 97 91 89 108 65 109 75 86 103 49 108 21 83Z'],
      [4,'M21 49 L44 23 80 21 91 31 56 28 32 54 26 77Z M78 86 L91 74 91 61 97 68 92 82Z'],
      [5,'M22 49L44 23 69 22 44 30 25 59Z M41 58L47 44 66 38 54 43Z']
    ])
  }
  const fan=m=>sun(5,p(m,[
    [3,'M-6 -7 L-18 -24 -11 -47 12 -58 31 -48 16 -36 9 -8Z',3.5],
    [1,'M-6 -8 L-13 -25 4 -21 12 -40 27 -48 14 -33 7 -9Z'],
    [5,'M-16 -24 L-9 -46 12 -56 18 -51 0 -42Z']
  ]))+nut(m,64,64,39)
  const rod=m=>at(18,110,rail(m,0,-10,128,20),-45)
  const chip=m=>p(m,[
    [3,'M-22 -10 L-3 -21 15 -15 21 3 10 18 -14 20 -23 7Z',3.5],
    [1,'M-20 6 L-5 12 10 7 17 -6 19 2 9 16 -13 18Z'],
    [2,'M-5 12 L5 -9 13 -13 17 -6 10 7Z'],
    [4,'M-20 -9 L-2 -19 11 -14 -4 -9 -11 1Z'],
    [5,'M-19 -9 L-3 -18 -8 -12Z']
  ])
  const flakes=(m,spots)=>spots.map(([x,y,r,s])=>at(x,y,chip(m),r,s)).join('')
  const raw=m=>flakes(m,[[47,45,-16,1.51],[88,52,26,1.24],[69,88,-7,1.64],[25,82,29,.62]])
  const drill=m=>p(m,[
    [2,'M10 76 L30 54 38 54 52 34 66 35 73 22 119 8 107 52 95 58 95 70 72 79 69 92 52 98 38 115Z',4],
    [1,'M34 93 L54 72 73 64 97 43 116 13 105 50 92 56 93 68 70 77 67 90 50 96 37 111Z'],
    [4,'M14 75 L31 56 57 57 27 70 64 66 24 85Z M47 49 L53 36 92 38 72 43Z M72 30 L77 23 113 11 92 25Z'],
    [5,'M27 70 L46 67 21 81Z M54 37 L74 39 48 46Z'],
    [0,'M31 90 L81 73 65 83Z M55 61 L95 52 89 59Z M78 34 L105 32 100 37Z']
  ])
  const ingot=m=>p(m,[
    [3,'M7 70 L21 49 78 22 111 34 121 60 61 104 11 88Z',4],
    [2,'M12 75 L61 88 119 56 119 60 61 102 13 86Z'],
    [1,'M61 73 L110 36 119 59 61 102Z'],
    [4,'M22 51 L78 24 107 35 60 67Z M66 74 L87 59 73 88 64 96Z'],
    [5,'M23 51 L79 24 88 28 68 33 34 54 58 66Z M23 55 L59 69 59 79 54 71Z'],
    [2,'M61 43 L75 35 89 40 72 48Z M92 73 L104 46 108 43 102 66Z']
  ])
  const dust=m=>p(m,[
    [3,'M9 87 L32 61 43 63 55 40 76 35 94 60 106 60 123 88 94 98 63 95 47 104 20 97Z',3.6],
    [2,'M26 92 L61 59 60 73 88 54 93 64 103 62 120 87 92 96 62 92 45 101Z'],
    [1,'M48 98 L77 83 93 87 112 79 119 86 95 95 62 92Z'],
    [4,'M12 86 L34 63 41 67 56 42 75 37 60 49 46 74Z M63 82 L85 61 82 70Z'],
    [5,'M57 42 L74 38 58 48 41 69Z M23 78 L31 67 35 68Z']
  ])+flakes(m,[[32,40,7,.25],[103,105,-6,.31],[101,44,20,.17]])
  const plate=m=>p(m,[
    [3,'M5 48 L73 17 122 49 121 66 56 111 7 69Z',4],
    [1,'M8 57 L56 91 119 50 119 65 56 109 9 68Z'],
    [4,'M9 48 L73 19 87 29 73 27 20 53 32 68Z M54 78 L82 30 95 36 74 64Z'],
    [5,'M10 49 L69 22 28 43 17 53Z M57 92 L76 82 57 104Z']
  ])
  const battery=m=>rail(steel,47,5,34,20)+p(m,[
    [3,'M32 24 L91 21 99 31 99 107 89 118 34 116 26 106 26 32Z',4],
    [1,'M32 104 L83 101 88 29 97 32 97 104 89 116 33 114Z'],
    [4,'M29 36 L37 25 84 24 50 34 36 102Z']
  ])+rail(steel,23,20,79,14)+rail(steel,24,99,78,17)+
    poly(brass,4,'69 39 L43 68 58 69 51 93 81 59 66 58',3)
  const ring=m=>p(m,[
    [3,'M7 59 L20 31 57 12 96 18 119 44 121 72 105 99 68 116 28 107 8 85Z '+
      'M28 66 L43 46 69 38 95 51 98 67 86 81 55 89 33 82Z',4],
    [1,'M11 74 L35 96 70 99 101 85 118 58 119 71 103 98 68 114 30 105 10 84Z'],
    [2,'M26 59 L39 36 69 26 93 36 105 59 94 47 68 36 41 44Z'],
    [4,'M10 59 L22 33 57 14 91 19 56 21 25 44 16 66Z M55 94 L93 82 76 94Z'],
    [5,'M18 48 L22 33 57 14 45 23Z']
  ])
  const wire=m=>at(64,61,around(4,i=>place(-48,-57+i*14,96,ring(m))),-29)+
    line('M95 77 L113 86 101 110 80 114',m,5)
  const bar=m=>rot(-43,rail(m,9,48,110,32)+rail(steel,12,43,16,41)+rail(steel,94,43,20,41))
  const bend=m=>p(m,[[3,'M9 71L22 33 47 17 80 17 108 34 119 66 99 101 72 113 83 73 59 54 36 60 20 94Z',4],
    [1,'M79 107L86 72 62 51 46 52 29 64 38 40 65 35 91 52 102 86Z'],
    [4,'M12 73L23 35 47 19 79 19 46 26 29 44Z M94 49L106 40 116 65 101 87Z']])
  const coil=m=>around(4,i=>rail(m,12,12+i*27,103,22))
  const blade=m=>p(m,[[3,'M8 98L44 29 104 7 120 37 74 85 28 111Z',4],
    [1,'M12 97L70 69 117 36 71 85 29 109Z'],[4,'M16 87L46 32 102 10 66 39Z'],
    [5,'M43 40L47 31 99 11 61 32Z']])+nut(m,31,87)
  const bolt=m=>rot(-45,rail(m,11,53,82,23)+rail(m,87,38,26,54)+
    around(4,i=>line(`M${21+i*13} 52l-6 24`,m,3)))
  const magnet=p(steel,[[2,'M17 81L43 85 55 112 42 121 12 112 5 92Z',3]])+
    poly(wood,3,'7 92L17 81 43 85 46 94 21 91',2)
  const gearParts={
    blade,bolt,plate,curved_plate:bend,large_plate:m=>place(3,24,111,plate(m))+place(10,-1,111,plate(m)),
    ingot,nugget:m=>at(64,64,chip(m),-15,1.8),double_ingot:m=>place(4,31,92,ingot(m))+place(18,0,100,ingot(m)),
    ring,rod,wire,gear:m=>cog(m),rotor:fan,battery,dust,tiny_dust:m=>place(19,19,90,dust(m)),
    crushed_dust:m=>dust(m)+flakes(m,[[50,54,36,.63],[77,41,-24,.55],[82,65,21,.4]]),
    drill_head:drill,drill:m=>at(21,0,drill(m),0,.84)+place(0,57,63,cog(steel)),
    fine_wire:m=>wire(m)+rail(steel,48,32,19,69),
    fuel_rod:bar,fuel_rod_depleted:m=>bar(m)+poly(steel,1,'34 77L70 37 89 48 43 94',3),
    fuel_rod_double:m=>place(1,0,99,bar(m))+place(25,24,99,bar(m)),
    fuel_rod_quad:m=>around(4,i=>place(i*16,i*16,77,bar(m))),
    control_rod:m=>bar(m)+pin(67,61,1.7),
    rod_magnetic:m=>rod(m)+magnet,wire_magnetic:m=>wire(m)+magnet,
    rotary_blade:m=>cog(m)+place(18,18,92,fan(m)),hammer:m=>rod(wood)+at(85,44,rail(m,-46,-17,92,34),45),
    n_doped_plate:m=>plate(m)+line('M47 65L47 43 76 61 76 39',teal,4),
    p_doped_plate:m=>plate(m)+line('M55 67L55 40 74 40 74 54 55 54',wood,4),
    hot_ingot:m=>ingot(m)+alpha(.68,poly(amber,4,'22 49L79 25 106 35 59 67'))
  }
  const names=Object.keys({...materials,netherite:1}).sort((a,b)=>b.length-a.length)
  const draw={...kit,at,around,sun,rot,rect,line,ramp,color,poly,oct,nut,rail,glass,cog,fan,rod,chip,flakes,raw,
    drill,ingot,dust,plate,battery,ring,wire,bar,bend,coil,blade,bolt,magnet,gearParts,fluids}
  const items=require('./miItems.cjs')(draw)
  const blocks=require('./miFactory.cjs')(draw)
  const rest=require('./miExtra.cjs')(draw,items,blocks)
  for(const path of paths){
    const tail=path.slice(path.indexOf('/')+1)
    const key=names.find(k=>tail.startsWith(k+'_'))
    const suffix=key&&tail.slice(key.length+1)
    const render=i=>{
      if(path.startsWith('item/')){
        if(tail.startsWith('raw_')&&!tail.endsWith('bucket'))return raw(color(tail.slice(4)))
        if(tail==='fire_clay_dust')return dust(color(key))+flakes(amber,[[47,70,-20,.36],[73,54,24,.3]])
        if(gearParts[suffix])return gearParts[suffix](color(key))
        return items(tail,i)
      }
      if(path.startsWith('block/'))return blocks(tail,i)
      return rest(path,i)
    }
    if(timing[path]){
      const [frames,frametime]=timing[path]
      const animation={frametime}
      if(frames===20)animation.frames=Array.from({length:38},(_,i)=>i<20?i:38-i)
      out[path]={body:around(frames,i=>at(0,128*i,render(i))),w:128,h:frames*128,mcmeta:{animation}}
    }else{
      const v=render(0)
      out[path]=typeof v==='string'?{body:v,w:128,h:128}:v
    }
  }
  return out
}

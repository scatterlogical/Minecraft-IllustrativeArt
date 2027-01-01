// Fusion layouts. Edge bits run clockwise from north, missing corner bits clockwise from NW.
const layouts=require('./meta/fusion.json')
const sheet={
  horizontal:[4,1,[0,2,10,8]],
  vertical:[1,4,[0,4,5,1]],
  simple:[4,4,[0,15,4,8, 10,5,2,1, 7,14,6,12, 11,13,3,9]],
  pieced:[5,1,[0,15,5,10,15],[0,0,0,0,15]],
  full:[8,6,[
    0,2,10,8,6,12,7,14, 4,6,14,12,3,9,11,13, 5,7,15,13,7,14,7,14,
    1,3,11,9,11,13,11,13, 15,15,15,15,15,15,15,15, 15,15,15,15,15,15,15,15
  ],[
    0,0,0,0,4,8,6,12, 0,0,0,0,2,1,3,9, 0,0,0,0,4,8,2,4,
    0,0,0,0,2,1,1,8, 5,15,9,3,11,7,4,8, 10,0,12,6,13,14,2,1
  ]]
}
module.exports=(kit,paths)=>{
  const f={...require('./fittings.cjs')(kit),...kit.production?.standard}
  const {paint:p,group:g,at,rot,repeat,path,fill,pin,ramp,gear,gem,ring,plate,four,board,boards,alpha,
    brass,steel,leaf,tile,timber,wood,clip}=f
  const materials={
    amethyst_block:'9e74d7',andesite:'8b8988',basalt:'565263',blackstone:'443b50',blue_ice:'6399f4',
    bone_block:'e4d7af',coal_block:'3b3846',cobbled_deepslate:'555562',cobblestone:'8b8b91',copper_block:'d77853',
    dark_prismarine:'2d6a68',diamond_block:'53ded8',diorite:'c4c6cd',dirt:'926447',emerald_block:'26b677',
    end_stone:'d6dca1',glowstone:'e99b41',gold_block:'ffbd36',granite:'ae695d',iron_block:'b8c3c8',
    lapis_block:'3659b4',mossy_cobblestone:'7b8079',nether_bricks:'542732',netherite_block:'52414b',
    netherrack:'924349',obsidian:'373053',prismarine_bricks:'4c9e9b',purpur:'b575ab',quartz_block:'e4dacc',
    red_nether_bricks:'992936',red_sandstone:'cd642e',redstone_block:'d22226',sandstone:'e1c48b',stone:'8b8990'
  }
  for(const [name,value] of Object.entries(timber))materials[name+'_planks']=value
  const face=(m,isWood,x,y,w,h,i)=>{
    if(isWood)return board(m,x,y,w,h,i)
    const j=[3,3,2,3,3,2,3][i%7]
    const light=[0,7,-4,9,-6][i%5]
    const planes=p(m,[
      [0,'M0 0H64V48H0Z'],[j,'M1 4L4 1H61L63 3V45L60 47H4L1 44Z'],
      [4,'M1 5L4 1H60L49 4 31 4 23 7 26 4 6 6 3 18 2 37Z'],
      [1,'M2 44L13 42 42 44 57 39 61 14 63 4V44L58 47H4Z'],
      [2,'M9 38L23 28 20 33 49 14 58 16 50 37 33 39Z'],
      [4,'M7 8L'+(29+light)+' 6 15 14 19 10 6 21Z M39 41L57 35 56 39Z']
    ])
    return at(x,y,g('scale('+w/64+' '+h/48+')',planes))
  }
  function pattern(name,style,m){
    const isWood=name.endsWith('_planks')
    const cobble=(x,y,w,h,i=0)=>face(m,isWood,x,y,w,h,i)
    const sweep=(nx,ny,fn)=>repeat(nx*ny,i=>fn(i%nx,Math.floor(i/nx),i))
    const bond=(nx,ny,offset=0,kind=0)=>{
      if(kit.production&&!isWood&&(!offset||ny%2===0))return kit.production.bricks(m,nx,ny,offset)
      const w=128/nx,h=128/ny
      return sweep(nx+1,ny,(j,k,i)=>cobble((j-(k%2)*offset)*w,k*h,w,h,i+kind))
    }
    const repeatArea=art=>sweep(3,3,(x,y)=>at((x-1)*128,(y-1)*128,art))
    const diamond=(nx,ny)=>at(64,64,g('scale(1.414214) rotate(45)',at(-64,-64,
      repeatArea(bond(nx,ny)))))
    const polished=p(m,[
      [3,'M0 0H128V128H0Z'],[2,'M0 87L37 54 26 71 95 28 89 41 128 19V128H0Z'],
      [3,'M8 128L63 87 54 99 128 56V128Z'],[4,'M0 0H89L38 25 53 13 0 54Z M67 106L128 52V74Z'],
      [5,'M0 8L40 0H48L7 16Z M71 83L101 60 95 68Z']
    ])
    const band=(n,s=0)=>repeat(n,i=>at(0,128*i/n,g('scale(1 '+4/n+')',p(m,[
      [2,'M0 0H128V32H0Z'],[0,'M0 29H128V32H0Z'],[3,'M0 1H128V16L91 11 61 21 36 13 0 19Z'],
      [4,'M0 1H128V6L65 4 33 9 24 4H0Z'],[1,'M0 28L69 26 80 19 113 27H128V30H0Z']
    ])),1,s))
    const facets=(n,wide=1)=>sweep(n,n,(x,y,i)=>at((x+.5)*128/n,(y+.5)*128/n,
      g('scale('+wide+' 1)',p(m,[
        [2,'M-16 -9L-6 -17 12 -14 19 -1 14 12 -9 16 -18 4Z',1.7],
        [3,'M-14 -8L-5 -15 10 -12 15 -2 2 9 -10 7Z'],[4,'M-13 -9L-5 -15 9 -11 3 -10 -12 3Z'],
        [1,'M-4 13L6 10 16 0 12 11Z']
      ])),3.15/n,[0,16,-15,6,40][i%5]))
    const rosette=(x,y,s,r=0)=>at(x,y,repeat(4,i=>rot(i*90,p(m,[
      [1,'M-1 -2L-12 -18 -3 -32 3 -32 12 -18Z'],[4,'M0 -29L0 -7 -9 -18Z'],
      [2,'M0 -28L9 -18 1 -7Z']
    ]),0))+gem(m,0,0,.39),s,r)
    const motif=(n,fn)=>sweep(n,n,(i,j,k)=>fn((i+.5)*128/n,(j+.5)*128/n,k))
    const frame=plate(m,0,0,128,128,6)+plate(m,11,11,106,106,5,true)
    const rib=repeat(4,i=>rot(i*90,path(m,4,'M5 3H123L113 9H16Z')+
      path(m,1,'M4 11H123L118 14H12Z')))
    const border=style.includes('border')||style==='framed'||style==='edged'
    const t=style.replace(/^bordered_|_bordered$|^smooth_/g,'')
    const wave=repeat(5,i=>at(0,i*32-16,p(m,[
      [1,'M0 12L30 0 51 7 77 22 98 24 128 12V22L98 34 77 32 48 15 31 10 0 22Z'],
      [4,'M0 10L30 -2 51 5 77 20 98 22 128 10V14L97 26 76 23 48 8 30 2 0 14Z']
    ])))
    const crest=kind=>frame+p(m,[
      [1,'M19 52L36 27 92 27 109 52 100 80 86 90 80 107H48L42 89 28 78Z',3],
      [3,'M23 52L38 31H90L104 52 97 77 81 85 78 102H51L46 86 31 75Z'],
      [4,'M26 52L39 32H86L46 40 36 57Z'],
      [0,'M34 56L52 59 56 72 39 68Z M94 56L76 59 72 72 89 68Z M59 79L64 71 69 79Z']
    ])+(kind==='boar'?p(m,[[2,'M40 77H88V97H40Z',2],[0,'M48 82H55V92H48Z M72 82H79V92H72Z'],
      [5,'M29 80L36 95 43 96 39 80Z M89 80L86 96 94 95 100 80Z']]):
      repeat(3,i=>fill(m,0,54+9*i,91,3,12)))
    let art=''
    switch(t){
      case 'bricks':art=bond(2,4,.5);break
      case 'small_bricks':art=bond(3,6,.5);break
      case 'large_bricks':art=bond(1,2,.5);break
      case 'brick':case 'brick_paving':art=bond(2,3,.5);break
      case 'diagonal_bricks':art=at(64,64,g('rotate(45) scale(1.414214)',at(-64,-64,
        repeatArea(bond(2,4,.5)))));break
      case 'rotated_bricks':case 'flooring':case 'brick_pattern':
        art=sweep(2,2,(x,y,i)=>at(x*64,y*64,rot((x+y)%2*90,repeat(t==='flooring'?4:2,j=>
          cobble(0,j*(t==='flooring'?16:32),64,t==='flooring'?16:32,i+j)),32)))+
          (t==='brick_pattern'?four(gem(m,64,13,.47)):t==='flooring'?four(pin(8,8,.48)):'');break
      case 'paving':case 'path':art=four(cobble(0,0,86,42,1))+cobble(42,42,44,44,2)+
        (t==='path'?four(path(m,0,'M17 4L29 15 21 18 35 30 25 18 33 15Z')):'');break
      case 'smooth':case 'dark':art=polished+(t==='dark'?alpha(.42,fill(m,0)):'');break
      case 'shiny':case 'glossy':case 'waxed':case 'polished':art=polished+
        (t==='polished'?rib:alpha(t==='waxed'?.18:.56,
          path(m,5,'M0 59L78 0H115L0 96Z M20 128L128 29V42L29 128Z')));break
      case 'beam':case 'beams':art=bond(4,1)+repeat(2,i=>at(0,17+83*i,plate(m,0,0,128,12,2)+
        repeat(4,j=>pin(15+32*j,6,.56))));break
      case 'crate':art=boards(m,6)+four(plate(m,0,0,128,15,2))+rot(45,plate(m,-6,56,140,16,3))+
        four(pin(9,9,1.12));break
      case 'diagonal_tiles':case 'rhombuses':case 'slanted_tiles':art=diamond(3,t==='diagonal_tiles'?3:2);break
      case 'diagonal_stripes':art=diamond(1,6);break
      case 'large_tiles':case 'large_squares':case 'big_tiles':art=cobble(0,0,128,128)+
        (t==='large_squares'?plate(m,16,16,96,96,7,true):'');break
      case 'tiles':case 'inverted_tiles':art=bond(2,2)+(t==='tiles'?'':motif(2,(x,y)=>
        plate(m,x-21,y-21,42,42,5,true)));break
      case 'small_tiles':case 'grid':art=bond(4,4)+(t==='grid'?motif(4,(x,y)=>pin(x,y,.81)):'');break
      case 'squares':case 'patterned_squares':case 'chiseled_squares':art=bond(2,2)+motif(2,(x,y)=>
        plate(m,x-25,y-25,50,50,5,true)+(t==='squares'?'':t==='patterned_squares'?rosette(x,y,.67):gem(m,x,y,.74)))
      break
      case 'scales':case 'rows':art=repeat(6,j=>repeat(5,i=>at((i-(j%2)*.5)*32,(j-1)*26,p(m,[
        [3,'M0 0H32V22L24 31 16 35 7 30 0 22Z',1.8],[2,'M1 15H31V22L16 33 2 22Z'],
        [4,'M2 20L16 28 30 18 27 24 16 32 3 23Z']
      ]))))+(t==='rows'?repeat(4,i=>plate(m,0,9+i*32,128,6,1)):'');break
      case 'woven':case 'fabric':case 'mesh':art=sweep(4,4,(x,y,i)=>at(x*32,y*32,rot((x+y)%2*90,
        cobble(0,0,32,32,i)+plate(m,-1,5,34,22,2)+(t==='woven'?'':plate(m,0,11,32,9,2,true)),16)));break
      case 'jagged_pattern':art=fill(m,2)+repeat(5,i=>at(0,32*i-16,p(m,[
        [0,'M0 17L32 -2 32 11 64 -2 96 11 96 -2 128 17V34L96 16V28L64 16 32 28V16L0 34Z'],
        [4,'M0 20L29 4V16L64 2 99 16V4L128 20V27L98 10V21L64 8 30 21V10L0 27Z'],
        [1,'M64 5L98 17V21L64 8Z M0 28L30 10V15Z M99 7L128 22V27Z']
      ])));break
      case 'wavy':case 'waves':case 'organic_pattern':art=fill(m,3)+wave+
        (t.includes('pattern')?alpha(.55,rot(90,wave)):'');break
      case 'bars':case 'pipes':case 'shafts':case 'pillars':case 'grooves':case 'tilled':
      case 'striped':case 'stripes':case 'worn_stripes':case 'lines':case 'slated_side':
        art=rot(['stripes','lines','worn_stripes','slated_side'].includes(t)?0:90,
          band(({lines:8,bars:6,shafts:3,striped:5,pipes:4,slated_side:7})[t]||4))
        if(/pipes|shafts|bars/.test(t))art+=plate(m,0,91,128,15,2)+repeat(4,i=>pin(16+i*32,98,.75))
        if(t==='worn_stripes')art+=four(path(m,1,'M31 0L49 20 35 14 56 36 43 20 55 26Z'))
        break
      case 'pillar':case 'pillar_side':case 'chiseled_pillar':case 'connecting_side':
        art=rot(90,band(3))+fill(m,1,17,0,8,128)+fill(m,1,103,0,8,128)+
          (t==='chiseled_pillar'?motif(1,(x,y)=>rosette(x,y,1)):'');break
      case 'pillar_end':case 'slated_end':case 'connecting_end':art=frame+plate(m,23,23,82,82,6)+
        plate(m,35,35,58,58,7,true)+plate(m,46,46,36,36,4);break
      case 'gears':
        art=frame+(kit.production?kit.production.meshed(m,64,41,46,0,m,true):
          gear(m,47,46,.84)+gear(m,90,87,.61)+gear(m,36,94,.35))
        break
      case 'crosses':case 'clovers':case 'decorated':case 'patterned':case 'chiseled_clovers':
        art=polished+motif(2,(x,y)=>rosette(x,y,t==='decorated'?.7:.93,/clover/.test(t)?45:0))+
          (t==='patterned'?rosette(64,64,.7,45):'');break
      case 'blobs':case 'chunks':case 'clumps':case 'cobbled':case 'pulverized':case 'crushed':case 'bundled':
      case 'compacted':case 'compressed':case 'muddy':case 'rocky':case 'soil':case 'meteoric':
        art=fill(m,1)+facets(({blobs:2,chunks:3,clumps:4,cobbled:5,pulverized:8,crushed:6,bundled:3,
          compacted:3,compressed:4,muddy:3,rocky:4,soil:7,meteoric:2})[t],t==='blobs'?1.15:1)
        if(['chunks','muddy','compacted','compressed','meteoric'].includes(t))art+=alpha(.5,four(
          path(m,4,'M4 51L85 13 65 28 27 46 47 31Z')))
        break
      case 'dotted':case 'spots':case 'ovals':case 'circles':case 'chiseled_circles':
        art=polished+motif(t==='dotted'?4:2,(x,y)=>at(x,y,g(t==='ovals'?'scale(1 .68)':'scale(1)',
          ring(m,0,0,t==='dotted'?.22:.81)+(t==='circles'?'':gem(m,0,0,.62)))));break
      case 'dented':case 'inverted_dented':case 'indented':art=bond(2,2)+motif(2,(x,y)=>
        plate(m,x-17,y-17,34,34,9,t!=='inverted_dented'));break
      case 'chiseled_piglin':art=crest('boar');break
      case 'skull':case 'chiseled_skeleton':art=crest('bone');break
      case 'chiseled_creeper':art=frame+path(m,0,'M26 32H54V59H26Z M74 32H102V59H74Z '+
        'M53 59H75V71H88V101H73V87H55V101H40V71H53Z');break
      case 'cracked':case 'sheared':art=polished+four(path(m,1,'M33 0L52 26 48 33 61 54 40 32 44 27Z'));break
      case 'rib':art=frame+repeat(4,i=>at(0,i*20,path(m,5,'M22 39L39 20H89L106 39 85 32H43Z',2)));break
      case 'spiral_pattern':case 'swirling':
        if(kit.production){
          art=require('../../BlockGenerators/relief.cjs')({motif:'scroll',color:m[3],depth:29,irregularity:0.94})
          break
        }
        art=polished+four(p(m,[
        [1,'M0 0H104L34 16 28 66 53 84 16 72Z'],[4,'M0 0L70 3 10 8 18 55Z']
      ]));break
      case 'plating':case 'plated':case 'sheets':case 'reinforced':case 'processed':case 'framed':
        art=(t==='sheets'?bond(2,3):frame)+four(pin(10,10,.86))
        if(t==='reinforced'||t==='processed')art+=four(rot(t==='reinforced'?45:0,plate(m,51,0,26,64,5)))
        if(t==='plated')art+=plate(m,28,28,72,72,6)
        break
      case 'mosaic':case 'pattern':case 'chiseled_cubes':art=bond(2,2)+four(rot(45,cobble(44,6,40,40),64,26))+
        rosette(64,64,t==='mosaic'?1.38:.9,45);break
      case 'chiseled_bricks':art=bond(2,4,.5)+rosette(64,64,1.64);break
      case 'cone':art=polished+ring(m,64,64,1.65)+p(m,[
        [3,'M20 47L45 21 82 21 108 47 108 82 82 106 45 106 20 82Z'],
        [4,'M20 47L45 21H82L62 58Z'],[5,'M24 47L46 24 58 54Z'],
        [1,'M20 82L62 58 108 82 82 106H45Z'],[2,'M62 58L108 47V82Z M45 106L62 58 82 106Z']
      ])+pin(62,58,.69);break
      case 'jewel':case 'jewel_block':case 'crystal':case 'cut':
        art=polished+ring(m,64,64,1.61)+gem(m,64,64,1.95)+(t==='cut'?rib:'');break
      case 'connecting':case 'bordered':case 'chiseled':case 'chiseled_border':case 'edged':case 'carved':
        art=frame+(t==='connecting'?four(plate(m,49,-5,30,69,4))+gem(m,64,64,1.7):
          t==='bordered'?rib:t==='edged'?four(pin(11,11,.77)):rosette(64,64,1.62,t==='carved'?45:0));break
      default:throw Error('Unhandled stone cut '+t)
    }
    if(style.startsWith('smooth_'))art+=alpha(.2,polished)
    if(name==='mossy_cobblestone')art+=four(p(leaf,[
      [2,'M2 13L33 2 62 9 34 13 20 33 13 24Z'],[4,'M5 14L29 6 12 19Z M33 8L56 10 39 13Z']
    ]))
    return fill(m,0)+art+(border?rib:'')
  }
  function connected(layout,art,m){
    if(!layout)return tile(art)
    let [cols,rows,edges,corners=[]]=sheet[layout]
    if(kit.production){
      const name=layout[0].toUpperCase()+layout.slice(1)
      const masks=require('../../BlockGenerators/extension/layouts.cjs').layouts[name][2]
      edges=masks.map(mask=>mask&15)
      corners=masks.map(mask=>{
        if(!['full','pieced'].includes(layout))return 0
        let bits=0
        for(let side=0;side<4;side++){
          const next=(side+1)%4
          if(mask&(1<<side)&&mask&(1<<next)&&!(mask&(16<<side)))bits|=1<<next
        }
        return bits
      })
    }
    const trim=p(m,[[0,'M0 0H128L123 5H5Z'],[4,'M1 1H127L124 3H4Z']])
    const shade=p(m,[[0,'M0 0H128L123 5H5Z'],[2,'M1 1H127L124 3H4Z']])
    const notch=path(m,0,'M0 0H6L5 5 0 6Z')+path(m,4,'M1 0H4V3H1Z')
    const defs='<defs><clipPath id="square"><path d="M0 0H128V128H0Z"/></clipPath>'+
      '<g id="tile" clip-path="url(#square)">'+art+'</g></defs>'
    const body=defs+edges.map((mask,i)=>at(128*(i%cols),128*Math.floor(i/cols),
      '<use xlink:href="#tile"/>'+repeat(4,j=>rot(j*90,
        ((mask>>j)&1?'':j===0||j===3?trim:shade)+((corners[i]>>j)&1?notch:''))))).join('')
    return {body,w:cols*128,h:rows*128,mcmeta:{fusion:{type:'connecting',layout,connections:{type:'false'}}}}
  }
  const out={}
  const controls=require('./rechiseledScreen.cjs')(f)
  for(const key of paths){
    const [category,k]=key.split('/')
    if(category==='screen'){out[key]=controls[k];continue}
    if(k==='chisel'){
      out[key]=tile(rot(45,p(steel,[
        [2,'M50 10H78V28L74 38V87L79 102 73 123H55L49 102 54 87V38L50 28Z',4],
        [4,'M53 11H74L58 21 60 76 56 83V35Z'],[5,'M53 12H75L54 16Z'],
        [1,'M66 41L73 30V84L78 101 70 119H67Z'],[5,'M50 102L67 108 73 121H55Z']
      ])+plate(wood,49,34,30,49,4)+repeat(4,i=>rot(-8,plate(brass,47,34+14*i,34,6,2),64,37+14*i))))
      continue
    }
    if(k==='template'||k==='template_overlay'){
      out[key]=tile(k==='template'?fill(steel,0)+plate(steel,0,0,128,128,7):four(pin(10,10,1.05)))
      continue
    }
    const name=Object.keys(materials).find(x=>k.startsWith(x+'_'))
    if(!name)throw Error('Unknown material '+k)
    const m=ramp(materials[name]),style=k.slice(name.length+1)
    out[key]=connected(layouts[k],pattern(name,style,m),m)
  }
  return out
}

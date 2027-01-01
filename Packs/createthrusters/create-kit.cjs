// Component library for the two workshops. Coordinates in eighths of a block pixel.
module.exports = kit => {
  const {group:g,paint:p,steel,brass,teal,amber,wood,leaf,alpha,stroke} = kit
  const copper = '311d26 653330 984938 c56b42 eca16a fff2c1'.split(' ')
  const soot = '14131e 24202f 38303e 4b4453 716076 b19aa0'.split(' ')
  const volt = '1a2628 235743 4e9744 8ad645 c6fb68 f8ffca'.split(' ')
  const at = (x,y,a) => g('translate('+x+' '+y+')',a)
  const turn = (r,a,x=64,y=64) => g('rotate('+r+' '+x+' '+y+')',a)
  const fit = (x,y,w,h,a) => at(x,y,g('scale('+w/128+' '+h/128+')',a))
  const rect = (x,y,w,h) => 'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z'
  const box = (m,i,x,y,w,h) => p(m,[[i,rect(x,y,w,h)]])
  const times = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
  const plate = (m,x=0,y=0,w=128,h=128,b=6) => at(x,y,p(m,[
    [0,rect(0,0,w,h)],[3,rect(2,2,w-4,h-4)],
    [1,'M2 '+(h-2)+' L'+(b+2)+' '+(h-b-2)+' H'+(w-b-2)+' V'+(b+2)+' L'+(w-2)+' 2 V'+(h-2)+'Z'],
    [4,'M2 '+(h-2)+' V2 H'+(w-2)+' L'+(w-b-2)+' '+(b+2)+' H'+(b+2)+'Z'],
    [5,'M2 2 H'+(w*.54)+' L'+(b+2)+' '+(b*.55)+' 2 '+(h*.55)+'Z']
  ]))
  const panel = (m=steel) => plate(m)+p(m,[
    [2,'M8 119 L83 99 104 83 105 96 120 79 120 120Z M8 32 L57 8 92 8Z'],
    [4,'M9 9 H68L9 25Z M10 36L37 28 14 42Z']
  ])
  const disc = (m=brass,x=64,y=64,r=40) => at(x,y,g('scale('+r/64+')',p(m,[
    [0,'M-64 -20L-37 -54 4 -64 43 -49 64 -13 61 24 29 57 -14 64 -50 44 -64 15Z'],
    [3,'M-58 -19L-33 -50 3 -57 39 -44 58 -11 55 21 25 51 -12 58 -45 40 -58 13Z'],
    [1,'M-55 12L-22 36 11 32 38 15 55 -16 55 21 25 51 -12 58 -45 40Z'],
    [4,'M-57 5L-58 -19 -33 -50 3 -57 39 -44 5 -40 -29 -25Z'],
    [5,'M-56 -19L-33 -49 3 -56 -14 -44 -37 -32Z M30 42L51 14 46 30Z']
  ])))
  const glass = (m=teal,r=36,x=64,y=64) => disc(soot,x,y,r+5)+disc(m,x,y,r)+
    at(x,y,g('scale('+r/40+')',p(m,[
      [5,'M-28 -10L-16 -24 1 -27 -8 -16 -24 -8Z M-24 1L-15 -5 -16 2 -22 7Z'],
      [4,'M-1 26L27 12 21 21 8 29Z']
    ])))
  const bolts = (m=brass,i=15,r=6) => times(4,j=>turn(j*90,disc(m,i,i,r)))
  const cog = (m=brass,n=9,r=60,hole=true) => fit(64-r,64-r,2*r,2*r,
    times(n,i=>turn(i*360/n,plate(m,51,2,25,38,4)))+disc(m,64,64,50)+disc(soot,64,64,37)+
    times(4,i=>turn(90*i+22,box(m,3,57,23,14,38)+box(m,4,57,23,4,29)))+
    disc(m,64,64,21)+(hole?box(soot,0,55,55,18,18):disc(steel,64,64,11)))
  const star = (m=brass,x=64,y=64,r=26) => at(x,y,g('scale('+r/40+')',p(m,[
    [3,'M0 -41L10 -10 38 0 10 11 0 41 -10 11 -38 0 -10 -10Z',4],
    [5,'M-33 0L-8 -8 0 -36 0 0Z'],[1,'M0 36L0 0 32 0 8 9Z']
  ])))
  const slats = (m=steel,n=5) => times(n,i=>at(0,8+i*104/n,p(m,[
    [0,rect(17,0,94,81/n)],[1,rect(20,2,87,60/n)],
    [4,'M15 0H112L94 5H16Z'],[2,'M35 10L83 6 106 12Z']
  ])))
  const fire = (m,j=0) => {
    const dx = 12*Math.sin(j*1.7)
    return p(m,[
      [3,'M63 123 L28 111 13 86 19 54 29 74 50 43 '+(48+dx)+' 5 83 37 87 65 109 34 114 82 94 111Z',4],
      [2,'M21 80L38 92 48 66 60 35 56 88 89 95 111 64 100 104 66 120 38 112Z'],
      [4,'M45 112L32 92 48 98 68 44 82 79 81 90 97 72 90 103 66 117Z'],
      [5,'M54 110L64 77 71 95 83 91 72 110 61 115Z']
    ])
  }
  const fixed = (body,w=128,h=128) => ({body,w,h})
  const anim = (n,draw,frametime=2,interpolate=false,frames=null,size=128) => {
    const animation = {frametime,interpolate}
    if(frames)animation.frames=frames
    return {w:size,h:size*n,body:times(n,i=>at(0,i*size,fit(0,0,size,size,draw(i,n)))),mcmeta:{animation}}
  }
  return {...kit,g,p,copper,soot,volt,at,turn,fit,rect,box,times,plate,panel,disc,glass,bolts,cog,star,
    slats,fire,fixed,anim,...kit.production?.standard}
}

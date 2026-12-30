// Local coordinates are in half-texel units relative to a standard 64px skin.
const fs = require('node:fs')
const ink='221922', dark='37232a', steel='364251', slate='62717b', light='b2c0b8'
const leather='7f3030', red='b54934', rust='58232b', tan='c47646', bone='ffe1a1'
const bronze='874329', brass='df923c', shine='ffdc79', fire='fff4be'
const teal='12626a', blue='159797', mint='69ede0', deep='173346'
let svg
function group(transform){svg+='<g transform="'+transform+'">\n'}
function end(){svg+='</g>\n'}
function path(color,points){svg+='<path fill="#'+color+'" d="M'+points+'"/>\n'}
function rect(color,x,y,w,h){svg+='<rect fill="#'+color+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>\n'}
function line(color,width,points){
  svg+='<path fill="none" stroke="#'+color+'" stroke-width="'+width+'" d="M'+points+'"/>\n'
}
function both(draw){
  draw()
  group('translate(16 0) scale(-1 1)')
  draw()
  end()
}
function disk(color,radius){
  let points=[]
  for(let index=0;index<12;index++){
    const angle=(index+.5)*Math.PI/6
    points.push([Math.cos(angle),Math.sin(angle)].map(n=>Number((n*radius).toFixed(2))).join(' '))
  }
  path(color,points.join('L')+'Z')
}
function ring(x,y,radius,glass=false){
  group('translate('+x+' '+y+') scale('+(radius/3)+')')
  disk(ink,3.14)
  disk(bronze,2.84)
  path(brass,'-2.74 -.7L-2 -2L-.7 -2.74H.7L2 -2L2.74 -.7L2 1L-1.9 2Z')
  path(shine,'-2.74 -.7L-2 -2L-.7 -2.74H.7L-1 0L-2.74 .7Z')
  path(shine,'0 2.74L2 1L2.74 .7L2 2L.7 2.74Z')
  disk(ink,2.13)
  disk(glass?teal:steel,1.78)
  if(glass){
    path(deep,'-1.71 .45L-.6 -1.65H.5L1.6 -.5L.2 .4Z')
    path(blue,'-1.5 .85L1.7 -.5L1.2 1.2L.5 1.7H-.45Z')
    path(mint,'-.7 1.45L1.6 .1L1 1.3L.4 1.6Z')
    path(fire,'-1.6 -.15L-.9 -1.4L.4 -1.6L-1.2 .1Z')
  }else line(light,.45,'-.95 .95L.95 -.95')
  end()
}
function head(side,talking){
  rect(ink,0,0,16,16)
  path(dark,'0 0H16V10L12 14L13 10L6 15L8 10L2 14L3 11L0 14Z')
  path('54332e','0 0H16L11 3L13 2L7 8L8 4L2 9L4 4L0 7Z')
  path('89503b','0 2L8 0L3 3L5 1.7L0 4ZM9 2L16 0L11 3Z')
  if(side===1){
    path('a75841','0 4H16V12L12 15H4L0 12Z')
    path('e69960','1 5H15V11L12 13L8 14L3 12L1 10Z')
    path('ffbe7b','2 6H13L12 10L8 11L5 10L2 11Z')
    both(()=>{
      path('ba634a','1 7L6 8L7 11L2 10Z')
      path(ink,'1 7L6 8L6.6 9L2.6 9Z')
      path(fire,'2.4 8.6L6 9V10H3Z')
      rect(teal,4,8.7,1.6,1.55)
      rect(ink,4.4,8.7,.85,1.22)
      rect('ffffff',4,8.8,.55,.56)
      path(dark,'1 7L2.5 5.9L6.7 7.45L6.2 8.2L3 7Z')
      path('6e3a2b','2 6.3L2.5 5.9L6.7 7.45L5.4 7.36Z')
      path(dark,'0 6L1.2 7L2 10L4.5 12L4 10.9L8 13V16H0Z')
      path('694034','0 10L2.9 13L2.3 11.8L5 14L5.6 15.5L3 14.5L3.7 15.6L0 14Z')
      path('b47754','0 10L2 12L1.8 12.6Z')
      path('602d26','8 10.8L6 10.9L3.7 12.9L3 12.65L4 13.6L8 12.4Z')
    })
    path('ffbe7b','9 7.7L10 6.7L13.2 5.9L14.6 7L11.5 7.5L9.5 8.4Z')
    path(dark,'9.3 7.45L10.4 6L13.4 5.4L15 6.8L13 6.35Z')
    path('b45a3b','7.6 8L7 10.6L8.4 11.3L9.4 10.6L8.1 10.2Z')
    path(bone,'7.6 8L8.1 10.2L7.1 10.4Z')
    path('93513b','6 14L8 14.5L10 13.8L8 15.8Z')
    if(talking){
      path(ink,'5 12.65L11.5 12L9.6 14.3H7Z')
      path(fire,'5.3 12.65L11 12.15L10.1 12.95L6.4 13.2Z')
      path('e57a63','7 14L8.6 13.55L9.6 14.1L9 14.4H7.5Z')
    }else path(bone,'5.3 12.65L11.5 12L9.4 13L6.8 13.25Z')
    path(ink,'0 0H16V7L13 4L10 6L11 4L5 6.2L7 4L2 6L0 8Z')
  }else if(side===0||side===2){
    if(side===2)group('translate(16 0) scale(-1 1)')
    path('c87a51','11 7H14L14 9L16 7V11L13 13L11 11Z')
    path('ffb576','10 8L12 7L14 8L13 12H11Z')
    path('944735','11 9L13 8L12 11Z')
    ring(12,11.7,.9)
    if(side===2)end()
  }
}
function goggles(side){
  if(side>=4)return
  rect(ink,0,1.2,16,3.8)
  rect(bronze,0,1.7,16,2.5)
  rect(tan,0,1.7,16,.45)
  if(side===1){
    rect(brass,6,2.55,4,1.4)
    rect(shine,6,2.55,4,.45)
    both(()=>ring(4,3.25,3.08,true))
  }else{
    line(brass,.58,'6 1.6H10V4.5H6Z')
    rect(shine,6,1.4,4,.5)
    ring(3,3,.76)
    ring(13,3,.76)
  }
}
function jacket(side){
  rect(rust,0,0,16,24)
  path(leather,'0 0H16V19L12 21L11 15L7 19L1 16Z')
  path(red,'0 0H16L13 4L4 7L2 3L0 5Z')
  if(side===1){
    path(ink,'1 0H15L11 10L12 21H4L5 10Z')
    path(teal,'3 0H13L10 10L11 20H6L5 11Z')
    path(blue,'5 0L9 10L6 8Z')
    path('fff0c7','4 0H12L8 7Z')
    both(()=>{
      path(ink,'0 1L3 0L7 10L1 6L3 5Z')
      path(tan,'0 0H3L6.8 9L1.5 6L3.5 5Z')
      path(bone,'0 0H3L4 3Z')
      path(red,'0 9L4 10L1 14L2 12L0 13Z')
      for(let y of [10,13,16])ring(6.6,y,.7)
    })
    path(blue,'5 0H11L8 2L9 6L7 5L7.5 2Z')
    line(ink,3,'15 0L1 18')
    line(bronze,2.25,'15 0L1 18')
    line(tan,.4,'14.1 0L.1 18')
    line(shine,.5,'10 4.6L12.2 6.2L10.4 8.5L8.2 6.9Z')
    ring(12,14,2.25,true)
    line(brass,.45,'12 16L13 17L16 15')
  }else if(side===3){
    both(()=>{
      path(rust,'0 0L8 7V14L1 10L4 10L0 7Z')
      path(brass,'0 4L8 7V12L2 9L5 9L1 7L4 7Z')
      path(shine,'0 4L7 7L2 5.8Z')
      path(red,'0 16L6 14L4 16L8 15L1 19Z')
    })
    ring(8,9,3.8,true)
    path(fire,'8 3L9 8L12 9L9 10L8 15L7 10L4 9L7 8Z')
    path(brass,'8 3L9 8L8 9L12 9L9 10L8 15Z')
  }
  rect(ink,0,18,16,5)
  rect(bronze,0,18.6,16,3.7)
  rect(tan,0,18.6,16,.5)
  for(let x=2;x<16;x+=4)ring(x,20.5,.65)
  if(side===1){
    rect(brass,5.4,18,5.2,4.8)
    rect(shine,5.4,18,5.2,.8)
    rect(dark,6.3,19,3.4,2.9)
    rect(brass,8,20,2.6,.7)
  }
}
function arm(mechanical,side){
  rect(ink,0,0,8,24)
  if(mechanical){
    rect(steel,.5,0,7,20)
    for(const x of [1,5]){
      rect(bronze,x,6,2,9)
      rect(brass,x,6,1,8)
      rect(shine,x,6,.4,6)
    }
    rect(mint,3.5,7,1,8)
    path(bronze,'0 0H8V6L4 8L0 6Z')
    path(brass,'0 0H8V4L4 7L0 5Z')
    path(shine,'0 0H8L6 1L1 4Z')
    if(side===2)ring(4,3.7,3,true)
    else line(rust,.65,'1 3L4 5L7 3')
    rect(ink,0,10,8,3)
    rect(slate,0,10.4,8,.8)
    ring(4,11.5,2.2)
    path(ink,'0 13L4 15L8 13V21H0Z')
    path(brass,'0 14L4 16L8 14V19L4 21L0 19Z')
    path(shine,'0 14L4 16L1 18Z')
    path(bronze,'4 16L8 14V19L4 21Z')
    ring(4,17.5,2.15,true)
    for(let x=0;x<8;x+=2){
      rect(slate,x,21,1.6,2.7)
      rect(light,x,21,1.6,.65)
      rect(steel,x,22.6,1.6,.4)
    }
  }else{
    rect(rust,0,0,8,11)
    path(leather,'0 0H8V7L3 9L4 7L0 10Z')
    path(red,'0 0H8L2 5L4 2L0 4Z')
    if(side===0){
      path(ink,'1 2H7V6L4 8L1 6Z')
      path(teal,'1.5 2.5H6.5V5.6L4 7.3L1.5 5.6Z')
      path(shine,'2 5L4 3L6 5L4 4.4Z')
    }
    rect('c17245',0,12,8,6)
    path('f2a764','0 13H6L7 17H3Z')
    rect(tan,0,9,8,4)
    path(bone,'0 9H8L2 11L8 10V12H0Z')
    rect(dark,0,17,8,7)
    rect(bronze,0,17,8,2)
    rect(tan,0,17,8,.5)
    ring(4,18,1)
    for(let x=0;x<8;x+=2)rect(tan,x,22,1.5,2)
    if(side===0)ring(4,20,2,true)
  }
}
function leg(left,side){
  rect(ink,0,0,8,24)
  rect(steel,.3,0,7.4,12)
  path(deep,'0 5L8 2L2 8L8 6V11H0Z')
  path(slate,'0 0H8L1 4L4 1L0 2ZM0 8L6 6L3 8Z')
  if(left){
    rect(dark,0,3,8,2)
    rect(tan,0,3,8,.5)
    if(side===1)ring(5,4,1.25)
  }
  rect(dark,0,12,8,10)
  path('643732','0 12H8L3 17L6 15L1 21L2 17Z')
  rect(bronze,0,11,8,2)
  rect(tan,0,11,8,.6)
  rect(bronze,0,18,8,1.5)
  rect(bronze,0,22,8,.7)
  if(side===1){
    for(let y=13;y<18;y+=1.6)line(tan,.48,'2 '+y+'l4 1.5m0 -1.5l-4 1.5')
    path(steel,'0 21L2 20H6L8 21V22H0Z')
    path(light,'0 21L2 20H6L2 21Z')
    ring(left?6:2,12,1.25)
  }else if(side===0||side===2)ring(4,18.6,1)
  if(side===1||side===3){
    const inner=left===(side===1)?0:7.5
    rect(ink,inner,1,.5,22)
    rect(slate,inner,9,.5,1)
  }
}

function pouch(x,y){
  group('translate('+x+' '+y+')')
  rect(ink,0,0,4.8,5.7)
  rect(bronze,.4,.4,4,4.8)
  path(tan,'.4 .4H4.4V2L2.4 3L.4 2Z')
  rect(bone,.4,.4,4,.42)
  ring(2.4,3,.83)
  end()
}
function atlas(talking){
  svg='<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">\n'
  function part(u,v,w,h,d,paint){
    const faces=[[0,d,d,h],[d,d,w,h],[d+w,d,d,h],[2*d+w,d,w,h],[d,0,w,d],[d+w,0,w,d]]
    faces.forEach(([x,y,width,height],side)=>{
      const id='face_'+u+'_'+v+'_'+side
      group('translate('+(u+x)+' '+(v+y)+')')
      svg+='<clipPath id="'+id+'"><rect width="'+width+'" height="'+height+'"/></clipPath>\n'
      svg+='<g clip-path="url(#'+id+')">\n'
      paint(side)
      end()
      end()
    })
  }
  part(0,0,16,16,16,side=>head(side,talking))
  part(64,0,16,16,16,goggles)
  part(32,32,16,24,8,jacket)
  part(32,64,16,24,8,side=>{
    if(side===1||side===3){
      pouch(.2,17.8)
      pouch(11.2,17.8)
    }
  })
  for(const left of [false,true]){
    part(left?64:80,left?96:32,8,24,8,side=>{
      if(side<4)arm(left,side)
      else rect(side===5?dark:left?brass:leather,0,0,8,8)
    })
    part(left?32:0,left?96:32,8,24,8,side=>{
      if(side<4)leg(left,side)
      else rect(side===5?ink:steel,0,0,8,8)
    })
  }
  part(96,96,8,24,8,side=>{if(side===2)ring(4,3.7,3.2,true)})
  part(0,96,8,24,8,side=>{if(side===2)pouch(1.5,1.4)})
  return svg+'</svg>\n'
}
fs.mkdirSync('out',{recursive:true})
for(const label of ['Normal','Talking'])fs.writeFileSync('out/'+label+'.svg',atlas(label==='Talking'))

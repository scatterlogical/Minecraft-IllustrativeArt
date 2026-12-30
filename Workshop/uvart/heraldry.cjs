// Tinted emblems. The flag reads a horizontal 24x16 panel, the banner reads two 20x40 panels,
// and the shield reads a single smaller one. Preserve separate hits for handles and tool heads.
const {at,scale,rect,path,repeat}=require('../surface.cjs')
const {turn,stroke,fade,rune}=require('./materials.cjs')
const white='#fafafa',mark=d=>path(white,d)
const radial=(n,shape)=>repeat(n,i=>at(8,8,turn(i*360/n,at(-8,-8,shape))))
const symbols={
 anchor:'M7 0H9V4H13V6H9V13L12 11 11 9 16 8 15 13 14 12 8 16 2 12 1 13 0 8 5 9 4 11 7 13V6H3V4H7Z',
 balance:'M7 0H9V3L15 2V4H9V13L12 16H4L7 13V4H1V2L7 3ZM0 9H6L5 11H1ZM10 9H16L15 11H11Z',
 heart:'M0 4L4 1 8 4 12 1 16 4 15 9 8 16 1 9Z',
 diamond:'M8 0L14 8 8 16 2 8Z',
 rhombus:'M8 0L16 8 8 16 0 8Z',
 clubs:'M6 0H10L12 4 10 7 14 6 16 9 14 13H11L9 11 11 16H5L7 11 5 13H2L0 9 2 6 6 7 4 4Z',
 spades:'M8 0L16 8 15 12 12 13 9 11 11 16H5L7 11 4 13 1 12 0 8Z',
 moon:'M12 0Q4 7 13 13L16 12Q4 22 0 9Q0 0 12 0Z',
 sword:'M16 0L14 6 7 12 9 15 7 16 4 13 1 16 0 15 3 12 0 9 1 7 4 9 10 2Z',
 trident:'M0 1L4 4H3L5 9H7V3H6L8 0 10 3H9V9H11L13 4H12L16 1 14 9 9 12V16H7V12L2 9Z',
 shield:'M0 3L8 0 16 3 14 11 8 16 2 11ZM8 3L4 4 6 10 8 12Z',
 grass:'M0 16L1 10 4 14 3 3 7 12 9 0 10 11 15 4 13 13 16 11V16Z',
 kelp:'M6 16Q10 10 2 9L0 5 6 7 10 11 9 6 5 3 7 0 11 4 12 9 16 7 14 11 10 13 9 16Z',
 mushroom:'M0 9L2 4 6 1H11L15 5 16 9H10L12 16H4L6 9ZM4 5V7H6V5ZM9 3V5H11V3Z',
 frame:'M0 0H16V16H0ZM2 2V14H14V2Z',
 border:'M0 0H16V16H0ZM1.5 2V14H14.5V2Z',
 fire:'M4 16Q-2 13 2 5L5 8 6 0Q10 3 10 7L13 3Q19 10 11 16L9 10 6 12 7 16Z',
 lightning:'M7 0H15L9 6H14L3 16 6 9H1Z',
 feather:'M0 16L4 10 3 6 7 2 16 0 14 7 10 10 7 9 10 12 5 12 2 16Z',
 bird:'M8 11L1 7 0 1 6 4 8 7 11 3 16 2 13 8 10 11 12 16 8 14 5 16Z',
 mermaid:'M7 9Q4 6 3 1L8 4 12 0Q12 5 9 8L10 12 16 14 10 16 3 15 0 12Z',
 eye:'M0 8Q8 -3 16 8Q8 19 0 8ZM4 8Q8 16 12 8Q8 0 4 8ZM6 8L8 5 10 8 8 11Z',
 skull:'M2 12L0 7 2 2 8 0 14 2 16 7 14 12 11 12V16H9V13H7V16H5V12ZM3 6V10L7 9V7ZM13 6L9 7V9L13 10Z',
 troll:'M0 0L5 4H11L16 0 14 8 16 12 12 16H4L0 12 2 8ZM3 6L4 9 7 8ZM13 6L9 8 12 9ZM5 12V14H11V12Z',
 dragon:'M0 1L7 4 12 0 11 5 16 8 13 11 9 10 14 16H4L6 10 1 13 4 7ZM7 5L8 8 11 7Z',
 unicorn:'M0 16L3 10 2 1 6 4 14 0 10 5 16 11 13 14 8 10 9 16ZM6 6L7 9 9 8Z',
 sea_serpent:'M1 2L9 0 14 2 12 5 5 6 4 9 11 8 16 10 15 14 9 16 4 14 11 13 10 11 2 12 0 8 3 4 7 4Z',
 hammer_grip:'M0 12L11 0 16 5 4 16Z',
 hammer_head:'M0 5L5 0 16 11 11 16 5 9Z',
 screwdriver_grip:'M0 11L9 0 16 7 5 16 1 15Z',
 screwdriver_head:'M0 14L11 3 12 0 16 0 16 4 13 5 2 16Z',
 wirecutter_grip:'M0 12L7 0H9L16 12 14 16 8 5 2 16Z',
 wirecutter_head:'M1 0L7 6H9L15 0V9L8 16 1 9Z',
 warning:'M8 0L16 16H0ZM8 4L3 14H13ZM7 7H9V11H7ZM7 12H9V13H7Z',
 warning_hot:'M1 16V13H15V16ZM3 11L0 6 4 0 2 6 5 11ZM8 11L5 6 9 0 7 6 10 11ZM13 11L10 6 14 0 12 6 15 11Z',
 warning_magnet:'M0 0H5V10H11V0H16V12L12 16H4L0 12Z',
 warning_sound:'M0 6H4L9 1V15L4 10H0ZM11 4Q17 8 11 12V10Q13 8 11 6Z',
 warning_ear_defenders:'M0 8Q8 -7 16 8V15H11V7H13Q8 0 3 7H5V15H0Z',
 warning_turret:'M1 3H10V5H16V8H10V10H7L12 16H9L6 12 3 16H0L4 10H1Z',
 warning_falling:'M0 0H6V5H0ZM9 3L15 2 16 7 11 8ZM3 10H7V7L12 12 7 16V13H3Z',
 warning_cat:'M0 0L6 4H10L16 0 14 12 8 16 2 12ZM3 6L5 10 7 8ZM13 6L9 8 11 10ZM6 11L8 14 10 11Z',
 maple_leaf:'M8 0L11 5 14 3 13 8 16 7 13 12 9 12 9 16H7V12H3L0 7 3 8 2 3 5 5Z',
 australia_0:'M0 7L4 5 7 0 10 4 13 2 16 10 13 14 8 11 2 14Z',
 australia_1:'M0 3L4 5 8 3 12 8 16 10 11 13 6 10 0 11Z',
 weezer:'M0 2H3L6 10 8 5 10 10 13 2H16L11 15 8 11 5 15Z',
 phantom:'M0 2L6 5 8 3 10 5 16 2 12 14 10 10 8 16 6 10 4 14Z',
 squid:'M2 2L8 0 14 2 15 10 16 16 12 11 10 16 8 11 5 16 4 11 0 16ZM4 5V8H6V5ZM10 5V8H12V5Z',
 piglin:'M1 0L5 3H11L15 0V8L13 15H3L1 8ZM3 6V8H6V6ZM10 6V8H13V6ZM5 10V13H11V10Z',
 creeper:'M0 0H16V16H0ZM2 3V7H6V3ZM10 3V7H14V3ZM6 7V9H4V14H6V12H10V14H12V9H10V7Z',
 guster:'M0 8Q6 -2 14 3L16 7 11 5 7 6 5 8 9 10 13 7 16 10 12 15 5 14Z',
 mojang:'M1 15L1 8 6 2 13 1 16 5 14 7 11 5 7 6 6 10 9 11 14 9 15 14Z'
}
const aliases={
 warning_fire:'fire',warning_cold:'ice',warning_electric:'lightning',warning_warden:'troll',
 feather_fall:'feather',knight_phantom:'skull',dread:'skull',alpha_yeti:'troll',bear:'troll',mermaid_tail:'mermaid',
 fire_head:'dragon',ice_head:'dragon',lightning_head:'dragon',hippogryph_head:'unicorn',hippocampus:'unicorn',
 minoshroom:'troll',ur_ghast:'squid',anima:'eye',snow_charge:'snowflake',naga:'sea_serpent',hippogryph:'bird',
 chimpanzee:'troll',snow_golem:'warning_cat',pumpkin:'warning_cat',lich:'skull',rose_flower:'flower',
 flow:'guster',mca_swirl:'guster',fae:'phantom',amphithere:'bird',gorgon:'sea_serpent',snow_queen:'ice'
}
function motif(k){
 if(aliases[k]){
  const extra=/^\w+_head|gorgon|naga|fae|lich|dread|queen|snow_golem|pumpkin|anima/.test(k)
  return motif(aliases[k])+(extra?at(8,1,rune(white,2)):'')
 }
 if(symbols[k])return '<g fill-rule="evenodd">'+mark(symbols[k])+'</g>'
 if(k==='screwdriver')return mark('M0 11L6 5 8 7 14 0 16 2 9 8 11 10 5 16Z')
 if(k==='wirecutter')return mark('M0 16L6 7 2 0 8 5 14 0 10 7 16 16 13 16 8 9 3 16Z')
 if(k==='circle')return mark('M8 0A8 8 0 1 0 8 16A8 8 0 0 0 8 0')
 if(k==='globe')return stroke('M8 0A8 8 0 1 0 8 16A8 8 0 0 0 8 0M8 0Q0 8 8 16Q16 8 8 0M0 8H16',white,1.3)
 if(k==='ice'||k==='snowflake')return radial(k==='ice'?4:6,mark('M7 0H9V4L12 2 9 6V8H7V6L4 2 7 4Z'))
 if(k==='flower'||k==='new_mexico')return radial(k==='flower'?6:4,mark('M8 0L10 4 8 8 6 4Z'))
 if(k==='honeycomb'||k==='squares')return radial(k==='squares'?4:6,mark('M6 1H10V5H6Z'))
 if(k==='hydra')return repeat(3,i=>at(i*5,2*Math.abs(i-1),scale(.37,.83,motif('dragon'))))
 if(k==='bricks')return repeat(5,j=>repeat(4,i=>rect(i*4+(j%2),j*3,3,2.3,white)))
 if(k==='curly_border')return radial(4,repeat(4,i=>at(i*4,0,mark('M0 0H4L2 3Z'))))
 if(k==='cross')return mark('M0 0H3L8 6 13 0H16V2L10 8 16 14V16H13L8 10 3 16H0V14L6 8 0 2Z')
 if(k.includes('cross'))return rect(k==='flagcross'?4:6,0,4,16,white)+rect(0,6,16,4,white)
 if(k==='diagonal_left'||k==='diagonal_right'||k.includes('diagonal_up')){
  const right=k.endsWith('right'),up=k.includes('up')
  return at(up?16:0,right?16:0,scale(up?-1:1,right?-1:1,mark('M0 0L16 16H0Z')))
 }
 if(k.startsWith('stripe_down'))return at(0,k.endsWith('left')?0:16,scale(1,k.endsWith('left')?1:-1,
  mark('M0 0H3L16 13V16H13L0 3Z')))
 if(k==='small_stripes')return repeat(4,i=>rect(0,i*4+.5,16,2,white))
 if(k.startsWith('triangle'))return at(k.endsWith('top')?0:16,0,scale(k.endsWith('top')?1:-1,1,
  k.startsWith('triangles')?repeat(4,i=>at(0,i*4,mark('M0 0L16 2 0 4Z'))):mark('M0 0L16 8 0 16Z')))
 if(k.includes('gradient'))return repeat(16,i=>fade((k.endsWith('up')?i+1:16-i)/16,rect(i,0,1,16,white)))
 if(/^(base|square_|half_|stripe_)/.test(k))return rect(0,0,16,16,white)
 throw Error('Missing heraldry '+k)
}
module.exports=(key,[x,y,right,bottom])=>{
 const symbol=motif(key.split('/').pop())
 const paired=key.startsWith('entity/banner/')&&!key.includes('/flags/')&&right>22
 const w=paired?21-x:right-x,h=bottom-y
 const front=at(x,y,scale(w/16,h/16,symbol))
 return front+(paired?at(right,y,scale(-w/16,h/16,symbol)):'')
}

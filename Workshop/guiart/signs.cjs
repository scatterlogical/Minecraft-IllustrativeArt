const {ink,glyph,signs}=require('../interface.cjs')
const {on,rot,scale,fill,trace,path,box,dot,palette,shine,dim,repeat}=require('./enamel.cjs')
const strokes={
  upLeft:'M20 20L4 4M4 15V4H15',
  upRight:'M4 20L20 4M9 4H20V15',
  ...require('./panel_symbols.cjs').strokes,
  apple:'M12 7C-3 0 3 25 12 20C21 25 27 0 12 7ZM12 6L15 2M12 6L7 3',
  arrows:'M3 6H21M3 18H21M12 2V8M12 16V22',axes:'M3 8L8 3M3 8V3H8M21 8L16 3M21 3V8H16M6 20V12M3 16L6 12L9 16'+
    'M18 12V20M15 16L18 20L21 16',
  bent:'M3 5H16V19M10 13L16 19L22 13',bentBack:'M21 19H8V5M2 11L8 5L14 11',
  bird:'M5 7L2 4L9 4L12 2L16 5L19 5L18 8L22 12L18 14V20H6L3 13L6 10ZM13 10h.1',
  brain:'M12 20Q6 23 5 18Q0 15 4 11Q2 7 7 6Q8 2 12 4Q17 1 18 7Q23 9 20 13Q23 18 16 18Q15 22 12 20V5M7 11L9 13',
  bubbles:'M3 7A4 4 0 1 0 11 7A4 4 0 0 0 3 7ZM13 16A4 4 0 0 0 21 16A4 4 0 1 0 13 16ZM6 19h.1M17 5h.1',
  carrot:'M3 21L9 6L18 14ZM12 7L12 3M16 9L20 4M17 12H22M8 12L11 14',
  cloud:'M6 18Q0 16 4 10L7 9Q9 1 15 7L17 10Q26 11 19 18Z',
  crosshair:'M12 2V9M12 15V22M2 12H9M15 12H22',curve:'M3 4C17 3 8 20 21 20M3 2V6M21 18V22',
  cut:'M8 9A3 3 0 1 0 4 4A3 3 0 1 0 8 9L21 20M8 15A3 3 0 1 0 4 20A3 3 0 1 0 8 15L21 4',
  dart:'M3 21L18 6M13 5L21 3L18 11M3 16V21H8',east:'M19 4H6V20H19M6 12H15',
  equal:'M4 9H20M4 15H20',f1:'M3 20V4H12M3 11H9M14 7L18 4V20M15 20H21',
  feather:'M3 21L17 7M6 17L7 10L15 3L21 3L20 10L16 14H12L13 16L7 18Z',
  frown:'M4 5L8 9M20 5L16 9M4 9L8 5M16 5L20 9M5 19Q12 12 19 19',
  gem:'M3 9L8 3H16L21 9L12 21ZM3 9H21M9 9L12 21L15 9L12 3Z',
  gold:'M2 16L8 7L17 5L22 14L16 19ZM2 16L16 14L22 10M16 14V19',
  grass:'M4 20L2 9L9 15L12 4L15 14L22 7L19 20Z',
  hammer:'M3 21L12 12M7 7L12 2L21 11L16 16Z',hook:'M6 17Q6 23 12 20Q18 17 12 9V6M6 17L4 13L9 15M10 4H14',
  keyboard:'M2 8H22V18H2ZM5 11H6M10 11H11M15 11H16M8 15H16',legacy:'M6 3V20H19',
  letters:'M2 19L7 5L12 19M4 14H10M15 9Q22 6 21 13V19M21 13H16V19H21',
  lever:'M4 20H20M11 19L17 7M15 5A3 3 0 1 0 21 5A3 3 0 0 0 15 5',
  magnet:'M4 4H9V15H15V4H20V15Q12 26 4 15ZM4 9H9M15 9H20',
  mirror:'M12 3V21M3 6L8 12L3 18ZM21 6L16 12L21 18Z',
  motes:'M3 7h.1M11 5h.1M17 12h.1M7 15h.1M14 20h.1',
  north:'M5 20V4L19 20V4',pause:'M7 4V20M17 4V20',
  pick:'M4 20L15 9M6 4Q19 3 21 17L14 10Z',pig:'M4 9L3 3H9L11 6H15L18 3H21V20H4ZM8 11h.1M17 11h.1M8 15H16V18H8Z',
  play:'M5 3L21 12L5 21Z',plug:'M4 4L9 9M10 2L14 6M5 12L16 3L19 10L13 17ZM15 15L21 21',
  pointer:'M4 3L20 13L14 14L18 20L15 22L11 16L6 20Z',
  quake:'M3 18H10L7 14L14 12L10 8L20 5M4 6L6 9M20 15L17 18',
  quote:'M4 15V10L9 5M4 13H9V18H4ZM14 15V10L19 5M14 13H19V18H14Z',
  quiver:'M4 18L13 8L18 13L8 22ZM13 9L18 3L20 6L22 7L17 13',reverse:'M21 12H3L10 5M3 12L10 19',
  robe:'M9 3H15L21 11L18 16L16 12L18 21H6L8 12L6 16L3 11ZM9 4L12 8L15 4',
  search:'M5 4A4 4 0 1 0 5 12A4 4 0 0 0 5 4M8 11L12 15M15 11H22',
  skull:'M7 17Q1 14 4 7Q12-1 20 7Q23 14 17 17V21H7ZM8 10V12M16 10V12M12 18V20',
  south:'M5 4H12Q24 12 12 20H5Z',southward:'M19 5H5V12H19V20H5',
  spray:'M15 7H21V21H14ZM17 7V3H8L5 6M4 10h.1M8 11h.1M3 15h.1',
  stack:'M3 6Q12 1 21 6V18Q12 23 3 18ZM3 6Q12 12 21 6M3 12Q12 18 21 12',
  stop:'M4 4H20V20H4Z',target:'M20 12A8 8 0 1 0 4 12A8 8 0 1 0 20 12M12 2V7M12 17V22M2 12H7M17 12H22M12 12h.2',
  torch:'M9 4H15V10H9ZM12 10V21M5 3L3 6M19 3L21 6',train:'M5 6Q12 1 19 6V17H5ZM5 12H19M9 17L6 21M15 17L18 21',
  tree:'M12 3L5 10H8L3 16H10V21H14V16H21L16 10H19Z',
  trophy:'M6 3H18V11L12 15L6 11ZM12 15V20M7 21H17M6 6H2L4 11H6M18 6H22L20 11H18',
  upward:'M5 4V17L8 20H16L19 17V4',west:'M3 4L6 20L12 11L18 20L21 4',
  wings:'M12 7L3 3L6 18L10 20L12 11L14 20L18 18L21 3Z',
}
const aliases={sun:'gear',bee:'ingredient',speech:'frame',orb:'disc',
  mesh:'grid',slant:'slash',dial:'clock',spark:'charm'}
function icon(name,c){
  if(name==='rainbow')return repeat(5,i=>{
    const r=10-1.85*i
    return path('M'+(12-r)+' 17A'+r+' '+r+' 0 0 1 '+(12+r)+' 17',palette(['red','gold','green','blue','pink'][i]),2)
  })
  name=aliases[name]||name
  if(signs[name])return glyph(name,c)
  const d=strokes[name]
  if(!d)throw Error('No glyph for '+name)
  return on(0,.6,trace(d,ink,3.7))+trace(d,ink,3.55)+trace(d,c,2.1)+on(0,-.45,trace(d,shine(c),.65))
}
function button(symbol,state){
  const [a,b]=symbol.split('+')
  const color={cross:'red',plus:'green',check:'green',heart:'red',alert:'orange',info:'teal',fire:'orange',fluid:'blue'}
  const c=palette(state||color[a]||'gold')
  let art=icon(a,shine(c,state==='off'?.07:.34))
  if(state==='left'||state==='right'||state==='middle'){
    art+=dot(state==='left'?8:state==='right'?16:12,8,2.1,'#f14e4a')
  }
  if(b)art=scale(.79,.79,art)+on(11,11,scale(.54,.54,icon(b,shine(palette(color[b]||'teal'),.34))))
  return art
}
module.exports={button,icon}

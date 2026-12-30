// Faceted enamel controls. Glyphs use a 24-unit drawing grid.
const ink='#221d32'
const trace=(d,c,w,fill='none')=>'<path stroke-linejoin="round" stroke-linecap="round" d="'+d+
  '" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const group=(t,b)=>'<g transform="'+t+'">'+b+'</g>'
const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const signs={
 horizontal:'M3 6H21V18H3ZM12 6V18',vertical:'M6 3H18V21H6ZM6 12H18',
 unlock:'M4 10H20V21H4ZM7 10V7Q8 1 14 4M12 14V17',
 pin:'M12 22Q-5 3 12 3Q29 3 12 22ZM12 10v.3',pulse:'M2 16H7V6H15V16H22',
 one:'M8 8L13 4V20M8 20H18',two:'M5 6Q15 0 18 8L5 20H19',five:'M19 4H6V11H18V20H5',
 ten:'M3 7L6 4V20M12 4H21V20H12Z',auto:'M4 20L12 3 20 20M8 14H16',
 thirds:'M3 8H21M3 16H21M8 3V21M16 3V21',printer:'M7 9V3H17V9M6 17H3V9H21V17H18M7 14H17V21H7Z',
 team:'M11 8A4 4 0 1 1 3 8A4 4 0 1 1 11 8M2 20Q6 9 13 20ZM15 5Q23 8 15 12M16 14L21 20H17',
 house:'M3 11L12 3 21 11H19V21H5V11ZM10 21V14H14V21',infinity:'M12 12C0-6 0 30 12 12C24-6 24 30 12 12Z',
 explosion:'M3 3L10 7 14 2 15 9 22 7 18 13 22 19 14 17 9 22 8 16 2 16 6 11Z',
 sword:'M3 21L9 15M4 12L12 20M7 13L16 4 21 3 20 8 11 17Z',bucket:'M3 6H21L18 20H6ZM5 8Q12 20 19 8',
 energy:'M14 2L4 14H11L9 22 20 9H13Z',filter:'M3 4H21L14 12V19L10 21V12Z',dust:'M3 20L9 10 15 12 21 20ZM14 4h.1M5 7h.1',
 move:'M3 12H21M12 3V21M6 9L3 12 6 15M18 9L21 12 18 15M9 6L12 3 15 6M9 18L12 21 15 18',
 gear:'M12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M19 5L17 7M5 19L7 17'+
   'M19 12A7 7 0 1 1 5 12A7 7 0 1 1 19 12M12 12h.3',
 world:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12ZM3 12H21M12 3Q5 12 12 21Q19 12 12 3Z',
 theme:'M12 3A9 9 0 1 0 21 12Q11 14 12 3Z',id:'M3 5H21V19H3ZM8 10v.1M6 15H10M14 10H18M14 14H17',
 camera:'M3 7H8L10 4H15L17 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13',
 tilde:'M3 15Q5 7 12 12Q19 17 21 9',music:'M9 18V6L20 3V16M9 18Q2 15 3 20Q6 23 9 18M20 16Q14 13 14 18Q18 20 20 16',
 fluid:'M12 2Q-3 20 12 21Q27 20 12 2ZM9 14L11 17',painting:'M3 4H21V20H3ZM4 17L9 11 13 15 16 13 20 17M15 8h.1',
 flag:'M5 21V3L21 5 15 10 21 15 5 13Z',
 eye:'M2 12Q12-3 22 12Q12 27 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
 mic:'M8 6A4 4 0 0 1 16 6V10A4 4 0 0 1 8 10ZM4 10A8 8 0 0 0 20 10M12 18V22M8 22H16',
 headset:'M3 15V11A9 9 0 0 1 21 11V15M3 12H7V20H3ZM17 12H21V20H17Z',
 disc:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 12v.1',
 radio:'M4 8H20V20H4ZM5 8L18 3M8 12H16M8 16H11',priority:'M12 4V14M12 20v.2',
 broadcast:'M6 5Q0 12 6 19M18 5Q24 12 18 19M9 9Q6 12 9 15M15 9Q18 12 15 15M12 12h.1',
 key:'M10 13A5.5 5.5 0 1 1 13 10L21 18V21H17V18H14Z',
 shield:'M3 6L12 3 21 6 19 16 12 21 5 16Z',slash:'M4 4L20 20',
 ring:'M20 14A8 8 0 1 1 4 14A8 8 0 1 1 20 14M8 4L12 2 16 4 12 9Z',
 arm:'M5 19L9 5 15 3 20 8 13 21ZM7 14L15 17',chest:'M3 6L8 3 12 7 16 3 21 6 18 13 17 21H7L6 13Z',
 feet:'M4 5H13V13L21 16V21H3ZM4 10H13',head:'M3 6L12 3 21 6V19L16 21V13H8V21L3 19Z',
 leg:'M4 3H20V21H14L12 11 10 21H4ZM5 8H19',anklet:'M8 3V14H17L21 19H4V3M3 10H14M12 12V14',
 back:'M4 8H20V21H4ZM8 8V4H16V8M8 20V13H16V20',belt:'M3 8H21V16H3ZM9 6H15V18H9Z',
 cape:'M7 4L17 4 21 21 15 18 11 21 3 19Z',charm:'M12 2L15 9 22 10 16 15 18 22 12 18 6 22 8 15 2 10 9 9Z',
 cosmetic:'M4 20L17 7 20 10 7 22ZM5 4V10M2 7H8M14 2V4M20 17V19',
 face:'M3 7H21V14L16 17 12 13 8 17 3 14ZM7 10H9M15 10H17',
 hand:'M8 19L3 12 5 10 8 12V5H11V10 3H14V10 5H17V12 8H20V16L17 21H9Z',
 hat:'M3 17H21M6 16L10 5H15L18 16M8 12H16',necklace:'M3 4L7 11 12 15 17 11 21 4M12 15L16 18 12 22 8 18Z',
 socks:'M10 4H19V15L11 21H5L4 17 10 12ZM10 8H19',wrist:'M9 3H16L19 20H5ZM7 9H17M7 16H17',
 bookmark:'M5 3H19V21L12 16 5 21Z',calendar:'M3 6H21V21H3ZM8 3V8M16 3V8M3 11H21M8 16H12',
 controller:'M2 18L5 6H19L22 18L19 20L15 15H9L5 20ZM6 11H10M8 9V13M15 11h.1M18 9h.1',
 crop:'M2 6H18V22M6 2V18H22',external_link:'M10 5H4V20H19V15M13 3H21V11M21 3L11 13',
 grid:'M3 3H21V21H3ZM3 12H21M12 3V21',heart:'M12 21C-9 7 8-1 12 8C17-1 32 7 12 21Z',
 layout:'M3 3H21V21H3ZM3 9H21M10 9V21',logout:'M10 4H3V20H10M9 12H21M16 7L21 12 16 17',
 maximize:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',minimize:'M3 9H9V3M15 3V9H21M21 15H15V21M9 21V15H3',
 newspaper:'M3 4H18V19H3ZM18 9H22V18L18 19M7 8H13V11H7ZM7 15H13',
 person:'M17 8A5 5 0 1 1 7 8A5 5 0 1 1 17 8M3 21Q4 14 12 14Q20 14 21 21Z',
 speaker:'M3 9H8L14 4V20L8 15H3ZM18 8Q22 12 18 16',test_tube:'M11 3H21M13 4V10L5 18Q3 22 10 21L19 12V4M9 15H15',
 thumbs_up:'M4 10H8L13 3Q17 2 15 10H21L19 20H4ZM8 10V20',tv:'M3 7H21V20H3ZM7 3L12 7 17 3M17 8V19',
 fire:'M12 2Q20 9 15 13L20 9Q24 21 12 21Q2 21 4 10L8 13Z',
 clock:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 6V12L16 15',
 shuffle:'M3 6H7L17 18H21L18 21M3 18H7L17 6H21L18 3',
 arrow:'M3 12H20M13 5L20 12 13 19',battery:'M3 6H19V18H3ZM21 10V14',
 silent:'M3 9H8L14 4V20L8 15H3Z',low:'M3 9H8L12 4V20L8 15H3ZM16 10Q18 12 16 14',
 loud:'M2 9H6L10 5V19L6 15H2ZM14 9Q17 12 14 15M18 5Q24 12 18 19',
 check:'M4 12L10 18 20 5',plus:'M4 12H20M12 4V20',minus:'M4 12H20',cross:'M5 5L19 19M5 19L19 5',
 alert:'M12 3L22 20H2ZM12 10V13M12 17v.1',info:'M12 5v.2M9 10h3v9M9 19h6',
 config:'M3 6H8M13 6H21M3 17H12M17 17H21M8 3v6h5V3ZM12 14v6h5v-6Z',
 delete:'M4 6H20M9 3H15M6 7L7 21H17L18 7M10 10V17M14 10V17',
 right:'M8 4L16 12 8 20',left:'M16 4L8 12 16 20',up:'M4 16L12 8 20 16',down:'M4 8L12 16 20 8',
 reset:'M4 4V10H10M4 10A8 8 0 1 1 5 17',revert:'M9 4L3 10 9 16M4 10H14Q21 10 21 20Q18 15 12 15',
 copy:'M4 15V3H15V6M9 8H20V21H9Z',find:'M16 10A6.5 6.5 0 1 1 3 10A6.5 6.5 0 1 1 16 10L15 15 21 21',
 clipboard:'M8 5H5V21H19V5H16M9 3H15V7H9Z',save:'M4 3H16L21 8V21H4ZM8 3V9H15V4M8 21V14H17V21',
 book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
 list:'M4 5h.2M9 5H20M4 12h.2M9 12H20M4 19h.2M9 19H20',
 choice_list:'M3 6l2 2 4-5M12 6H21M3 15l2 2 4-5M12 15H21',
 command:'M4 5L11 12 4 19M13 19H21',folder:'M3 19V4H10L13 7H21V19ZM4 12H20',
 frame:'M4 4H20V20H4Z',box:'M3 7L12 3 21 7V17L12 21 3 17ZM3 7L12 11 21 7M12 11V21',
 link:'M8 10L5 13Q0 20 8 21L14 16M10 8L16 3Q24 4 19 11L16 14M9 15L15 9',
 locked:'M4 10H20V21H4ZM7 10V7A5 5 0 0 1 17 7V10M12 14V17',
 map:'M3 6L9 3 15 6 21 3V18L15 21 9 18 3 21ZM9 4V18M15 6V20',
 mouse:'M5 10A7 7 0 0 1 19 10V14A7 7 0 0 1 5 14ZM5 11H19M12 3V10',
 monitor:'M3 4H21V17H3ZM12 17V21M8 21H16',question:'M6 8Q7 2 14 4Q22 7 12 13V15M12 20v.1',
 tag:'M3 4H12L21 13 13 21 3 11ZM8 8h.2',dots:'M5 12h.2M12 12h.2M19 12h.2',
 changes:'M5 3H17V9M5 3V20H11M9 8H13M9 12H11M13 20l1-4 6-6 2 2-6 7Z',
 power:'M12 3V12M6 6A9 9 0 1 0 18 6',login:'M14 4H21V20H14M3 12H15M10 7L15 12 10 17',
 edit:'M3 21L5 14 16 3 21 8 10 19ZM13 6L18 11',eye_dropper:'M4 20L5 14 14 5 19 10 10 19ZM11 5L19 13M17 6L20 3',
 code:'M8 6L2 12 8 18M16 6L22 12 16 18',download:'M12 3V15M6 9L12 15 18 9M3 17V21H21V17',
 draggable:'M8 5v.2M16 5v.2M8 12v.2M16 12v.2M8 19v.2M16 19v.2',
 ingredient:'M4 18Q2 4 20 4Q20 21 4 18L14 10',file:'M5 3H14L19 8V21H5ZM14 3V9H19',
}
function glyph(name,color='#fff2b0'){
 const d=signs[name]
 if(!d)throw Error('Unknown glyph '+name)
 const art=group('translate(0 .65)',trace(d,ink,4.2))+trace(d,ink,3.7)+trace(d,color,2.2)+
   group('translate(0 -.52)',trace(d,'#ffffff66',.65))
 const tall=['crop','charm','mic','gear','pin','power','explosion'].includes(name)
 return tall?group('translate(.72 .72) scale(.94)',art):art
}
function plate(state,style){
 const [rim,face,shade]=({
  paper:['#fff6ca','#cabca1','#8d7763'],note:['#b3c9ff','#495687','#34294b'],
  dark:['#777197','#38334f','#211f33'],danger:['#ffac75','#b13c4a','#74233d'],
  primary:['#94ffe4','#217985','#204158'],off:['#827d89','#575563','#403d4a'],
  hot:['#fff8a1','#cf8236','#884042'],pressed:['#966842','#664043','#40283b'],
  normal:['#f0c581','#80573f','#4e3240']
 })[state]||['#f0c581','#80573f','#4e3240']
 const inset=style==='inset'
 return box(0,0,128,128,ink,13)+box(5,5,118,118,inset?shade:rim,10)+box(6,11,116,112,inset?rim:shade,9)+
  box(10,11,108,105,face,7)+box(16,14,96,3,'#ffffff26')+box(16,111,96,3,'#190e302e')
}
function tile(body){
 return {body,mcmeta:{gui:{scaling:{type:'nine_slice',width:16,height:16,border:3}}}}
}
function control(name,state='normal',button=false,badge){
 const color=({off:'#aba8b7',hot:button?'#fffac0':'#4af7ff'})[state]||
   ({check:'#6bffd2',cross:'#ff7866',alert:'#ffb346',delete:'#ff9880',info:'#81f4ff'})[name]||'#ffe6a5'
 const symbol=state==='hot'&&!button?trace(signs[name],'#007c97',4.6)+glyph(name,color):glyph(name,color)
 const art=badge?group('translate(1 1) scale(.77)',symbol)+
   group('translate(12 12) scale(.49)',glyph(badge,badge==='cross'?'#ff7866':'#7fffe9')):symbol
 return (button?plate(state):'')+group(button?'translate(17 16) scale(3.92)':'translate(4 4) scale(5)',art)
}
function toggle(on,state){
 const x=on?79:5
 return {w:128,h:56,body:box(0,0,128,56,ink,26)+box(5,6,118,44,state==='off'?'#656370':on?'#168977':'#9e4550',22)+
  box(x,5,44,46,ink,22)+box(x+3,7,38,38,state==='hot'?'#ffdd65':'#f6ead0',19)+box(x+10,12,21,7,'white',4)+
  group('translate('+(on?18:68)+' 8) scale(1.65)',glyph(on?'check':'cross'))}
}
module.exports={signs,group,trace,box,ink,plate,tile,glyph,control,toggle}

// Faceted enamel controls. Glyphs use a 24-unit drawing grid.
const ink='#221d32'
const trace=(d,c,w,fill='none')=>'<path stroke-linejoin="round" stroke-linecap="round" d="'+d+
  '" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const group=(t,b)=>'<g transform="'+t+'">'+b+'</g>'
const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const signs={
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
 return group('translate(0 .65)',trace(d,ink,4.2))+trace(d,ink,3.7)+trace(d,color,2.2)+
   group('translate(0 -.52)',trace(d,'#ffffff66',.65))
}
function plate(state,style){
 const [rim,face,shade]=({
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
 const color=({off:'#aba8b7',hot:'#fffac0'})[state]||
   ({check:'#6bffd2',cross:'#ff7866',alert:'#ffb346',delete:'#ff9880',info:'#81f4ff'})[name]||'#ffe6a5'
 const symbol=glyph(name,color)
 const art=badge?group('translate(1 1) scale(.77)',symbol)+
   group('translate(12 12) scale(.49)',glyph(badge,'#7fffe9')):symbol
 return (button?plate(state):'')+group(button?'translate(17 16) scale(3.92)':'translate(4 4) scale(5)',art)
}
function toggle(on,state){
 const x=on?79:5
 return {w:128,h:56,body:box(0,0,128,56,ink,26)+box(5,6,118,44,state==='off'?'#656370':on?'#168977':'#9e4550',22)+
  box(x,5,44,46,ink,22)+box(x+3,7,38,38,state==='hot'?'#ffdd65':'#f6ead0',19)+box(x+10,12,21,7,'white',4)+
  group('translate('+(on?18:68)+' 8) scale(1.65)',glyph(on?'check':'cross'))}
}
module.exports={signs,group,trace,box,ink,plate,tile,glyph,control,toggle}

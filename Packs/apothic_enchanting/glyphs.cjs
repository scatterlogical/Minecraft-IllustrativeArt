// Chiselled strokes on the enchantment particles. Keep the centre bright enough for a small quad.
const {path,at,ramp}=require('../../Workshop/surface.cjs')
const strokes={
 a:'M88 28H51L33 62 70 52 84 95H45',b:'M37 31H83V57L45 77 59 99 94 85',
 c:'M87 31V55H45L32 80 53 98H88',d:'M33 30L82 76M89 34L34 96',e:'M80 26H42V64H78V49M42 64L66 98 89 81',
 f:'M33 45H95M33 80H57L78 60',g:'M81 26V103M37 66H81',h:'M32 32V80M33 57H91V97M63 32V58',
 i:'M64 29V61M64 87V94',j:'M64 25V30M64 60V65M64 92V97',k:'M32 28V99M92 30L48 63 93 97M84 65H96',
 l:'M40 27V99H90M63 61H85',m:'M28 96V34L63 70 98 34V96',n:'M36 95V32L79 74V31M94 76L79 98',
 o:'M59 29L91 41 96 77 70 100 37 88 30 50Z',p:'M45 28V62M45 86V94M85 65V100M85 32V38',
 q:'M33 30H89V87H33ZM68 73L99 104',r:'M39 44V49M89 44V49M39 82V87M89 82V87',
 s:'M87 36L44 31 33 58 86 72 75 99 37 90',t:'M30 33H97M63 33V96M87 94V97',
 u:'M32 30V90L63 101 95 90V30',v:'M32 31L62 94 95 31M63 32V57',
 w:'M32 39V44M96 39V44M64 83V88',x:'M35 30V35M91 27L37 101',y:'M42 29V98M86 29V98',
 z:'M29 29H84V52L42 77V99H95M34 53H50'
}
const inks={fire:'ff7632',water:'4ccafe',end:'da8dff',sculk:'24dbbc'}
module.exports=key=>{
 const [,letter,realm]=key.split('_'),m=ramp('#'+inks[realm])
 const line=(width,ink)=>'<path fill="none" stroke="'+ink+'" stroke-width="'+width+
  '" stroke-linecap="square" stroke-linejoin="bevel" d="'+strokes[letter]+'"/>'
 return at(0,3,line(22,m[1]))+line(15,m[3])+at(-1,-2,line(6,m[5]))+
  path(m[4],'M99 14L103 22 111 25 103 29 99 37 96 29 87 25 96 21Z')
}

const steel = '252433 46505e 71818c a9b8bd d3ded9 fffdf1'.split(' ')
const wood = '391e27 602632 963a2e bb5330 eb8c43 ffd58b'.split(' ')
const brass = '49242a 874329 b76130 df923c ffd56b fff3bd'.split(' ')
const blue = [40,82,131,188,227,255].map(value => [87,233,231].map(channel =>
  Math.round(value*channel/255).toString(16).padStart(2,"0")).join(""))
const grey = '282828 525252 838383 bcbcbc e3e3e3 ffffff'.split(' ')
const cavity = '381d24 592832 693033 79382a 8a4731 9a5435'.split(' ')
const group = (transform, content) => '<g transform="'+transform+'">\n'+content+'</g>\n'
function paint(palette, list) {
  return list.map(([shade, shape, width]) => {
    const ink = width ? ' stroke="#'+palette[0]+'" stroke-width="'+width+'" stroke-linejoin="round"' : ''
    return '<path fill="#'+palette[shade]+'" fill-rule="evenodd"'+ink+' d="'+shape+'"/>\n'
  }).join('')
}
const pin = (x,y,size) => group('translate('+x+' '+y+') scale('+size+')',paint(brass,[
  [3,'M-6 -2 L-2 -6 3 -5 6 -1 5 3 1 6 -4 5 -6 2Z',1.8],
  [1,'M-5 2 L0 3 4 1 5 -1 4 3 1 5 -3 4Z'],[4,'M-5 -2 L-2 -5 2 -4 4 -1 1 2 -4 1Z'],
  [5,'M-5 -2 L-2 -5 2 -4 -1 -3 -4 0Z']
]))
function sawBlade(m) {
  return paint(m,[
    [3,'M24 64 L67 32 71 33 70 30 105 5 116 6 123 14 119 32 112 29 110 46 101 41 99 58 90 53 '+
       '88 70 79 65 77 82 68 77 65 94 56 89 53 104Z M107 16 L110 13 114 14 115 18 112 21 108 20Z',3.1],
    [4,'M28 64 L67 34 74 36 72 30 106 7 114 8 98 13 43 64 51 51Z'],
    [5,'M31 62 L67 34 74 36 65 37 40 60Z M72 30 L106 7 115 8 106 10 76 32Z'],
    [2,'M39 67 L57 61 63 54 62 59 101 28 116 23 119 17 118 30 111 27 109 43 100 39 98 55 '+
       '89 51 87 67 78 63 76 79 67 75 64 91 55 87 53 100Z'],
    [1,'M34 64 L45 60 56 83 53 99Z M101 29 L117 22 118 30 111 27Z'],
    [4,'M57 78 L65 84 64 91Z M68 67 L77 71 76 79Z M79 55 L88 59 87 67Z '+
       'M90 43 L99 47 98 55Z M101 31 L110 35 109 43Z M114 23 L120 18 118 30Z'],
    [5,'M83 34 L99 19 94 25Z M113 23 L117 18 117 22Z'],
    [2,'M75 47 L89 32 84 40Z M81 45 L87 40 83 44Z']
  ])
}
function sawGrip(m) {
  return paint(m,[
    [3,'M5 87 L13 70 26 65 39 56 51 63 61 98 50 109 45 118 23 124 10 117 8 106 12 101 7 102Z '+
       'M20 88 L25 80 33 79 40 97 38 104 28 109Z',3.6],
    [1,'M12 115 L24 117 42 109 44 112 45 106 58 93 59 98 48 108 44 116 23 122Z'],
    [2,'M14 88 L23 76 35 74 42 97 34 77 24 78 18 88 26 109 22 106Z'],
    [4,'M7 87 L14 72 27 66 39 58 49 64 40 62 29 71 17 76 11 90Z M29 111 L40 105 43 96 43 107Z'],
    [5,'M7 87 L14 72 26 67 39 58 40 62 26 69 16 74 10 87Z M30 111 L40 105 41 108Z'],
    [2,'M8 92 L14 99 10 98Z M17 113 L13 103 21 115Z M47 81 L53 86 48 85Z']
  ])+pin(41,73,.91)+pin(48,91,.84)
}
function shearBlade(m) {
  return paint(m,[
    [3,'M45 55 L55 50 61 31 78 15 110 4 92 33 72 64 55 72Z',3.5],
    [4,'M57 51 L63 32 79 17 106 7 81 23Z'],
    [5,'M61 39 L63 32 79 17 105 8 82 21Z'],
    [2,'M55 54 L72 32 71 47 87 32 98 20 73 59Z'],
    [1,'M46 56 L60 49 74 56 68 64 55 70Z'],
    [3,'M55 81 L61 59 84 43 124 28 111 57 86 70 74 70 69 84Z',3.5],
    [2,'M65 63 L84 61 103 49 99 56 111 51 121 34 110 56 86 68 73 68 68 81 57 79Z'],
    [5,'M73 53 L85 44 120 31 94 47Z'],
    [4,'M87 60 L106 45 100 52Z'],
    [1,'M58 78 L63 58 75 54 78 67 70 72 68 81Z'],
    [3,'M50 68 L52 54 61 47 73 50 78 63 70 73 57 75Z',2.7],
    [2,'M52 66 L62 68 72 63 74 56 76 63 69 72 58 73Z'],
    [5,'M53 61 L54 54 61 49 71 51 61 52Z']
  ])
}
function loop(m) {
  return paint(m,[
    [3,'M-59 -1 L-52 -14 -39 -18 -10 -13 -4 -6 -7 10 -32 17 -49 15 -58 8Z '+
       'M-45 0 L-40 -6 -19 -4 -20 3 -38 7Z',3.5],
    [1,'M-57 1 L-47 9 -34 12 -11 6 -6 0 -8 9 -32 15 -48 13 -56 7Z'],
    [4,'M-57 -1 L-51 -13 -39 -16 -11 -12 -20 -9 -37 -12 -48 -9 -54 1Z'],
    [5,'M-56 -3 L-51 -13 -40 -16 -23 -13 -40 -14 -49 -10Z'],
    [2,'M-50 1 L-42 -10 -16 -6 -41 -7 -47 1Z'],
    [4,'M-38 9 L-18 4 -17 0 -16 6Z']
  ])
}
const shearGrip=m=>group('translate(62 60) rotate(-16)',loop(m))+group('translate(65 65) rotate(-67)',loop(m))
const mould=paint(brass,[
  [2,'M6 25 L19 10 105 7 121 20 123 101 110 118 21 121 6 108Z',4],
  [3,'M8 25 L20 12 104 9 118 21 117 95 104 108 21 111 8 100Z'],
  [4,'M8 25 L20 12 104 9 116 20 100 16 24 20 13 31 8 98Z'],
  [5,'M9 26 L21 13 88 11 27 16 14 27 10 58Z'],
  [1,'M8 101 L22 112 104 109 118 95 119 22 121 101 109 116 22 119 8 107Z'],
  [4,'M21 110 L103 105 116 93 104 109Z M105 111 L109 115 120 100 118 94Z'],
  [2,'M17 36 L24 24 71 20 27 27Z M88 100 L108 81 106 94Z M22 92 L28 98 21 96Z']
])
const svg=(body,w=128,h=w)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+
  '" viewBox="0 0 '+w+' '+h+'">\n'+body+'</svg>'
const place=(x,y,size,art)=>group('translate('+x+' '+y+') scale('+size/128+')',art)
const inked=(art,palette)=>art.replace(/#([0-9a-f]{6})\b/gi,(_,hex)=>{
  const [r,g,b]=hex.match(/../g).map(n=>parseInt(n,16))
  const value=Math.round(r*.26+g*.63+b*.11)
  const level=[62,100,148,192,230].filter(c=>value>c).length
  return '#'+palette[level]
})
const neutral=art=>art.replace(/#([0-9a-f]{6})\b/gi,(_,hex)=>{
  const [r,g,b]=hex.match(/../g).map(n=>parseInt(n,16))
  return '#'+Math.round(r*.26+g*.63+b*.11).toString(16).padStart(2,'0').repeat(3)
})
const leather='361d25 612632 843334 b84b36 e27b49 ffb77b'.split(' ')
const teal='142332 193e4c 146368 168887 57cabc c1fff0'.split(' ')
const linen='362532 775047 997259 c19969 f1d59d fff8df'.split(' ')
const violet='271930 412948 725781 9c7bbb d5a8de fff0ec'.split(' ')
const amber='421c24 813323 b85922 e88b1e ffc043 fffbc3'.split(' ')
const leaf='222434 354138 4b6b39 8a9e4c c2cb67 f1f5ae'.split(' ')
const cloth='282239 454062 6d6784 9a98af e0dae8 fffbf3'.split(' ')
const metalLow='36363b 626267 90969a b5bec2 cdd9e0 e4efef'.split(' ')
const stroke=(shape,colour,width)=>'<path fill="none" stroke="#'+colour+'" stroke-width="'+width+
  '" stroke-linejoin="round" stroke-linecap="round" d="'+shape+'"/>\n'
const clip=(id,path,body)=>'<defs><clipPath id="'+id+'"><path d="'+path+'"/></clipPath></defs>\n'+
  '<g clip-path="url(#'+id+')">'+body+'</g>\n'
const alpha=(v,body)=>'<g opacity="'+v+'">'+body+'</g>'
module.exports={steel,wood,brass,grey,blue,cavity,group,paint,pin,place,sawBlade,sawGrip,shearBlade,shearGrip,
  mould,svg,neutral,inked,teal,leather,linen,violet,leaf,cloth,amber,metalLow,stroke,clip,alpha}

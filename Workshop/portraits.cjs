// Small interface portraits. Use the silhouette for species and the face markings for individual variants.
const {at,path,scale,rect,repeat,ramp}=require('./surface.cjs')
const ink='#251e33',ivory='#fff1cb'
const draw=(colour,d,w=4)=>'<path d="'+d+'" stroke="'+ink+'" stroke-width="'+w+
 '" stroke-linejoin="round" fill="'+colour+'"/>'
const pair=svg=>svg+at(128,0,scale(-1,1,svg))
const tuft={
 cat:'M21 60L16 10 54 36Z',dog:'M24 55L13 20 28 7 54 35Z',bear:'M24 62Q-5 30 23 18Q44 10 50 44Z',
 horn:'M44 47Q12 31 15 6Q39 29 51 22Z',deer:'M39 43L16 26 13 7 26 21 34 5 36 23 53 31Z',
 bat:'M30 72Q0 38 19 5Q54 12 53 54Z',long:'M28 54Q6 12 30 4Q48 -1 50 46Z',
 fin:'M30 57L3 38 12 78 28 86Z',frog:'M19 65Q1 13 34 17Q56 14 56 56Z',pig:'M31 64L4 34 39 29Z',
 dragon:'M42 57L9 20 27 26 24 3 57 32Z',gill:'M32 57L2 31 12 62 2 70 19 93 35 77Z',
 bot:'M13 54H35V83H13Z',bug:'M37 48L17 18 12 21 9 10 24 8 48 40Z',crab:'M30 79Q-4 71 6 34L17 52 22 29Q39 47 30 79Z',
 horse:'M26 48L26 9 44 17 49 47Z',owl:'M16 60L8 21 54 42Z',squid:'M22 86L16 122 33 117 42 88 50 122 61 91Z',
 ghost:'M28 69L9 23 38 39 30 9 55 38Z'
}
const head={
 bot:'M18 41L32 27H96L110 41V93L96 106H32L18 93Z',frog:'M14 50L40 33H88L114 50 121 93 98 109H30L7 93Z',
 fish:'M14 55L46 21H83L114 55 101 97 64 113 27 97Z',horse:'M27 41L44 28H84L101 41 91 108 70 119H54L37 108Z',
 ghost:'M18 55Q18 16 64 14Q111 16 111 55L115 115 88 103 64 119 36 104 14 115Z',
 squid:'M19 92L24 36 41 18H87L104 36 109 92Z',bird:'M19 66L29 35 52 16 89 26 111 63 97 95 64 112 31 95Z',
 stone:'M15 47L33 26 88 16 115 45 107 97 74 112 25 102Z',
 slime:'M12 42L24 23H104L116 42V100L102 114H26L12 100Z'
}
module.exports=(kind,colour,detail='',tone='ffbe4e')=>{
 const m=ramp('#'+colour),accent='#'+tone
 const shape=head[kind]||head[({duck:'bird',owl:'bird',fin:'fish',gill:'frog',long:'horse',crab:'frog'})[kind]]||
  'M18 52L40 29H88L110 52 115 88 87 110H41L13 88Z'
 const ears=tuft[kind]?pair(draw(m[3],tuft[kind])):''
 let mask=draw(m[2],shape,6)+at(8,4,scale(.875,.87,path(m[3],shape)))
 mask+=path(m[4],'M31 50L43 34 79 33 52 40Z')
 if(kind==='stone')mask+=path(m[1],'M22 52L50 47 76 26 63 48 104 60 54 55 36 80Z')
 if(kind==='bot')mask+=draw(ink,'M22 51H106V84H22Z')+rect(47,32,34,9,accent)
 if(kind==='bug')mask+=pair(path(ink,'M29 48L41 32H53L43 53Z'))
 if(detail==='mask'||kind==='owl')mask+=pair(path(m[1],'M19 48L64 62 48 86 23 79Z'))
 if(detail==='stripes')mask+=pair(path(m[1],'M26 45L53 55 45 40Z M21 84L42 89 30 95Z'))
 if(detail==='crest')mask+=draw(accent,'M45 36L43 19 55 23 66 8 73 20 88 18 81 37Z')
 if(detail==='crown')mask+=draw(accent,'M32 38L25 9 51 23 64 5 77 23 103 9 96 38Z')
 if(detail==='wrap')mask+=draw(ivory,'M20 39L95 30 108 45 17 57Z')+draw(ivory,'M15 81L108 89 90 105 27 95Z')
 if(detail==='sick')mask+=path('#a4db63','M23 50L39 34 68 31 54 45 50 39 39 53Z')
 if(detail==='spark')mask+=path(ivory,'M63 16L68 33 82 36 68 41 63 55 57 41 44 36 57 33Z')
 if(detail==='sleeping')mask+=pair(path(ink,'M25 62Q38 75 52 62Q40 85 25 62Z'))
 else{
  const eye=draw(kind==='bot'?accent:ink,'M28 60L37 54 48 60V74L37 78 28 73Z')+rect(32,58,7,8,ivory)
  mask+=detail==='cyclops'?at(7,-44,scale(1.5,1.6,eye)):pair(['horse','long'].includes(kind)?at(6,0,eye):eye)
 }
 if(detail==='hostile')mask+=pair(draw(accent,'M20 45L55 58 52 67 26 57Z'))
 if(['cat','bear','dog','long','bat','horse','deer'].includes(kind)){
  mask+=path(m[5],'M32 84L54 74 64 79 76 74 96 84 80 101H48Z')+path(ink,'M52 80H76L64 92Z')
  if(kind==='cat')mask+=pair(path(ink,'M6 79L40 83 8 85Z M11 97L41 88 15 100Z'))
 }else if(['bird','duck','owl'].includes(kind)){
  mask+=draw(accent,kind==='duck'?'M27 89L61 75 103 87 87 101H39Z':'M43 84L64 71 85 84 64 108Z')
 }else if(kind==='pig'||kind==='horn'||kind==='dragon'){
  mask+=draw(m[4],'M38 86L49 76H79L90 86V101H38Z')+pair(rect(49,84,8,10,ink))
 }else if(kind!=='bot')mask+=path(ink,'M44 86L64 90 84 86 75 95H53Z')
 if(detail==='fang')mask+=pair(path(ivory,'M36 86L51 89 43 108Z'))
 if(detail==='trunk')mask+=draw(m[4],'M50 84H73L75 108 91 102 90 117 63 121 51 113Z')
 return ears+mask
}

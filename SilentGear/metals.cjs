// The same foundry stamp is carried through each bar, nugget and refined dust.
module.exports = ({paint, grey, brass, steel, violet, group, place}) => {
  const result = {}
  const palette = text => text.split(' ')
  const turquoise = palette('142636 0e4655 18888d 39ccbe 90f4e0 e9ffff')
  const ore = {
    azure_silver:palette('182342 214274 4775b5 72b2ed b4e6fa f6ffff'),
    azure_electrum:turquoise,
    blaze_gold:palette('472030 942e1a e9601a ffac18 ffe15a fffbd0'),
    crimson_iron:palette('381629 722035 ae3042 e64d55 fb926d ffe7ba'),
    crimson_steel:palette('26152b 55193b 85204b be346f f4809e ffe1d2'),
    tyrian_steel:palette('23172f 49205a 7a358f b85bc7 ed96ee ffe6ff'),
    bronze:brass,
    uru_metal:palette('1c1830 302850 554b81 827ec3 bab9eb f7f8ff')
  }
  const gleam = (p,x,y,size) => group('translate('+x+' '+y+') scale('+size+')',paint(p,[
    [4,'M0 -16 L4 -4 14 0 4 4 0 15 -3 4 -13 0 -4 -4Z',2],[5,'M0 -11 L1 -2 9 0 0 2 -8 0 -2 -2Z']
  ]))
  const ingot = p => paint(p,[
    [3,'M6 73 L13 55 76 21 111 31 120 47 121 61 54 106 8 90Z',4],
    [4,'M15 56 L76 23 109 33 52 70Z'],
    [2,'M52 70 L109 33 118 48 119 60 54 103 48 90Z'],
    [1,'M55 92 L118 51 119 60 54 103Z'],
    [4,'M64 64 L85 51 70 78 56 87Z M92 47 L99 43 83 69 76 73Z'],
    [2,'M8 75 L53 91 53 103 10 89Z M13 59 L22 62 9 76Z'],
    [5,'M15 56 L76 23 91 28 75 27 27 56 52 69Z M33 58 L63 40 42 57Z M50 71 L56 70 53 88Z'],
    [1,'M65 42 L81 35 91 38 76 46Z'],[3,'M69 42 L81 37 87 38 76 44Z']
  ])
  const nugget = p => paint(p,[
    [3,'M23 64 L40 39 73 32 96 45 104 70 81 93 48 98 29 87Z',4],
    [4,'M26 64 L42 41 72 34 89 44 65 65 38 73Z'],
    [1,'M45 88 L72 81 99 62 102 70 80 91 48 96Z'],
    [2,'M30 72 L49 83 68 77 84 56 94 48 99 62 72 85 46 90 31 85Z'],
    [5,'M26 65 L42 41 72 34 76 37 49 47Z M38 65 L51 53 58 55 48 60Z'],
    [3,'M62 85 L73 81 66 90 57 91Z']
  ])
  const chip = p => paint(p,[
    [3,'M18 75 L26 41 57 19 84 28 90 45 104 44 113 81 77 107 43 104Z',6],
    [1,'M22 75 L58 79 81 56 108 77 77 104 43 101Z'],
    [2,'M32 58 L67 43 82 30 87 45 77 60 58 83 24 73Z'],
    [4,'M88 72 L102 51 109 79 79 93Z M30 43 L58 22 79 30 53 32Z'],
    [5,'M29 43 L49 31 56 33 25 61Z'],[3,'M34 83 L55 92 46 96Z']
  ])
  const powder = p => paint(p,[
    [3,'M9 87 L25 68 36 67 50 43 65 38 84 48 91 63 106 67 120 90 90 99 66 97 51 105 19 97Z',4],
    [2,'M39 84 L62 67 66 72 84 54 93 70 86 78 105 73 115 89 90 96 65 95 50 103 23 96Z'],
    [1,'M46 99 L76 85 82 88 105 81 115 89 89 97 66 94 51 103Z'],
    [4,'M14 86 L27 70 37 70 51 45 65 40 78 48 58 52 37 78Z M45 79 L56 65 65 65Z'],
    [5,'M35 75 L52 45 63 42 49 58Z M18 87 L28 73 32 77Z M74 73 L84 63 82 70Z'],
    [3,'M33 89 L39 81 49 87 41 93Z M82 80 L95 75 91 82Z'],
    [3,'M11 63 L12 56 20 54 24 60 18 65Z M88 109 L95 104 104 108 99 115Z',2.8]
  ])
  for (const [name,p] of Object.entries(ore)) {
    result[name+'_ingot'] = ingot(p)
    if (name==='bronze') continue
    result[name+'_nugget'] = nugget(p)
    if (name!=='uru_metal') result[name+'_dust'] = powder(p)
    if (name==='crimson_iron'||name==='azure_silver') {
      result[name+'_chunks'] = place(2,11,79,chip(p))+place(50,0,78,chip(p))+place(24,51,86,chip(p))
      result['raw_'+name] = chip(steel)+place(32,2,82,chip(p))+place(1,33,78,chip(p))+place(64,54,57,chip(p))
    }
  }
  result.alloy_ingot = ingot(grey)
  result.alloy_ingot_highlight = paint(grey,[[5,'M16 56 L74 24 62 34 26 55 46 67Z M58 84 L69 62 78 56Z']])
  result.crude_alloy = chip(grey)
  result.crude_alloy_highlight = paint(grey,[[5,'M25 61 L29 43 53 31Z M87 74 L102 52 101 63Z']])
  result.super_alloy = ingot(grey)+paint(grey,[
    [2,'M32 63 L88 29 96 32 39 66 36 94 28 91Z',2.2],
    [5,'M33 63 L88 30 70 44 36 65 31 84Z'],
    [4,'M92 52 L113 39 115 48 88 64Z',2],[5,'M96 51 L112 41 110 45Z']
  ])
  result.super_alloy_highlight = gleam(grey,89,31,1.1)+gleam(grey,42,66,.74)
  result.sheet_metal = paint(grey,[
    [3,'M6 61 L72 19 121 44 121 59 56 108 6 80Z',4],
    [1,'M8 67 L56 92 119 47 119 58 56 106 8 79Z'],
    [4,'M9 62 L72 21 99 37 60 50 48 70 36 77Z'],
    [5,'M10 62 L72 21 80 26 66 26 17 62 44 80Z M57 73 L69 50 81 47Z'],
    [3,'M9 70 L55 95 112 56 55 102Z'],[2,'M76 74 L104 45 118 45Z']
  ])
  result.sheet_metal_highlight = paint(grey,[[5,'M18 61 L44 39 59 33Z M41 79 L62 49 75 46 51 82Z']])
  const diamond = p => paint(p,[
    [3,'M14 52 L33 21 86 15 114 43 106 65 60 116 19 73Z',4],
    [2,'M16 52 L51 61 59 111 21 72Z M76 55 L112 43 104 64 61 113Z'],
    [1,'M80 63 L104 64 61 113Z M25 71 L50 65 58 106Z'],
    [4,'M52 62 L78 58 60 112Z M18 51 L35 23 85 17 106 39 76 31 40 36Z'],
    [5,'M20 50 L35 24 66 20 38 29Z M40 38 L59 34 51 57Z M55 64 L68 62 60 92Z'],
    [2,'M61 34 L80 32 76 53Z M88 23 L96 37 110 43Z']
  ])
  result.hybrid_gem = diamond(grey)
  result.hybrid_gem_highlight = gleam(grey,33,38,1.2)+gleam(grey,88,64,.6)
  result.bort = diamond(palette('141420 251e35 35344a 564969 757b99 d2d6e2'))
  result.pebble = paint(steel,[
    [2,'M20 72 L32 48 68 33 94 44 109 74 91 93 44 98 21 87Z',4.3],
    [1,'M22 73 L40 77 74 72 96 54 106 73 90 91 43 96 23 85Z'],
    [3,'M23 70 L34 49 68 35 91 45 64 48 51 66Z'],[4,'M31 61 L35 50 68 35 75 39 47 50Z']
  ])
  const shard = p => paint(p,[
    [3,'M18 88 L48 31 103 8 96 66 73 95 53 92 45 115 27 102Z',4],
    [1,'M32 101 L65 68 101 12 94 66 71 93 51 90 44 111Z'],
    [2,'M25 88 L60 53 83 35 68 71 36 105Z'],
    [4,'M21 88 L50 32 98 12 59 52Z'],[5,'M23 87 L49 33 86 19 54 38Z M75 76 L94 50 91 63Z']
  ])
  result.diamond_shard = shard(turquoise)
  result.emerald_shard = group('rotate(17 64 64)',shard(palette('12312e 065344 069258 15c86f 64f792 f4ffe1')))
  result.nether_star_fragment = paint(violet,[
    [3,'M13 78 L52 53 70 8 81 48 119 66 77 75 73 95 52 87 38 110 31 91Z',4],
    [1,'M17 79 L66 65 52 86 39 107 33 90Z M70 15 L78 50 114 65 66 64Z'],
    [4,'M33 82 L63 53 70 15 64 69 71 91 52 83Z'],[5,'M19 77 L54 54 65 30 59 58Z M75 74 L66 66 105 68Z']
  ])
  result.phantom_light = paint(turquoise,[
    [2,'M14 81 L27 46 33 68 46 51 41 31 69 6 67 27 87 48 94 27 111 61 107 89 83 113 42 116 21 102Z',4],
    [3,'M19 83 L26 62 31 80 55 56 48 34 64 16 61 36 82 62 96 46 99 82 77 106 47 111Z'],
    [4,'M34 90 L62 53 65 77 86 67 84 91 67 111 49 106Z'],[5,'M44 91 L60 68 62 89 76 83 69 101 51 100Z']
  ])
  result.glittery_dust = powder(violet)+gleam(violet,32,36,.8)+gleam(violet,90,26,1.15)
  result.glowing_dust = powder(palette('52342b a3620d dba115 fdd942 fff983 fffff0'))+gleam(brass,65,35,1.23)
  result.blazing_dust = place(28,2,81,result.phantom_light.replace(/#([0-9a-f]{6})/g,
    (_,hex) => '#'+ore.blaze_gold[turquoise.indexOf(hex)]))+powder(ore.blaze_gold)
  result.starmetal_dust = powder(palette('141f39 212960 295295 597ee7 91d3ff e6ffef'))+
    gleam(turquoise,57,34,1.38)+gleam(turquoise,96,47,.66)
  return result
}

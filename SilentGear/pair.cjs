// The proof drawings supply the exact silhouettes, pins and facets used by these two tools.
module.exports = ({paint,group,steel,wood,brass,pin,sawBlade,sawGrip,shearBlade,shearGrip,clip,alpha,metalLow})=>{
  const tools={}
  for(const [name,blade,grip] of [['saw',sawBlade,sawGrip],['shears',shearBlade,shearGrip]]){
    const saw=name==='saw'
    const bolt=saw?'':pin(64,61,1.3)
    const part=group(saw?'translate(-11 12) scale(.9)':'translate(-24 16) scale(1.04)',blade(steel)+bolt)
    const snap=saw?'M50 39L63 54 58 60 72 60 76 84':'M67 19L73 34 70 38 84 35 88 51 95 47 93 58 105 67'
    const broken=piece=>clip('break-'+name,snap+'L128 128 0 128 0 0Z',piece+paint(steel,[
      [0,saw?'M50 39L63 54 58 60 72 60 76 84 69 63 50 64 58 54Z':
        'M67 19L73 34 70 38 84 35 88 51 95 47 93 58 105 67 89 61 91 53 86 56 81 39 65 44Z']
    ]))
    const fracture=piece=>clip('fracture-'+name,snap+'L128 128 0 128 0 0Z',piece)
    const layers={
      main_generic_hc:blade(steel)+bolt,main_generic_lc:blade(metalLow)+bolt,
      rod_generic_hc:grip(wood),rod_generic_lc:grip(metalLow),
      binding_generic:saw?pin(41,73,.91)+pin(48,91,.84):bolt,
      grip_wool:paint(wood,[[3,saw?'M7 90L19 87 24 99 10 105Z M11 106L25 100 28 110 14 115Z':
        'M6 68L18 64 19 75 10 81Z M38 101L51 106 48 116 35 111Z',2]]),
      _highlight:paint(steel,[[5,saw?'M31 62L67 34 65 37 40 60Z M80 29L106 7 115 8 106 10Z':
        'M62 36L63 32 79 17 95 12 80 21Z M75 53L85 44 113 34 94 47Z']]),
      tip_sharp:paint(steel,[[5,saw?'M56 80L65 86 64 91Z M69 70L77 74 76 79Z M79 57L87 61 87 67Z '+
        'M91 44L98 48 98 55Z M101 31L110 37 109 43Z':'M77 48L104 10 91 32Z M76 54L85 44 118 32Z']]),
      tip_smooth:paint(steel,[[3,saw?'M58 80L98 39 93 49 72 70Z':'M69 40L100 13 78 37Z M81 59L113 41 97 55Z']]),
      main_splotches:alpha(.54,paint(steel,[[2,saw?'M47 61L58 48 60 57 53 66Z M76 39L85 30 81 39Z':
        'M75 29L88 19 83 28 76 34Z M86 52L92 48 98 49 84 58Z']]))
    }
    for(const n of ['main_generic_hc','main_generic_lc','_highlight','tip_sharp','tip_smooth','main_splotches']){
      layers['broken/'+n]=n.startsWith('main_generic')?broken(layers[n]):fracture(layers[n])
    }
    tools[name]={preview:blade(steel)+grip(wood)+bolt,part,layers,
      variants:{broken:broken(blade(steel))+grip(wood)+bolt}}
  }
  return tools
}

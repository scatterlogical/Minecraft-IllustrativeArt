module.exports=(kit,parts,tools,metals)=>{
  const {paint:p,group:g,teal,leather,linen,wood,brass,steel,grey,cloth,place,stroke,pin,inked,neutral}=kit
  const {rod,jar,liquid,chest,clothFold,marker}=parts
  const stock={part_marker:marker}
  const tail=p(teal,[
    [3,'M14 12L21 14 32 6 35 33 26 48 14 42 7 24 8 5Z',3],
    [5,'M10 9L14 16 14 28 10 23Z M23 16L30 10 30 18 23 23Z'],
    [1,'M30 18L22 26 21 39 30 34Z']
  ])+stroke('M19 11L23 53',wood[0],6)+stroke('M18 11L22 51',wood[4],2)
  const arrows=g('translate(3 13)',tail)+g('translate(28 0) rotate(10 19 44)',tail)+
    g('translate(48 9) rotate(23 19 44)',tail)
  const pouch=p(leather,[
    [3,'M24 41L78 43 86 98 73 120 38 120 19 104Z',4],
    [2,'M24 48L38 49 33 116 21 103Z M64 49L76 47 84 98 70 117 46 118 64 105Z'],
    [4,'M25 58L41 60 34 66 30 101 24 98Z M42 109L64 104 41 116Z']
  ])+p(brass,[
    [3,'M15 34L87 33 91 50 78 59 20 55 14 49Z M21 97L80 104 85 95 86 109 78 122 34 122 20 109Z',4],
    [1,'M72 36L85 35 89 49 77 56 67 56Z M74 106L84 101 84 108 77 120 56 120Z'],
    [4,'M18 36L72 35 49 41 22 43 20 50Z M24 100L69 106 35 107Z']
  ])+pin(53,49,1.5)+p(linen,[[4,'M49 64L63 79 50 73 40 79Z M49 77L61 91 50 86 40 89Z']])
  const rim=p(wood,[[0,'M16 38L34 32 80 33 86 37 71 46 31 46Z']])
  const mouth=p(brass,[[4,'M15 43L37 48 75 46 88 40 88 49 74 54 32 53 17 50Z',2]])+pin(56,51,1.2)
  const quiver=fill=>g('translate(12 1) scale(.94) rotate(22 55 65)',pouch+rim+fill+mouth)
  stock.quiver_empty=quiver('')
  stock.quiver=quiver(arrows)
  stock.paint=jar+liquid(teal)
  stock.paint_bucket=stroke('M19 57L24 23 59 10 94 18 107 57',steel[0],11)+
    stroke('M19 57L24 23 59 10 94 18 107 57',steel[4],5)+p(steel,[
      [3,'M11 47L116 44 102 109 82 120 38 119 22 108Z',4],
      [2,'M16 52L40 57 45 113 26 106Z M81 57L113 49 101 106 80 117 61 116Z'],
      [5,'M18 54L26 57 31 91Z M44 63L58 62 47 106Z'],
      [1,'M9 41L31 29 90 28 117 37 119 51 92 64 31 62 9 54Z',4],
      [4,'M10 43L35 54 96 55 114 45 114 51 91 60 31 60 12 52Z']
    ])+p(teal,[
      [3,'M16 43L37 34 86 33 109 39 94 47 77 49 76 84 66 95 59 87 59 58 42 55 39 73 31 68 30 50Z',2],
      [5,'M22 43L36 36 79 35 42 41Z M64 54L71 53 63 84Z']
    ])+pin(25,63,1.1)+pin(104,59,1.1)
  stock.iron_rod=rod(steel)
  stock.rough_rod=rod(wood)+p(wood,[[2,'M70 46L63 24 68 17 77 39Z',3],[1,'M34 100L81 54 62 79Z']])
  stock.stone_rod=rod(cloth)+p(cloth,[[1,'M40 68L46 81 57 82 49 96 59 82 48 78Z M82 34L99 45 84 38Z']])
  stock.shield_base=inked(chest,wood)+p(brass,[[3,'M50 25L77 23 65 107Z',3]])+pin(64,52,1.6)
  stock.crude_hammer=inked(tools.hammer.preview,linen)+place(61,25,41,parts.binding)
  stock.crude_knife=inked(tools.knife.preview,linen)+place(18,72,31,parts.binding)
  stock.crude_tool_parts=place(4,7,74,stock.rough_rod)+place(36,12,87,inked(tools.axe.part,linen))+
    place(5,51,68,parts.binding)
  stock.fragment=neutral(place(13,13,100,metals.diamond_shard))
  stock['fragment/metal']=neutral(place(3,12,108,metals.uru_metal_nugget))
  stock['fragment/wood']=neutral(p(wood,[
    [3,'M11 84L36 24 80 15 64 32 111 23 94 43 113 46 71 102 52 95 24 116Z',4],
    [1,'M13 84L47 68 94 44 110 47 70 99 51 93 24 113Z'],
    [4,'M16 76L37 26 73 18 40 39Z M47 58L66 37 101 27Z M51 84L96 56 71 85Z']
  ]))
  stock['fragment/cloth']=neutral(place(15,17,97,clothFold(linen)))
  stock['fragment/dust']=neutral(place(4,16,108,metals.glowing_dust))
  const page=p(linen,[
    [3,'M10 25L76 6 108 15 118 95 44 120 19 111Z',4],
    [4,'M22 96L104 75 115 94 45 117 22 108Z'],
    [1,'M30 100L104 83 56 97Z M46 108L110 91 68 105Z']
  ])
  const cover=m=>p(m,[
    [3,'M9 21L81 5 108 13 117 83 42 104 16 96Z',4],
    [2,'M10 24L34 31 41 102 17 94Z M96 20L106 16 115 81 49 99 98 74Z'],
    [4,'M12 22L81 7 102 13 40 24Z M35 31L84 19 44 34 41 63Z'],
    [5,'M14 23L48 16 27 24Z']
  ])
  const deco=p(brass,[
    [3,'M12 33L37 41 38 51 13 44Z M15 76L40 83 41 93 16 87Z '+
       'M83 20L106 14 109 37 99 33 98 23Z M91 89L105 76 112 62 116 82Z',3],
    [5,'M13 35L36 42 35 45 15 39Z M17 78L38 85 39 89 18 83Z']
  ])+pin(27,61,1.3)
  stock.guide_book=page+cover(leather)+deco+place(48,30,51,tools.hammer.preview)
  stock.material_book=page+cover(kit.violet)+deco+place(47,29,53,metals.emerald_shard)
  stock.blueprint_book_pages=p(linen,[
    [4,'M18 99L41 105 115 85 115 94 45 117 22 108Z',3],
    [2,'M42 109L102 94 49 111Z'],[5,'M45 106L84 96 74 101Z']
  ])
  stock.blueprint_book_cover=cover(teal)
  stock.blueprint_book_deco=deco+place(47,29,52,inked(tools.pickaxe.preview,brass))
  stock.blueprint_paper=p(linen,[
    [4,'M11 22L80 6 108 22 119 109 31 120 21 89 26 77 18 79Z',4],
    [2,'M80 9L82 39 107 33 102 27 90 30Z M29 106L87 105 114 90 116 107 33 117Z'],
    [5,'M13 23L78 9 24 28 19 51Z M83 10L104 23 88 28Z']
  ])
  stock.blueprint_package=place(2,9,120,stock.blueprint_paper)+place(4,0,118,inked(stock.blueprint_paper,teal))+
    p(linen,[[3,'M8 49L105 33 108 49 12 64Z M49 11L62 9 79 106 63 111Z',3]])+pin(58,50,2.2)
  return stock
}

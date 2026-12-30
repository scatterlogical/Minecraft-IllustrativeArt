// Strong silhouettes and a light keyline keep symbols visible over terrain.
const waypoint=require('./waypoints.cjs')
module.exports=f=>{
 const {s,d,b,l,j,q,t,e,v,h,a,u}=f.c
 const {plate,gem,path,at,rot,repeat,ring,round,place,rune,small,arrow}=f
 const keep=(m,roof)=>plate(m,12,50,104,64,5)+plate(d,49,70,30,45,6)+
  repeat(2,i=>at(i*84,0,plate(m,4,31,36,84,4)+path(roof,3,'M3 35L22 5 41 35Z',5)))+
  path(roof,3,'M39 49L65 16 89 49Z',4)
 const tower=m=>plate(m,31,25,66,92,5)+plate(m,21,12,86,25,5)+plate(d,48,53,32,62,9)
 const portal=m=>plate(d,17,7,94,113,6)+plate(m,31,18,66,94,5)+gem(q,64,64,.96)
 const sign=m=>plate(h,56,10,16,110,2)+plate(m,6,24,116,55,6)+plate(d,23,45,79,9,2)
 const fire=m=>rot(28,plate(h,15,92,98,17,4),64,100)+rot(-28,plate(h,15,92,98,17,4),64,100)+
  place(18,3,90,rune(m,'fire'))
 const hill=(m,width)=>at(64-width/2,108-width*.74,
  f.group('scale('+width/100+')',path(m,3,'M0 72L25 19 54 3 81 29 100 72Z',6)+
   path(m,5,'M14 60L28 21 53 7 36 29Z')+path(d,1,'M33 72L42 43H63L73 72Z')))
 const maze=m=>plate(m,9,9,110,110,8)+path(d,1,'M22 22H87V32H34V85H22ZM48 46H104V101H44V65H58V88H91V57H48Z')
 const marks={
  aurora_palace:()=>keep(e,t),dark_tower:()=>tower(d)+small(rune(j,'eye'),51),
  final_castle:()=>keep(q,v),hedge_maze:()=>maze(l),hydra_lair:()=>hill(h,108)+place(27,2,77,rune(j,'fire')),
  knight_stronghold:()=>keep(s,d)+small(rune(b,'shield'),56),labyrinth:()=>maze(s),
  large_hollow_hill:()=>hill(l,117),medium_hollow_hill:()=>hill(l,91),small_hollow_hill:()=>hill(l,66),
  lich_tower:()=>tower(v)+small(rune(q,'death'),59),naga_courtyard:()=>maze(t)+small(rune(q,'eye'),49),
  quest_grove:()=>waypoint('forest')+small(rune(b,'star'),68),
  questing_grove:()=>waypoint('forest')+small(rune(t,'gem'),60),troll_caves:()=>hill(s,109)+gem(b,65,85,.55),
  yeti_lair:()=>hill(e,121)+place(32,11,65,rune(q,'frost')),
  aether_portal:()=>portal(e)+small(rune(q,'wing'),78),
  ancient_city:()=>keep(d,t),bastion:()=>keep(d,b),beacon:()=>rune(t,'rays'),
  bed:()=>plate(j,6,43,116,50,9)+plate(q,6,38,37,46,6)+plate(h,8,85,113,15,4),
  bell:()=>path(b,3,'M11 91L29 71 38 23 66 12 92 26 99 73 117 91Z',6)+gem(b,64,102,.71),
  campfire:()=>fire(a),cannon:()=>rot(-27,plate(d,9,32,110,39,8))+ring(h,55,89,.91)+gem(b,55,89,.69),
  conduit:()=>rune(t,'eye'),death_marker:()=>waypoint('skull'),end_city:()=>tower(v)+gem(q,64,66,1.02),
  end_crystal:()=>rune(v,'gem'),end_gateway:()=>portal(d)+small(rune(v,'star'),55),
  end_portal:()=>waypoint('portal_end'),
  galleon:()=>waypoint('ship'),hanging_sign:()=>plate(d,20,6,11,98)+plate(d,98,6,11,98)+plate(h,8,41,112,53,6),
  lodestone:()=>waypoint('loadstone'),mineshaft:()=>f.tool(s,'pickaxe'),nether_fortress:()=>keep(j,d),
  nether_portal:()=>portal(v),ocean_ruin:()=>tower(t)+place(4,75,121,rune(e,'wave')),
  pillager_outpost:()=>tower(h)+plate(j,43,19,41,50,4),respawn_anchor:()=>rune(v,'portal'),
  ruined_portal:()=>path(j,3,'M14 31L37 52V98H89V8H114V120H14Z',6)+gem(v,65,75,.94),
  shipwreck:()=>rot(29,waypoint('ship')),
  sign:()=>sign(h),sign_post:()=>sign(b)+arrow(q,60,92,1.33),soul_campfire:()=>fire(t),
  spawner:()=>maze(d)+small(rune(q,'death'),62),stronghold:()=>keep(s,l),swamp_hut:()=>waypoint('house'),
  trial_spawner:()=>maze(h)+small(rune(t,'death'),61),twilight_portal:()=>portal(l)+small(rune(q,'bloom'),61),
  waystone:()=>plate(s,36,7,56,113,8)+small(rune(v,'spark'),61)
 }
 return key=>{
  const name=key.split('/').pop()
  const body=marks[name]?marks[name]():waypoint(name)
  const stamp='<defs><g id="stamp">'+body+'</g></defs>'
  const halo='<use xlink:href="#stamp" filter="url(#outline)"/>'
  const outline='<filter id="outline" color-interpolation-filters="sRGB">'+
   '<feColorMatrix values="0 0 0 0 1 0 0 0 0 .94 0 0 0 0 .8 0 0 0 1 0"/></filter>'
  return stamp+outline+place(9,9,110,repeat(4,i=>at([4,-4,0,0][i],[0,0,4,-4][i],halo))+
   '<use xlink:href="#stamp"/>')
 }
}

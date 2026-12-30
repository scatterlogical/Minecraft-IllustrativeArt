const {glyph,group,trace}=require('../../Workshop/interface.cjs')
module.exports=f=>{
 const {d,s,l,t,b,u,j,v,q}=f.c
 const {plate,place,rune,gem,rot,repeat,at,round,ring}=f
 const icons={accept:'check',add:'plus',art:'painting',back:'left',beacon:'broadcast',bin:'delete',
  blue_grid:'grid',camera:'camera',cancel:'cross',chat:'chat',check:'check',collapse:'minimize',
  controller:'controller',down:'down',dropdown_in:'down',dropdown_out:'up',expand:'maximize',
  friends:'person check',friends_group:'team',globe:'world',heart:'heart',info:'info',inv_in:'box down',
  inv_io:'box shuffle',inv_none:'box minus',inv_out:'box up',jacket:'chest',left:'left',lock:'locked',
  lock_open:'unlock',map:'map',map2:'map pin',marker:'pin',notes:'book',player:'person',refresh:'reset',
  remove:'minus',right:'right',rs_high:'power',rs_low:'power',rs_none:'power cross',rs_pulse:'pulse',
  security_friends:'shield person',security_private:'shield locked',security_public:'shield world',
  security_team:'shield team',settings:'gear',settings_red:'gear',time:'clock',toggle_gamemode:'controller sword',
  up:'up',visibility_hide:'eye slash',visibility_show:'eye'}
 const ink={accept:l,add:l,cancel:j,heart:j,remove:j,settings_red:j,rs_high:j,rs_low:s,rs_none:d,
  rs_pulse:j,info:t,beacon:t,blue_grid:u,marker:j,bin:j,visibility_show:t,globe:t,lock_open:l}
 const letters={byte:'M6 3H15L19 7 15 11 20 16 16 21H6ZM6 11H15',int:'M6 3H18M12 3V21M6 21H18',
  long:'M6 3V21H19',short:'M19 4H6V12H18V20H5',string:'M3 4H21M12 4V21',float:'M6 21V3H19M6 12H16',
  double:'M6 3H13L20 9V16L14 21H6Z',map:'M3 21V4L12 13 21 4V21',list:'M3 5H6M10 5H21M3 12H6M10 12H21M3 19H6M10 19H21'}
 const custom={chat:'M3 4H21V17H12L6 21V17H3ZM8 11H16',
  bug:'M7 7H17V17L12 21 7 17ZM8 3L12 7 16 3M3 9H7M17 9H21M3 16H7M17 16H21',
  keyboard:'M2 6H22V19H2ZM6 10H7M12 10H13M17 10H18M7 15H17',sort_az:'M2 11L7 3 12 11M4 9H10M12 13H21L12 21H21'}
 const icon=(id,m)=>group('translate(4 4) scale(5)',custom[id]?trace(custom[id],'#201b2d',4)+
  trace(custom[id],'#'+m[4],2):glyph(id,'#'+m[4]))
 return key=>{
  const name=key.split('/').pop(),id=name.replace(/_gray$/,'')
  const m=id!==name?s:ink[id]||b
  if(key.includes('/nbt/')){
   const type=id.split('_')[0],shape=letters[type]
   const card=plate(type==='byte'?t:type==='int'?v:b,10,7,106,114,10)+plate(d,17,14,92,100,7)
   const face=group('translate(23 20) scale(3.4)',trace(shape,'#ffefa7',2.3))
   return (id.includes('array')?at(19,0,card+face,.82)+plate(s,4,21,10,94,3):card+face)+
    (id.endsWith('_open')?place(70,71,55,icon('down',l)):id.endsWith('_closed')?place(70,71,55,icon('right',s)):'')
  }
  if(id==='color_rgb'||id==='color_hsb')return rot(id==='color_hsb'?60:0,
   round(j,64,35,.66)+round(u,35,84,.66)+round(l,92,84,.66))
  if(id==='dice')return rot(10,plate(q,14,14,100,100,15)+f.four(gem(d,38,38,.64))+gem(d,64,64,.64))
  if(id==='money'||id==='money_bag')return (id==='money_bag'?f.flask(f.c.h):'')+ring(b,64,68,1.14)+gem(b,64,68,.91)
  if(['online','offline','online_red'].includes(id))return round(id==='online'?l:id==='offline'?s:j,64,64,.96)
  if(id==='back')return icon('left',t)+plate(t,4,15,10,98,3)
  if(id==='undo'||id==='redo')return rot(id==='undo'?0:180,icon('revert',m))
  if(id==='star')return rune(b,'star')
  if(id==='toggle_day')return rune(b,'rays')+gem(b,64,64,.88)
  if(id==='toggle_night')return round(v,59,67,1.16)+round(d,79,48,.87)+gem(q,84,39,.64)
  if(id==='toggle_rain')return place(1,2,96,rune(s,'mist'))+place(55,40,67,rune(t,'water'))
  const [sign,badge]=(icons[id]||id).split(' ')
  if(id.startsWith('dropdown'))return plate(d,7,22,114,87,11)+place(25,25,78,icon(sign,m))
  return badge?place(0,0,95,icon(sign,m))+place(63,63,63,icon(badge,t)):icon(sign,m)
 }
}

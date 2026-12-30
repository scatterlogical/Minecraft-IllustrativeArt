// MI 2.5.11. All UVs below use the menu's logical pixels, including atlas gutters.
module.exports=k=>{
  const {steel,teal,wood,amber,leaf,grey,brass,violet,at,around,rect,poly,oct,nut,cog,rail,plate,gearParts,
    alpha,place,stroke,group:g,paint:p,ramp}=k
  const red=ramp('ea3a34'),cold=ramp('345ee8')
  const out={}
  function sheet(name,art,w=256,h=256){
    out['gui/'+name]={body:g('scale(4)',art),w:w*4,h:h*4}
  }
  const shell=(m,w,h,s=3)=>rect(0,0,w,h,m[0])+rect(.75,.75,w-1.5,h-1.5,m[1])+
    poly(m,5,`.75 .75H${w-.75}L${w-3} 3H3V${h-3}L.75 ${h-.75}`)+rect(2,2,w-4,h-4,m[s])
  const rim=(m,w,h,sh=4)=>p(m,[[sh,`M0 0H${w}V${h}H0Z M1 1V${h-1}H${w-1}V1Z`]])
  const hollow=(m,w,h)=>rect(0,0,w,h,m[5])+rect(0,0,w-.75,h-.75,m[0])+rect(1,1,w-2,h-2,m[2])+
    poly(m,1,`1 1H${w-1}L${w-2.5} 2.5H2.5V${h-3}L1 ${h-1}`)
  const slot=(x,y,m=steel,insignia='')=>at(x,y,hollow(m,18,18)+insignia)
  const grid=(x,y,cols,rows,m)=>around(cols*rows,i=>slot(x+18*(i%cols),y+18*Math.floor(i/cols),m))
  const inventory=h=>grid(7,h-83,9,3)+grid(7,h-25,9,1)
  const panel=h=>shell(steel,176,h,4)+
    around(4,i=>nut(brass,i%2?172:4,i<2?4:h-4,4.5))+rect(6,h-98,164,.6,steel[2])+
    rect(6,h-97.4,164,.6,steel[5])+inventory(h)
  // The machine screen crops from the bottom and inserts the top four rows separately.
  sheet('container/background',panel(256))
  sheet('container/multiblock_info',shell(brass,166,83,1)+rect(3,3,160,77,'152532')+
    around(19,i=>alpha(.045,rect(3,5+4*i,160,.6,teal[5])))+rect(4,3,49,.45,teal[4]),166,83)
  const arrow=m=>poly(m,4,'1 5.5H13V1L23 8.5 13 16V11.5H1',1.1)+poly(m,2,'2 10H15L21 8 14 14V11H2')+
    poly(m,5,'2 6H14V3L17 6H15V7H2')
  sheet('jei/arrow',arrow(steel)+at(0,17,arrow(brass)))
  const tool=place(1,1,16,gearParts.hammer(brass))
  sheet('container/forge_hammer',panel(166)+slot(7,32,steel,alpha(.6,tool))+slot(33,32)+
    at(60,14,hollow(steel,66,56))+at(140,30,shell(brass,22,22))+slot(142,32)+
    at(25.5,38.5,rect(0,2,7,2,steel[1])+rect(2.5,-.5,2,7,steel[1]))+
    at(127,36,arrow(brass),0,.5)+at(51,38,arrow(steel),0,.32)+
    [steel,brass,teal].map((m,i)=>at(0,166+i*18,shell(m,16,18))).join(''))
  const drop=poly(teal,3,'9 2L14 10 13 14 9 16 5 14 4 10',1)+
    poly(teal,5,'8 5L6 10 7 13 8 11')+poly(teal,1,'9 15L13 10 12 13')
  const dir=(m,x,y,angle)=>at(x,y,at(-12,-8,arrow(m)),angle,.6)
  sheet('pipe/item',panel(196)+grid(15,17,7,3)+slot(149,69,brass,alpha(.6,place(2,2,14,cog(steel))))+
    dir(leaf,24,78,0)+dir(wood,24,92,180))
  sheet('pipe/fluid',panel(153)+at(69,17,shell(teal,22,22))+at(47,19,drop)+at(95,19,drop))
  const button=(m,w,h,icon='')=>shell(m,w,h,2)+icon
  sheet('pipe/buttons',around(2,i=>{
    const m=i?teal:steel
    return at(0,20*i,button(m,20,20,poly(leaf,4,'3 10L6 7 9 11 15 4 18 7 9 17',1)))+
      at(20,20*i,button(m,20,20,poly(red,3,'3 6L6 3 10 7 14 3 17 6 13 10 17 14 14 17 10 13 6 17 3 14 7 10',1)))+
      at(0,40+12*i,button(m,12,12)+at(12,0,button(m,20,12)))
  }))
  // The efficiency bar draws a variable 100x2 slice over the recessed 102x4 frame.
  sheet('efficiency_bar',rect(0,0,100,2,leaf[3])+rect(0,0,100,.5,leaf[5])+
    around(10,i=>rect(10*i+9,0,1,2,leaf[2]))+at(0,2,hollow(steel,102,4)),102,6)
  // Legacy Megane BarComponent multiplies both 100x11 halves by its own tint.
  sheet('megane_bar',hollow(grey,100,11)+at(0,11,shell(grey,100,11,4)+
    around(9,i=>rect(10+10*i,2,.5,7,grey[3]))),100,22)
  const lock=(m,open=false)=>stroke(open?'M5 10V5L8 3H11L14 5':'M5 10V5L8 3H11L14 5V10',steel[0],3)+
    stroke(open?'M5 10V5L8 3H11L14 5':'M5 10V5L8 3H11L14 5V10',m[4],1.4)+
    rail(m,3,8,13,8)+rect(8.5,10,2,4,m[0])
  const bolt=m=>poly(m,4,'7 1L12 .8 8 7 12 7 3 17 5 10 1 10',1)+poly(m,2,'10 8L5 14 7 9 3 9')+
    poly(m,5,'3 8L7 2H9')
  const temp=stroke('M10 14V4',steel[0],6)+stroke('M10 14V4',steel[5],4)+stroke('M10 15V7',red[3],2.5)+
    place(5.5,10,9,oct(red,10))+stroke('M14 5H17 M14 8H16',steel[0],1)
  const particle=(m,x,y,d=6)=>place(x-d/2,y-d/2,d,oct(m,9))
  const symbol=i=>{
    if(i===0)return temp
    if(i===1)return dir(amber,7,10,0)+particle(red,14,10,10)
    if(i===2)return dir(teal,10,6,0)+dir(brass,10,14,180)
    return around(3,j=>at(10,10,particle(red,0,-6),j*120))+particle(brass,10,10,8)
  }
  const powder=place(1,1,18,k.dust(grey))+poly(amber,4,'11 9L10 4 13 5 15 1 16 7',.7)
  const extract=around(6,i=>{
    const active=i>2
    const icon=[drop,place(2,2,14,plate(brass)),lock(brass,!active)][i%3]
    return at(20*(i%3),active?38:18,button(active?leaf:steel,20,20,at(1,1,icon)+
      (i%3<2?dir(active?leaf:steel,14,15,0):'')))
  })
  const toggle=around(8,i=>{
    const m=i<4?brass:steel
    const sym=i%4<2?stroke(i%2?'M3 6H9 M6 3V9':'M3 6H9',m[0],1.7):
      poly(m,0,i%2?'4 2L9 6 4 10':'8 2L3 6 8 10')
    return at(150+(i%4)*12,i<4?58:70,shell(m,12,12)+sym)
  })
  const window=at(92,38,shell(steel,46,62)+at(6,6,hollow(teal,34,50))+
    around(4,i=>nut(brass,i%2?42:4,i<2?4:58,4)))+
    at(60,38,around(11,i=>rect(0,4*i+4,i%2?8:4,.8,steel[5]))+
      alpha(.19,poly(steel,5,'2 0H11L0 23V4 M32 20V28L22 48H18')))
  const controller=at(138,38,button(steel,20,20,place(1,1,18,cog(brass))))+at(138,58,rim(teal,12,12))
  const spark=poly(amber,4,'1 11L4 5 7 8 9 1 12 8 14 7 15 12 11 15 5 15',1)
  const upgrade=slot(0,80,steel,at(2.5,.5,bolt(brass)))+slot(18,80,steel,place(1,1,16,plate(steel)))+
    slot(36,80,steel,place(1,1,16,k.dust(red)))+slot(0,98,steel,place(1,1,16,k.fan(amber)))
  const checker=around(16,i=>rect(1+4*(i%4),1+4*Math.floor(i/4),4,4,steel[(i+Math.floor(i/4))%2?2:4]))
  const extra=slot(225,236,grey)+at(245,233,hollow(grey,10,10))+at(245,245,shell(grey,10,10))
  const background=slot(0,0)+slot(18,0,teal,alpha(.55,drop))+slot(36,0,steel,checker)+
    around(4,i=>slot(72+i*18,0,i%2?teal:steel,alpha(.72,lock(i<2?brass:violet))))
  sheet('container/slot_atlas',background+around(4,i=>at(144+20*i,0,symbol(i)))+at(230,0,bolt(steel))+
    at(243,0,bolt(amber))+extract+at(60,18,rim(teal,20,20))+at(80,18,button(steel,20,20))+
    at(0,58,powder)+at(22,58,spark)+controller+toggle+window+upgrade+extra+rect(0,255,1,1,steel[0]))
  // REI uses eleven fast-to-thermal neutron marks and two interaction diagrams.
  const neutron=i=>{
    const m=ramp([188-15*i,32+5*i,32+17*i].map(n=>n.toString(16).padStart(2,'0')).join(''))
    return at(16*i,240,particle(m,8,8,16)+stroke('M5 5L7 4',m[5],1))
  }
  const scatter=m=>particle(m,6,27,10)+dir(m,21,27,0)+
    stroke('M62 27L74 27 83 15 M62 27L74 27 83 40 M57 40V47',steel[0],3.5)+
    stroke('M62 27L74 27 83 15 M62 27L74 27 83 40 M57 40V47',brass[4],1.5)+
    particle(cold,83,13,8)+particle(red,83,40,8)+particle(steel,57,49,8)
  sheet('rei/texture_atlas',around(11,neutron)+scatter(red)+at(0,54,scatter(cold))+
    at(0,109,particle(red,29,15,9)+dir(amber,42,15,0)+particle(brass,54,15,11)+
      dir(wood,68,10,-32)+dir(amber,68,21,32)+at(78,12,bolt(amber),0,.8)))
  return out
}

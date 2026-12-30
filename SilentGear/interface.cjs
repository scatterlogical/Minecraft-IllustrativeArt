// All positions are in the menu's native texture coordinates, including the off-panel progress sprites.
module.exports=kit=>{
  const {paint,group,alpha,brass,pin,teal,steel,leather,amber,leaf}=kit
  const paper='2d2832 645250 977d62 c5af8d ebdcbb fff6d7'.split(' ')
  const blue='181933 253761 335689 3875a1 70bdce d9ffed'.split(' ')
  const garnet='2b1931 71233f a52c4d c82e4c ff6554 ffdf8b'.split(' ')
  const result={}
  function save(name,body,w=256,h=w){result['silentgear/textures/gui/'+name]={body,w,h}}
  const at=(x,y,s,t='')=>group('translate('+x+' '+y+') '+t,s)
  function shape(m,k,d,weight=0){return paint(m,[[k,d,weight]])}
  function rect(x,y,w,h,m,k){return shape(m,k,'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z')}
  const repeat=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('')
  const oct=(w,h,r)=>'M0 '+r+'L'+r+' 0H'+(w-r)+'L'+w+' '+r+'V'+(h-r)+'L'+(w-r)+' '+h+'H'+r+'L0 '+(h-r)+'Z'
  function panel(w,h){
    const corners=repeat(4,i=>at(i%2?w:0,i>1?h:0,paint(brass,[
      [2,'M.5 5L5 .5H15L10 2.7H6.5L2.7 6.5V10L.5 15Z',.7],
      [4,'M1 5L5 1H13L7 1.9L5.4 1.8L1 6.5Z'],[3,'M1 6L2.1 6.5V10L1 13Z']
    ])+pin(3.55,3.55,.215),'scale('+(i%2?-1:1)+' '+(i>1?-1:1)+')'))
    return shape(steel,0,oct(w,h,4))+at(1,1,shape(teal,2,oct(w-2,h-2,3)))+
      at(1,1,shape(steel,4,'M0 3L3 0H'+(w-5)+'L'+(w-9)+' 1.1H4L.8 5V'+(h-9)+'L0 '+(h-5)+'Z'))+
      at(2.5,2.5,shape(steel,0,oct(w-5,h-5,2.6)))+at(3.6,3.6,shape(paper,4,oct(w-7.2,h-7.2,2.4)))+
      at(4,4,shape(paper,5,'M0 2L2 0H'+(w-11)+'L'+(w-22)+' 1H3L.8 3V'+(h-19)+'L0 '+(h-10)+'Z'))+
      at(w-4,h-4,shape(paper,3,'M0 2L2 0H'+(w-11)+'L'+(w-22)+' 1H3L.8 3V'+(h-19)+'L0 '+(h-10)+'Z'),
        'rotate(180)')+corners
  }
  function slot(x,y,n=18,style=steel){
    const m=style
    const base=n===26?teal:paper
    const rim=shape(base,5,oct(n,n,1.7))+shape(m,0,oct(n-.6,n-.6,1.2))+
      at(1,1,shape(m,2,oct(n-2,n-2,1.2)))+at(1,1,shape(m,1,
        'M0 1.2L1.2 0H'+(n-3)+'L'+(n-5)+' 1.6H2L.8 3V'+(n-4)+'L0 '+(n-3)+'Z'))+
      at(n-1,n-1,shape(m,3,'M0 1.2L1.2 0H'+(n-3)+'L'+(n-6)+' 1H1V'+(n-5)+'L0 '+(n-3)+'Z'),'rotate(180)')
    return at(x,y,rim+(n===26?shape(brass,4,
      'M1.4 6V2.8L2.8 1.4H6L3 2.5Z M24.4 19V23L23 24.4H19L22 23Z'):''))
  }
  const grid=(x,y,n,h)=>repeat(n*h,i=>slot(x+i%n*18,y+Math.floor(i/n)*18))
  function arrow(x,y,m=steel){
    return at(x,y,paint(m,[
      [2,'M.6 5.9H13.8L13 1L21.5 7.5 13 14.2 14 9.2H.6L2 7.5Z',.85],
      [4,'M2 6.3H15L14 2.6L20.7 7.5L15 5L15.7 7H3Z'],
      [1,'M1.7 8.3L16 8 15 12 20.7 7.5 13.8 13 14.6 9Z']
    ]))
  }
  function sparks(x,y){
    return at(x,y,repeat(3,i=>at(i*4.6,0,paint(amber,[
      [3,'M3 0Q0 3.5 2 7T1 13.5Q5.9 11 3.5 6T3 0Z',.45],
      [5,'M2 3Q6 10 2 12Q3.5 9 2 3Z']
    ]))))
  }
  const fire=(x=176)=>sparks(x,0)+arrow(x+1,15,amber)
  const inventory=grid(7,83,9,3)+grid(7,141,9,1)
  function charge(m){
    return rect(153,17,14,52,steel,0)+rect(154,18,12,50,m,1)+
      repeat(5,i=>rect(154,27+i*10,12,.75,m,2))+rect(176,31,12,50,m,3)+
      at(176,31,paint(m,[
        [4,'M1 0H4L2 45H1Z M7 0L3 41 4 0Z'],[2,'M8 50L11 0 12 50Z'],
        [5,'M0 15L9 8 0 19Z M4 37L12 29V31Z']
      ]))
  }
  const seam=rect(8,70.7,160,.6,paper,3)+rect(8,71.3,160,.38,paper,5)+
    at(161,71,shape(brass,3,'M-8 0L0 -2L5 0 0 2Z',.6)+pin(0,0,.21))
  const pressMark=at(190,1,paint(leaf,[
    [3,'M1 5V11H17V5L15 8H3Z M9 0L14 5H11V8H7V5H4Z',.6],[5,'M2 9H15L4 10Z M6 4L9 1V2Z']
  ]))
  function machine(name,content,progress=fire(),accent=teal){
    const motif=at(88,43,alpha(.085,repeat(12,i=>group('rotate('+i*30+')',shape(accent,1,
      'M-3 -24L-2 -19 2 -19 3 -24 7 -22 4 -15 -4 -15 -7 -22Z')))))
    const divider=name==='salvager'?'':seam
    save(name,panel(176,166)+motif+divider+inventory+content+progress)
  }
  for(const name of ['alloy_forge','refabricator','recrystallizer','alloy_maker','crude_mixer','paint_mixer',
    'super_mixer']){
    const small=['alloy_forge','refabricator','recrystallizer'].includes(name)
    const single=['alloy_maker','crude_mixer'].includes(name)
    machine(name,grid(small?25:16,single?34:25,small?3:4,single?1:2)+arrow(93,35)+slot(121,30,26))
  }
  machine('charger',slot(55,22)+slot(55,45)+arrow(80,35)+slot(111,30,26)+charge(blue),arrow(177,15,teal))
  machine('metal_press',slot(55,34)+arrow(80,35)+slot(111,30,26)+charge(garnet),fire()+pressMark)
  const sorting=fire()+arrow(177,32,brass)
  machine('grader',slot(25,34)+slot(25,54)+arrow(50,35)+grid(79,34,4,1),sorting)
  machine('salvager',slot(8,34)+arrow(33,35)+grid(61,16,6,3),sorting)
  const sheet=(w,h)=>rect(0,0,w,h,paper,4)
  save('gear_crafting_jei',sheet(116,108)+grid(0,0,3,3)+arrow(61,19)+slot(90,14,26))
  save('recipe_display',sheet(72,38)+slot(0,0)+slot(0,20)+slot(54,0)+arrow(25,1)+fire(72))
  save('tool_action_jei',sheet(100,41)+slot(2,2)+slot(21,2)+slot(21,21)+arrow(44,13)+slot(72,8,26))
  const codex=m=>paint(m,[
    [1,'M1 7L10 2 17 6V13L8 17 1 13Z',1.25],[4,'M1.5 9L8 13 16.4 9V12L8 16 1.5 12Z'],
    [3,'M1 7L10 2 17 6 8 11Z',.9],[5,'M2 7L10 2.6 15 5.2 10 4Z'],
    [1,'M5 6L9 4.4 13 6 9 8.5Z'],[4,'M8 6L10 5.6 11 6.5 9 7Z']
  ])
  const buttons=repeat(4,i=>at(216+20*(i%2),166+18*Math.floor(i/2),
    rect(0,0,20,18,steel,0)+rect(1,1,18,16,i<2?paper:teal,4)+codex(i%2?blue:leather)+
    at(14,12,paint(i%2?brass:teal,[[3,'M-3 -1L0 -5 3 -2 3 2 0 5 -3 2Z',1],[5,'M-2 -1L0 -4 1 0Z']]))))
  const marks=repeat(4,i=>at(212.5+i*11,244,rect(0,0,10,1,steel,2)+at(.5,1.4,
    shape(steel,4,oct(9.4,9.4,3),.5)+
    shape(teal,i,'M2 5L5 1 8 5 5 9Z'))))
  save('crafting_station',panel(256,166)+inventory+grid(29,16,3,3)+arrow(90,35)+slot(119,30,26)+
    at(0,177,panel(62,18))+at(0,195,panel(62,61))+grid(4,198,3,3)+buttons+marks)
  const page=paint(paper,[
    [3,'M6 7L13 4H120L140 8V177L113 174 6 176Z',1],
    [5,'M8 6L32 4H118L140 8V173L117 170H8Z'],
    [4,'M8 6L32 4 15 8 11 17V158L16 167 105 170 8 170Z M110 4L140 8V173L133 164 130 10Z'],
    [3,'M123 5L140 8V173L136 169 135 10Z'],[2,'M134 7L140 8V173L138 169Z']
  ])+shape(brass,3,'M11 11L19 8 14 13 11 23Z M11 155L14 164 22 168 11 166Z')
  save('guide_book',shape(teal,1,oct(280,180,5))+at(2,2,shape(teal,3,oct(276,176,4)))+page+
    at(280,0,page,'scale(-1 1)')+rect(139.6,8,.8,165,paper,1),512)
  const back=m=>paint(m,[[3,'M3 3L6 5 11 1H20V5H13L10 8 12 10H3Z',1],
    [5,'M6 6L11 1.5H20L12 3Z M4 5L5 8 4 9Z']])
  save('sprites/widget/page_return',back(brass),23,13)
  save('sprites/widget/page_return_highlighted',back(teal),23,13)
  const empty=[[153,0],[110,14,26],[136,48,26],[162,48,26],[0,74],[36,74],[142,74],[117,99],[138,95,26],
    [167,99],[207,95,26],[31,111,26],[142,124],[54,146,26],[0,150],[122,154,26],[80,158]]
  let parts=grid(20,0,3,3)+grid(81,74,2,4)+empty.map(args=>slot(...args)).join('')+
    arrow(81,19)+arrow(25,151)+at(169,22,arrow(0,0),'rotate(90)')+
    at(20,75,arrow(0,0),'scale(.64 1)')+at(52,94,arrow(0,0),'rotate(90) scale(.68 1)')+
    at(188,101,arrow(0,0),'scale(.72 1)')+at(88,146,shape(steel,3,'M0 10V0H24V4H30L22 12 15 4H20V3H3V10Z'))+
    at(109,176,shape(steel,3,'M0 0H3V15H24V9H18L27 2 34 9H28V18H0Z'))
  parts+=repeat(2,i=>at(0,i*20,rect(0,0,20,20,i?blue:steel,1)+codex(i?blue:steel)))+
    repeat(2,i=>at(0,54+i*10,at(0,0,back(i?leather:brass),'scale(.85)')+
      at(36,0,back(i?leather:brass),'scale(-.85 1)')+at(36,0,arrow(0,0,i?leather:brass),'scale(.77 .64)')))
  const diamond=(x,y,n,m)=>at(x,y,paint(m,[
    [3,'M0 5L5 0 10 5 5 10Z',.8],[5,'M1 5L5 1 4 5Z'],[1,'M5 9L9 5H6Z']
  ]),'scale('+n+')')
  const badge=(x,y,m)=>at(x,y,shape(m,2,oct(16,16,5))+diamond(2,2,1.2,m))
  const tabs=repeat(4,i=>at(224+(i%2)*16,14+25*Math.floor(i/2),shape(teal,2,
    i%2?'M0 0H16V17L12 22 8 17 0 14Z':'M0 0H16V10L8 15 0 10Z',.65)+diamond(6,i%2?11:5,.6,i<2?leaf:leather)))
  parts+=rect(188,0,68,14,blue,1)+rect(189,1,66,11,blue,2)+tabs+badge(0,172,steel)+badge(16,172,steel)+
    badge(0,188,teal)+badge(16,188,leather)+at(0,204,shape(teal,2,'M0 0H8L12 4V16H0Z'))+
    at(0,220,shape(teal,2,oct(52,16,2),.75))+diamond(7,212,.45,leaf)+diamond(46,228,.55,leather)+
    diamond(165,25,1,steel)+repeat(7,i=>diamond(56+(i*7)%20,78+(i%3)*2.8,.24,paper))
  const wrench=m=>paint(m,[[3,'M1 13L8 6 9 2 13 1 11 4 12 5 15 3 14 7 10 8 4 15 1 15Z',.8],
    [5,'M3 13L10 6 9 8Z']])
  for(const [y,m] of [[14,steel],[30,brass]]){
    parts+=at(188,y,wrench(m))+at(204,y,paint(m,[
      [2,'M1 5L8 2 15 5V12L8 15 1 12Z',.8],[5,'M1 5L8 2 15 5 8 9Z'],[4,'M2 7L8 10 14 7V9L8 12 2 9Z']
    ])+diamond(6.5,3,.3,y===14?steel:leather))
  }
  save('guide_book_gadgets',parts)
  return result
}

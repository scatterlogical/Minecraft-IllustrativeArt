// Shared fittings, joinery, lacquer colours and inventory controls.
module.exports=kit=>{
  const {group:g,paint:p,pin,steel,brass,leather,teal,grey,wood,alpha}=kit
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const at=(x,y,art,s=1,r=0)=>g('translate('+x+' '+y+') rotate('+r+') scale('+s+')',art)
  const mirror=(w,art)=>g('translate('+w+' 0) scale(-1 1)',art)
  const rot=(d,art,x=64,y=x)=>g('rotate('+d+' '+x+' '+y+')',art)
  const ramp=hex=>{
    const rgb=hex.match(/../g).map(x=>parseInt(x,16))
    return [[30,22,39],[42,26,42],[63,39,54],[0,0,0],[255,232,178],[255,252,230]].map((t,i)=>
      rgb.map((v,c)=>Math.round(v+(t[c]-v)*[.84,.57,.28,0,.37,.72][i]).toString(16).padStart(2,'0')).join(''))
  }
  const timber={oak:'ae753e',spruce:'7e4d30',birch:'ddbd7c',acacia:'d36036',dark_oak:'593233',bamboo:'d8ae40',
    cherry:'eea49b',jungle:'b97851',mangrove:'993d40',warped:'16807f',crimson:'993957'}
  const metals={basic:timber.oak,wood:timber.oak,copper:'d47245',iron:'afb8bc',gold:'efa325',diamond:'39ced3',
    netherite:'564961'}
  const path=(m,i,d,r)=>p(m,[[i,d,r]])
  const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z'
  const fill=(m,i,x=0,y=0,w=128,h=w)=>path(m,i,box(x,y,w,h))
  const cut=(w,h,t)=>'M0 '+t+'L'+t+' 0H'+(w-t)+'L'+w+' '+t+'V'+(h-t)+'L'+(w-t)+' '+h+'H'+t+'L0 '+(h-t)+'Z'
  function plate(m,x,y,w,h,t=4,reverse=false){
    if(kit.joinery)return kit.joinery.plate(m,x,y,w,h,t,reverse)
    const bright=reverse?1:4,dark=reverse?4:1
    const face=path(m,0,cut(w,h,t))+at(t*.35,t*.35,path(m,reverse?2:3,cut(w-t*.7,h-t*.7,t*.9)))
    const glint=path(m,bright,'M.5 '+(t+.4)+'L'+t+' .5H'+(w-t)+'L'+(w-2*t)+' '+t+'H'+(t*1.38)+
      'L'+t+' '+(t*1.5)+'V'+(h-2*t)+'L.5 '+(h-t)+'Z')
    const shade=path(m,dark,'M0 '+t+'L'+t+' 0H'+(w-t)+'L'+(w-t*2)+' '+t+'H'+t+'V'+(h-t*2)+'L0 '+(h-t)+'Z')
    return at(x,y,face+at(.15,.15,glint)+at(w-.4,h-.4,shade,1,180))
  }
  function ring(m,x=64,y=64,size=1){
    return at(x,y,p(m,[
      [2,'M-33 -14L-14 -33 14 -33 33 -14 33 14 14 33 -14 33 -33 14Z',4],
      [4,'M-31 -13L-13 -31H13L27 -17 7 -22 -14 -18 -30 6Z'],
      [5,'M-26 -16L-13 -30H5L-10 -27Z'],[1,'M-24 21L7 23 31 -6 31 14 14 31 -13 31Z'],
      [0,'M-22 -10L-10 -22H10L22 -10V10L10 22H-10L-22 10Z']
    ]),size)
  }
  const gem=(m,x,y,size=1)=>at(x,y,p(m,[
    [3,'M0 -19L18 -3 13 10 0 19 -16 8 -18 -6Z',2],[1,'M0 17L3 2 16 -3 12 9Z'],
    [4,'M-16 -5L0 -17 2 2Z'],[5,'M-14 -6L0 -16 -6 -6Z'],[2,'M-16 -4L2 3 0 16 -13 7Z']
  ]),size)
  const gear=(m,x,y,s=1)=>at(x,y,repeat(8,i=>rot(i*45,path(m,3,'M-8 -25L-6 -43H6L8 -25Z',3),0))+
    ring(m,0,0)+ring(steel,0,0,.57)+gem(m,0,0,.42),s)
  const four=art=>repeat(4,i=>rot(90*i,art))
  // Grain and knots are local to each board. The bevel always faces the light.
  function board(m,x,y,w,h,i=0){
    if(kit.joinery)return kit.joinery.board(m,x,y,w,h,i)
    const shade=[3,2,3,3,2,3,2][i%7]
    let marks=p(m,[
      [1,'M0 22L21 20 52 22 38 24 71 26 8 25Z M64 10L98 5 93 8Z'],
      [4,'M3 3H95L72 6 44 4 35 9 40 5 4 7Z M36 18L64 14 51 18Z'],
      [2,'M7 14L30 10 42 13 28 12Z M72 20L93 14 98 16 91 16Z']
    ])
    if(i%4===1)marks+=p(m,[[1,'M9 18L21 11 31 12 39 16 29 20Z'],[3,'M16 17L22 13 30 14 35 16Z']])
    const mark=g('scale('+w/100+' '+h/30+')',i%2?mirror(100,marks):marks)
    return at(x,y,fill(m,0,0,0,w,h)+fill(m,shade,.65,.65,w-1.3,h-1.3)+mark+
      path(m,1,'M1 '+(h-1)+'L'+(w-2)+' '+(h-3)+'V'+(h-1)+'Z'))
  }
  const boards=(m,num=5)=>repeat(num,i=>board(m,0,i*128/num,128,128/num,i))
  const arrow=(m,x,y,s=1,angle=0)=>at(x,y,p(m,[
    [3,'M-24 -7H2L0 -20 26 0 0 21 2 7H-24L-20 0Z',3],[5,'M-21 -5H6L3 -14 19 -2 8 -6 9 -2H-18Z'],
    [1,'M-19 3H10L19 1 4 15 6 5H-21Z']
  ]),s,angle)
  const paper='261e2c 594344 8b745b c2aa8a e7dbbf fff7dd'.split(' ')
  const panel=(w,h)=>path(steel,0,cut(w,h,4))+at(1,1,path(teal,2,cut(w-2,h-2,3)))+
    at(2,2,path(steel,0,cut(w-4,h-4,2)))+at(3,3,path(paper,4,cut(w-6,h-6,2)))+
    fill(paper,5,6,3,w-12,1)+repeat(4,i=>pin(i%2?w-3.2:3.2,i>1?h-3.2:3.2,.24))
  const slot=(x,y,w=18,h=w,m=steel)=>at(x,y,fill(paper,5,0,0,w,h)+plate(m,0,0,w-.5,h-.5,1.1,true))
  const grid=(x,y,w,h)=>repeat(w*h,i=>slot(x+18*(i%w),y+18*Math.floor(i/w)))
  const inventory=(x,y)=>grid(x,y,9,3)+grid(x,y+58,9,1)
  const tile=(body,w=128,h=w,scale=1)=>({body,w,h,scale})
  return {...kit,at,mirror,rot,repeat,ramp,timber,metals,path,box,fill,cut,plate,ring,gem,gear,four,board,boards,
    arrow,paper,panel,slot,grid,inventory,tile}
}

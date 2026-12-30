module.exports=f=>{
  const {plate,path,fill,tile,at,repeat,arrow,rot,pin,panel,grid,slot,inventory,steel,brass,leaf,wood,
    leather,teal,paper,neutral,group,stroke}=f
  const out={}
  const screen=(key,art,w,h,scale=4)=>out[key]=tile(art,w,h,scale)
  screen('chiseling_background',at(9,0,panel(84,18))+at(42,144,panel(176,99))+at(0,12,panel(260,139))+
    fill(paper,4,46,143,168,16)+inventory(49,160)+slot(8,33,122,112,paper)+slot(131,33,14,112)+
    slot(154,19,70,71,paper)+slot(225,19,23,71)+slot(180,107,26)+slot(208,97,16,45)+slot(227,110,19,20),260,243)
  screen('jei_category_background',fill(paper,4,0,0,174,72)+slot(0,27)+grid(48,0,7,4)+arrow(steel,33,36,.46),256,256)
  screen('jei_box_background',slot(0,0,162,72),162,72)
  for(const k of ['jei','rei'])screen(k+'_scrollbar_background',slot(0,0,14,72),14,72)
  screen('checkmark',path(leaf,4,'M.6 7L3 4 7 9 15 1 16 4 7 14Z',1),17,15)
  screen('focussed_slot',path(brass,4,'M0 0H18V18H0Z M2 2H16V16H2Z'),18,18)
  screen('filter_marker',path(brass,4,'M0 1.5L1 1 1.5 0 2 1 3 1.5 2 2 1.5 3 1 2Z'),3,3,8)
  screen('curved_arrow',path(steel,3,'M1 1L11 2 14 10 19 9 13 19 3 12 9 11 7 6 2 5Z',1.1),20,20)
  for(const [key,w,h,n] of [['buttons',20,22,5],['filter_buttons',12,12,3],['grey_buttons',19,21,3],
    ['small_grey_buttons',12,13,3],['scroller',12,15,3]]){
    screen(key,repeat(n,i=>at(0,h*i,
      plate((key==='buttons'?[brass,wood,teal,leather,leather]:[steel,teal,paper])[i],0,0,w,h,1.4,i===1)+
      (key==='scroller'?repeat(4,j=>fill(steel,1,2,3+j*2.5,8,1)):
        key==='filter_buttons'?arrow(steel,6,6,.16,90):''))),w,n*h)
  }
  screen('rotation_icon',repeat(4,i=>at(8.5+17*(i%2),8.5+17*Math.floor(i/2),repeat(2,j=>rot(j*180,
    path(i>1?brass:steel,4,'M-8 1L-6 -4 0 -7 5 -4 7 -6 7 0 1 -1 3 -2 -1 -4 -5 -1Z',.8),0))+
    (i%2?stroke('M-6 6L6 -6',leather[3],2.5):''))),34,34)
  function lattice(cols,rows,width=1,slab=false,stairs=false){
    const h=slab?.5:1
    const bar=(u,v,x,y,m)=>{
      const a='M'+u+' '+v+'L'+x+' '+y
      return stroke(a,m[0],.16)+stroke(a,m[3],.1)+stroke(a,m[5],.027)
    }
    const segment=(x,y,w,z)=>at(x-y*.72,x*.4+y*.4,
      bar(0,0,w,w*.4,brass)+bar(w,w*.4,w-.72,.4*w+.4,wood)+bar(-.72,.4,w-.72,.4*w+.4,brass)+
      bar(0,0,-.72,.4,brass)+bar(-.72,.4,-.72,z+.4,wood)+bar(w,w*.4,w,w*.4+z,wood)+
      bar(w-.72,.4*w+.4,w-.72,.4*w+.4+z,wood)+bar(-.72,z+.4,w-.72,.4*w+.4+z,wood)+
      bar(w-.72,.4*w+.4+z,w,w*.4+z,wood))
    const w=width*cols+.72,height=.4*w+.112+h*rows
    const s=108/Math.max(w,height)
    const cells=repeat(rows,j=>at(0,j*h,repeat(cols,i=>segment(i*width,0,width,h))))
    return at(64-s*(w/2-.72),64-s*height*.5,cells+(stairs?at(0,-.32,segment(0,0,.55,.4)):''),s)
  }
  for(const [x,y] of [[1,1],[3,1],[3,3]]){
    const k='icon_'+x+'x'+y,s=lattice(x,y)
    out[k]=tile(s)
    out[k+'_grey']=tile(neutral(s))
  }
  out.icon_connecting_true=tile(lattice(1,1,2))
  out.icon_connecting_false=tile(lattice(2,1))
  out.icon_slab=tile(lattice(1,1,1,true))
  out.icon_stairs=tile(lattice(1,1,1,true,true))
  return out
}

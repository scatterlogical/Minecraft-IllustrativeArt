'use strict';
// Named drawing primitives only. Packs choose the material and composition for each face.
// base supplies palette inks and SVG paths. forge supplies hand-drawn symbols and frame clips.
const {toolkit,bind}=require('./components.cjs');
const {paint,group:g,stroke,clip,alpha,place,steel,brass,wood,teal,leaf,leather,amber,violet,grey}=
  require('../../Workshop/base.cjs');
const {group,at,plate,pin,gem,boards,board,gear,ramp,fill}=toolkit({});
const p=paint;
const placeInk=(x,y,art,s=1,r=0)=>g('translate('+x+' '+y+') rotate('+r+') scale('+s+')',art);
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const mirror=(w,art)=>g('translate('+w+' 0) scale(-1 1)',art)
const rot=(d,art,x=64,y=x)=>g('rotate('+d+' '+x+' '+y+')',art)
const timber={oak:'ae753e',spruce:'7e4d30',birch:'ddbd7c',acacia:'d36036',dark_oak:'593233',bamboo:'d8ae40',
  cherry:'eea49b',jungle:'b97851',mangrove:'993d40',warped:'16807f',crimson:'993957'}
const path=(m,i,d,r)=>p(m,[[i,d,r]])
function ring(m,x=64,y=64,size=1){
  return placeInk(x,y,p(m,[
    [2,'M-33 -14L-14 -33 14 -33 33 -14 33 14 14 33 -14 33 -33 14Z',4],
    [4,'M-31 -13L-13 -31H13L27 -17 7 -22 -14 -18 -30 6Z'],
    [5,'M-26 -16L-13 -30H5L-10 -27Z'],[1,'M-24 21L7 23 31 -6 31 14 14 31 -13 31Z'],
    [0,'M-22 -10L-10 -22H10L22 -10V10L10 22H-10L-22 10Z']
  ]),size)
}
const four=art=>repeat(4,i=>rot(90*i,art))
const arrow=(m,x,y,s=1,angle=0)=>placeInk(x,y,p(m,[
  [3,'M-24 -7H2L0 -20 26 0 0 21 2 7H-24L-20 0Z',3],[5,'M-21 -5H6L3 -14 19 -2 8 -6 9 -2H-18Z'],
  [1,'M-19 3H10L19 1 4 15 6 5H-21Z']
]),s,angle)
const paper='261e2c 594344 8b745b c2aa8a e7dbbf fff7dd'.split(' ')
const {c,spin,heart,mark,slab,vent,glass,clearGlass,pulse,eye,flange,frame,fire,rod}=
  require('../../Workshop/forge.cjs')({
    paint,at,rot,group,repeat,fill,path,plate,ring,gear,gem,pin,arrow,four,boards,place,alpha,
    ramp,steel,brass,wood,teal,leaf,leather,amber,violet,grey,paper,clip
  });
const cushion=(m,sides='tbrl')=>{
 const seam=plate(m,0,2,128,7,2)+repeat(10,i=>fill(m,5,4+i*13,4,7,2))
 const piping=['t','r','b','l'].map((side,i)=>sides.includes(side)?rot(i*90,seam):'').join('')
 return fill(m,3)+paint(m,[
  [4,'M7 57L7 8H117L81 16 26 21Z M9 101L33 83 10 107Z'],
  [2,'M24 119L83 110 107 97 120 28 122 121Z M64 78L94 94 72 72Z'],
  [1,'M43 51L69 60 57 67Z M77 55L68 68 84 79 65 71Z']
 ])+piping+plate(m,57,57,14,14,6,true)+pin(64,64,.64)
}
const dyes={light_blue:'50bbed',light_gray:'afb3ac',white:'eeeade',black:'2c2738',gray:'656573',
 cyan:'148998',red:'b63236',orange:'ea7626',yellow:'efbc32',green:'557a37',lime:'89c643',blue:'3c50ab',
 pink:'ef8bad',magenta:'c84cb7',purple:'8239b9',brown:'7e513b'}
const rock={cobbled_deepslate:'555663',mossy_cobblestone:'748064',dark_prismarine:'327267',blackstone:'453d50',
 cobblestone:'888891',andesite:'85858a',diorite:'c5c3c1',deepslate:'525261',granite:'aa7063',tuff:'666960',
 red_sandstone:'bd622b',sandstone:'e2c58e',stone_bricks:'888890',brick:'ac5d4a',mud_brick:'886650',
 calcite:'d6d4cd',quartz:'f1e6db',dripstone:'917162',smooth_stone:'a7a2a3',dirt:'95674c',gravel:'91838a',
 podzol:'74462c',red_sand:'d56b2b',sand:'eacd8d',mossy_stone:'7f8a71',stone:'88838a'}
function match(swatches,key){
 const words='_'+key.replaceAll('/','_')+'_'
 return Object.keys(swatches).sort((a,b)=>b.length-a.length).find(k=>words.includes('_'+k+'_'))
}
function color(swatches,key){
 const id=match(swatches,key)
 if(!id)throw Error('No swatch for '+key)
 return ramp(swatches[id])
}
const stone=(m,index=0)=>paint(m,[
 [index%3===0?2:3,'M0 8L6 1 84 0 100 9 99 51 93 60 11 60 0 52Z',2],
 [4,'M2 10L8 3 82 2 63 6 13 7 3 26Z'],[1,'M5 51L15 55 74 55 95 43 97 50 91 58 13 58Z'],
 [2,'M82 9L95 13 93 42 83 36 61 45Z'],[5,'M8 6L30 4 14 9Z'],
 [1,index%2?'M14 36L29 32 20 38Z M31 39L36 38 34 41Z':'M48 8L52 19 63 25 50 21Z']
])
const ashlar=(m,x,y,w,h,i=0)=>at(x,y,group('scale('+w/100+' '+h/60+')',stone(m,i)))
const repeatGrid=(cols,rows,fn)=>repeat(cols*rows,i=>at(i%cols*128/cols,Math.floor(i/cols)*128/rows,fn(i)))
const pave=(m,pattern)=>{
 const cut=(x,y,w,h,i)=>ashlar(m,x,y,w,h,i)
 const quad=fn=>repeatGrid(2,2,fn)
 const hex=paint(m,[[3,'M-20 0L-10 -16H10L20 0 10 16H-10Z',2],
  [4,'M-17 0L-9 -14H8L-5 -10Z'],[1,'M-8 14L7 9 16 0 9 14Z']])
 const styles={
  basket_weave_paving:()=>quad(i=>rot(i===0||i===3?0:90,cut(0,0,64,32,i)+cut(0,32,64,32,i+1),32)),
  clover_paving:()=>quad(i=>repeat(4,j=>rot(90*j,plate(m,18,0,28,31,10),32))+gem(m,32,32,.63)),
  crystal_floor:()=>quad(i=>plate(m,0,0,64,64,8)+gem(m,32,32,1.47)),
  diamond_paving:()=>repeatGrid(4,4,i=>rot(45,plate(m,-11,-11,22,22,2),0)+rot(45,plate(m,5,5,22,22,2),16))+
   repeat(5,i=>rot(45,plate(m,117,32*i-11,22,22,2),128,32*i)+rot(45,plate(m,32*i-11,117,22,22,2),32*i,128)),
  dumble_paving:()=>quad(i=>plate(m,0,0,64,21,4)+plate(m,15,13,34,38,6)+plate(m,0,43,64,21,4)+
   plate(m,0,21,15,22,3)+plate(m,49,21,15,22,3)),
  flagstone:()=>cut(0,0,72,49,2)+cut(72,0,56,32,3)+cut(72,32,56,48,1)+cut(0,49,44,79,3)+
   cut(44,49,28,31,4)+cut(44,80,84,48,2),
  honeycomb_paving:()=>repeat(5,col=>repeat(5,row=>at(32*col,32*row-(col%2)*16,group('scale(1.066667 1)',hex)))),
  windmill_weave:()=>quad(i=>repeat(4,j=>rot(90*j,cut(0,0,44,20,i+j),32))+plate(m,20,20,24,24,4))
 }
 return fill(m,0)+styles[pattern]()
}

// Shared running bond, square paving and timber supersede the small relief pattern library.
module.exports=bind({
  paint,group,stroke,clip,alpha,place,repeat,at,rot,mirror,plate,pin,gem,boards,board,ramp,fill,timber,
  gear,path,ring,four,arrow,c,spin,heart,mark,slab,vent,glass,clearGlass,pulse,eye,flange,frame,fire,rod,
  cushion,dyes,rock,match,color,repeatGrid,pave
});

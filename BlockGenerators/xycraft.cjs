'use strict';
// XyCraft Core 0.7.53. The loader assembles each face from four quadrant samples.
// In Adjacency.of, the first boolean is the UP/DOWN neighbour. A "horizontal"
// connection in this loader removes the north and south lips of the sprite.
const states=[
  [false,false,false,false], [true,true,true,true], [true,false,true,false],
  [false,true,false,true], [true,true,true,true]
];
const kivi='28272c';
module.exports=function xycraft({use,tile,sheet}) {
  const {turn,move,group,random,rectangle:r,polygon:p,shade,bevel,facets,octagon,wrap}=use('core');
  const {regular,path,compose,fill,tau}=use('surface');
  const {outline,disk,bolt,tube,strap,corners}=use('hardware');
  const {carving,carved}=use('ribbon');
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const scale=(x,y,body)=>group('scale('+x+' '+y+')',body);
  const place=(x,y,w,h,body)=>move(x,y,scale(w/128,h/128,body));
  const isolate=(body,mask)=>compose({body,mask});
  const hole=(body,mask)=>compose({body,mask,reverse:true});
  const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
  const clip=(body,...regions)=>isolate(body,regions.map(q=>typeof q==='string'?q:box(...q)).join(' '));
  const gloss=(x,y,w,h,a=0.21,c='fffdf8')=>p([[x,y+h],[x+w*0.72,y],[x+w,y],[x+w*0.29,y+h]],c,a);
  const gleam=(shift,width,alpha,c='fffdf8')=>repeat(3,i=>{
    const x=shift+(i-1)*128;
    return p([[x,128],[x+128,0],[x+128+width,0],[x+width,128]],c,alpha);
  });
  const plate=(x,y,w,h,c,lip=4,depth=27)=>bevel(x,y,w,h,Math.min(w/3,h/3,lip*1.6),
    Math.min(w/3,h/3,lip),c,depth);
  const joint=(state,trim,width,accent=shade(trim,38),depth=22)=>use('connected')({
    joins:states[state],diagonals:Array(4).fill(state!==4),trim,width,depth,accent
  });
  const host=(material)=>material==='kivi'?tile('stone',{color:kivi,depth:11}):tile(material);
  const bond=(color,options={})=>use('masonry')({color,mortar:shade(color,-42),bounded:true,
    rows:2,columns:1,joint:5,edge:7,corner:7,depth:24,variation:12,...options});
  function atlas(body,size=128) {
    return {body:size===128?body:scale(size/128,size/128,body),w:size,h:size};
  }
  function matrix(single,face,sizes=[128,256]) {
    if(single)return atlas(face(0),sizes[0]);
    const cells=sheet([[face(1),face(2)],[face(3),face(4)]]);
    const dim=sizes[1];
    return {body:dim===256?cells.body:scale(dim/256,dim/256,cells.body),w:dim,h:dim};
  }
  function glass(state,trim,width,accent,options={}) {
    const {color='b2d3dc',alpha=0,limit=255,clear=false,stained=false}=options;
    const reflection=clear?'':stained?gleam(12,25,0.37)+gleam(47,10,0.26):
      gloss(24,23,27,25,0.91)+gloss(40,25,13,11,0.86)+gloss(82,82,18,19,0.86);
    const edge=joint(state,trim,width,accent);
    return r(0,0,128,128,color,alpha/255)+compose({body:reflection+edge,opacity:(limit-alpha)/(255-alpha)});
  }
  // The metal or stone inlay sits above a separately tinted fullbright cloud.
  function inlay(state,host,trim,width=11) {
    const inset=width+6;
    const bounds=states[state].map(v=>v?0:inset);
    const [n,e,s,w]=bounds;
    let body=clip(host,[w,n,128-e-w,128-s-n]);
    if(state===4)body=hole(body,repeat(4,i=>box(i%2?128-inset:0,i<2?0:128-inset,inset,inset)));
    return body+joint(state,trim,width);
  }
  function cutCrystals(body,sites,seed,lip) {
    const {ring}=carving(seed,0.83);
    let mask='';
    for(const [x,y,radius] of sites) {
      const points=ring(x,y,radius,6);
      const outer=points.map(([a,b])=>[x+(a-x)*1.17,y+(b-y)*1.21]);
      body+=facets(outer,points,lip,-31);
      mask+=outline(points);
    }
    return hole(body,mask);
  }
  return {use,tile,sheet,kivi,host,bond,atlas,matrix,glass,inlay,joint,cutCrystals,turn,move,group,random,r,p,
    shade,bevel,facets,octagon,wrap,regular,path,compose,fill,tau,outline,disk,bolt,tube,strap,corners,carving,
    carved,repeat,scale,place,hole,box,clip,gloss,gleam,plate};
};

'use strict';
const entries=[];
function add(name,draw,alpha='opaque') {
  entries.push({key:'blocks/'+name,alpha,composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx),body=draw(k);
    return typeof body==='string'?k.atlas(body):body;
  }});
}
const wood='624029',gold='eebc5a',pearl='ffefd1',dark='251924',ice='48e7ef';
function book(k,x,y,w,h,c,mark=0) {
  const trim=k.shade(c,53);
  return k.move(x,y-h,k.r(.11,.14,w,h,dark,.56)+k.panel(0,0,w,h,c,.14)+
    k.r(.16,.27,.12,h-.54,trim,.69)+k.r(.09,.59,w-.18,.18,mark?gold:trim)+
    k.r(.1,h-.77,w-.2,.19,mark?gold:trim)+
    (mark?k.star(w*.54,h*.48,Math.min(.52,w*.34),mark===2?ice:gold,4):''));
}
function ornament(k,theme,c,phase) {
  const {disk,bauble,p,repeat,pen,star,shade}=k;
  switch(theme) {
    case 'honey':return repeat(3,i=>disk(1.37+i*1.53,3.8-i%2*1.46,1.19,'84421f',6)+
      disk(1.37+i*1.53,3.8-i%2*1.46,.95,'ffbd2d',6)+bauble(1.37+i*1.53,3.8-i%2*1.46,.64,'ffe450'));
    case 'melon':return p([[.4,1],[5.5,1.3],[5.1,4],[2.3,5.5],[.7,4]],'427827')+
      p([[.44,1],[5.4,1.3],[4.4,3.65],[2.45,4.45],[1.33,3.13]],'dd4839')+
      repeat(3,i=>disk(1.7+1.14*i,2.15+i%2*.73,.22,dark,5));
    case 'eye':return p([[.18,3],[2,1.1],[4,1.38],[5.9,3],[4.1,4.36],[1.67,4.52]],pearl)+
      bauble(3,2.89,1.56,c)+disk(3,2.9,.64,dark,7)+disk(2.66,2.53,.24,'ffffff');
    case 'fire':{
      const a=Math.sin(k.tau*phase/7);
      return p([[1,4.2],[.59,2.3],[1.81,3],[2.8+a,.26],[4,2.38],[5.2,1.7],[4.86,4.2],[3.1,5.6]],c)+
        p([[1.46,4],[2.3,3.42],[2.9+.5*a,1.5],[3.5,3.2],[4.5,2.95],[4.1,4.6],[3,5.1]],pearl)+
        star(1.1,1.43+.63*a,.38,gold,4);
    }
    case 'shards':return repeat(3,i=>k.spin((i-1)*26,3,5,k.move(2.26,.56+i%2*.7,
      p([[0,1.6],[.58,0],[1.5,1.2],[1.32,4.67],[.12,4.37]],shade(c,-27))+
      p([[0,1.6],[.58,0],[.72,1.68],[.52,4.36],[.12,4.37]],shade(c,58)))));
    case 'echo':return p([[.21,5.2],[1.56,3.66],[1.2,2.52],[2.85,.34],[2.64,2.55],[3.22,3.62],
      [4.54,2.16],[5.63,1.85],[4.77,4.53],[2.74,5.35]],shade(c,-53))+
      pen('M.55 5.1L2 3.65 1.7 2.42 2.7 .65M2.96 5L4.45 4.18 5.15 2.4',c,.43)+
      star(3.72,2.16,.75,pearl,4);
    case 'drake':return p([[.4,.38],[2.48,1.74],[3.62,1.9],[5.55,.42],[5.05,3.87],[3.4,5.44],[1.4,4.89]],'231a32')+
      pen('M1.1 2.7l1.5 .52M3.45 3.2l1.57 -.57',c,.57)+disk(3.13,4.45,.56,'493c50',6);
    case 'shell':return bauble(3,3,2.41,c)+pen('M1.4 3.7L3 4.33 4.52 3.17 3.1 1.76 2.14 2.7 3 3.25',
      pearl,.45);
    case 'star':return star(3,3,2.77,c,5,-.14)+bauble(3,3,1.12,pearl,true);
    case 'gem':return bauble(3,3,2.32,c,true);
    default:return repeat(3,i=>k.move(0,4.46-i*1.52,k.r(.24,0,5.4,1.39,i===1?c:shade(c,-42))+
      k.r(.66,.24,4.76,.85,pearl)+k.r(1.53,.22,.48,1.16,c)));
  }
}
function shelf(k,config,variant=0,phase=0) {
  const [frame,colors,theme,gem]=config,palette=colors.split(' ');
  const {r,move,repeat,shade,panel}=k;
  let body=k.fill(shade(frame,-41));
  for(const row of [0,1]) {
    const y=7.42+row*7.43;
    const double=config.length===5;
    const left=(row+variant)%2===0,decorated=double||row===(variant===1?0:1)||['shards','honey'].includes(theme);
    const start=decorated&&left?6.62:1,end=decorated&&!left?9.32:14.98;
    if(decorated)body+=move(left?.84:9.23,y-5.95,
      ornament(k,row&&double?config[4]:theme,row&&double?gold:gem,phase+row));
    const count=decorated?4:6,step=(end-start)/count;
    for(let i=0;i<count;i++) {
      const index=(i+variant*3+row*2)%palette.length;
      const height=4.1+((i*7+variant*5+row*3)%10)*.19;
      const x=start+i*step;
      const lean=i===count-1&&variant!==2;
      body+=k.spin(lean?12:0,x,y,book(k,x,y,step-(lean?1:.14),height,palette[index],i%3===1?1:0));
    }
  }
  body+=repeat(3,i=>panel(0,i*7.39,16,1.22,frame,.21)+r(.21,.18+7.39*i,15.56,.15,shade(frame,33)))+
    repeat(2,i=>panel(i*15.19,0,.81,16,frame,.15));
  return body;
}
const coastal='286b82 477796 387d60 56868c 4c529e 5ea993',hell='802635 a52e21 661739 48294e ba4735';
const end='cac7ac 988d88 98afb8 72ab95 e5bcdd b5a9d1',deep='134959 204753 107380 173347 16727b';
const families={
  basic_bookshelf:[wood,'36837a 913752 c3874b 557931 544787 de912d','stack','ae5130'],
  beeshelf:['935826','f4b737 c18126 d89635 efcb56','honey',gold],
  crystal_seashelf:['397467',coastal,'star','ffdf84'],
  deepshelf:['3d3843',deep,'shards','16a5b7'],
  draconic_endshelf:['a99e64',end,'drake','f788ff'],
  echoing_deepshelf:['3d3843',deep,'echo','d0deb0'],
  echoing_sculkshelf:['12383b',deep,'echo',ice],
  endshelf:['a99e64',end,'stack','7f9789'],
  geode_shelf:['716774','a177d2 d3baff 7863a4 b37ccd','shards','bd8cf4'],
  glowing_hellshelf:['651f28',hell,'fire','ffac38'],
  heart_seashelf:['397467',coastal,'gem','2ed9fe'],
  hellshelf:['651f28',hell,'stack','b13432'],
  melonshelf:['708128','a93d2c b72125 d65435 a83129','melon','bf2527'],
  pearl_endshelf:['a99e64',end,'gem','168c79'],
  seashelf:['397467',coastal,'shell','e2bc67'],
  soul_touched_deepshelf:['3d3843',deep,'fire','22dbe1'],
  soul_touched_sculkshelf:['12383b',deep,'fire','25f9c7'],
  stoneshelf:['77594d','82746a 938986 a89485 998a81','stack','736763']
};
for(const [name,config] of Object.entries(families))for(let i=0;i<3;i++)
  add(name+(i?'_'+(i+1):''),k=>shelf(k,config,i));
add('blazing_hellshelf',k=>k.animate(7,{interpolate:true,frametime:3,frames:[0,1,2,3,4,5,6]},
  i=>shelf(k,['651f28',hell,'fire','ff6423','fire'],1,i+2)));
function slotModels(state) {
  const result={};
  for(let i=0;i<6;i++) {
    const x=[0,5,11][i%3],right=[5,11,16][i%3],y=i<3?0:8;
    const key=state+'_slot_'+(i<3?'top':'bottom')+'_'+['left','mid','right'][i%3];
    const north={uv:[x,y,right,y+8],texture:'#texture',cullface:'north'};
    result['filtering_shelf/'+key]={textures:{texture:'apothic_enchanting:blocks/filtering_shelf/'+state},
      elements:[{from:[16-right,8-y,0],to:[16-x,16-y,1],faces:{north}}]};
  }
  return result;
}
for(const state of ['empty','occupied'])add('filtering_shelf/'+state,k=>{
  let body=k.fill('0b1429');
  for(let i=0;i<6;i++) {
    const x=[0,5,11][i%3],right=[5,11,16][i%3],y=i<3?0:8;
    body+=k.panel(x+.14,y+.68,right-x-.28,6.63,'19253d',.48);
    if(state==='occupied')body+=book(k,x+1.12,y+7,right-x-2.2,5.68,
      ['70509e','407c9e','bc6339','30886f','9c4069','618355'][i],2);
  }
  body+=k.repeat(3,i=>k.panel(0,[0,7.4,15][i],16,i===1?1.2:1,'35617b',.17));
  return {...k.atlas(body),models:slotModels(state)};
});
function boards(k,color,angle=0) {
  return k.tile('timber',{color,angle,seed:76,boards:4,depth:17,grain:1});
}
add('filtering_shelf/top',k=>boards(k,wood));
add('filtering_shelf/side',k=>k.fill('20191a')+
  k.tile('storage',{container:'bottom',color:wood}));
add('base_shelf',k=>boards(k,wood));
add('sculkshelf_top',k=>boards(k,'462f2a')+
  k.move(.36,9,ornament(k,'echo','115962',0))+k.move(8,1,ornament(k,'echo','1a7778',0)));
for(const [name,frame,theme,color] of [['sight','204a54','eye','cc7c27'],
  ['sightshelf_t2','76507c','eye','d48629'],['treasure_shelf','ae712a','gem','37e0d5']]) {
  const trim=k=>k.repeat(4,i=>k.spin(90*i,8,8,k.bauble(.88,.88,.85,color)));
  add(name+'_top',k=>boards(k,wood)+trim(k));
  add(name+(name==='sightshelf_t2'?'':'_side'),k=>shelf(k,[frame,coastal,theme,color,
    name==='treasure_shelf'?'star':'shards'],1)+trim(k));
}
for(const [i,name] of ['rectifier','rectifier_t2','rectifier_t3'].entries()) {
  const c=['cbb276','577591','8867b4'][i];
  add(name,k=>k.stone('262032',13)+k.repeat(4,j=>k.spin(j*90,8,8,
    k.pen('M0 8L3 8 4 5 8 3',c,1.27)+k.bauble(3.85,4.9,1.04,gold)))+k.bauble(8,8,3.5,c,true));
}
add('rectifier_t2_top',k=>k.stone('322838')+k.move(5,5,ornament(k,'star','b698db')));
for(const rare of [false,true]) {
  const name=rare?'ender_library/':'library/',frame=rare?'53325d':'924b2c',c=rare?ice:gold;
  const palette=rare?'9b5c94 674280 45285a 168f96':'ad3926 7c3625 bc6628 b13835';
  add(name+'top',k=>boards(k,frame,90));
  add(name+'bottom',k=>boards(k,'583423'));
  add(name+'side2',k=>shelf(k,[wood,palette,'stack',frame],1));
  add(name+'side',k=>shelf(k,[wood,palette,'eye',c],2)+k.p([[3,0],[13,0],[9,5],[8,14],[7,14],[6,5]],frame)+
    k.pen('M3 0L6.5 5 8 14 9.5 5 13 0',c,.38)+k.bauble(8,4,1.91,c));
  add(name+'books',k=>{
    const other=rare?'285470':'b33525';
    return k.fill(frame)+k.panel(0,0,6,5,frame,.38)+k.panel(6,0,6,6,other,.34)+
      k.panel(0,5,6,7,other,.31)+k.bauble(2.5,7.6,1.18,c)+k.star(9,3,1.94,c)+
      k.panel(6,6,6,2,frame,.18)+k.r(6,8,6,1,pearl)+k.r(5,10,6,1,pearl)+
      k.panel(0,12,6,2,other,.21)+k.r(6,12,7,2,pearl)+k.panel(0,14,7,2,frame,.19)+
      k.repeat(2,i=>k.r(1+i*3,14,.4,2,c));
  });
}
add('tables/bottom',k=>boards(k,wood));
for(const raven of [false,true]) {
  const key='tables/'+(raven?'raven':'apothic')+'_',edge=raven?gold:'a188f3',cloth=raven?'991326':'680f3a';
  add(key+'top',k=>k.fill('191625')+k.panel(0,0,16,16,cloth,1.2)+
    k.repeat(4,i=>k.spin(i*90,8,8,k.pen('M0 5L2.8 3 5 0',edge,.58)+k.bauble(1.63,1.63,1.64,edge)))+
    k.star(8,8,4.6,k.shade(cloth,12),8,.1));
  add(key+'side',k=>k.crop(boards(k,wood)+k.r(0,4,16,4,'393543')+
    k.p([[4,4],[12,4],[10.7,9],[8,11],[5.28,9]],cloth)+
    k.pen('M4 4L5.28 9 8 11 10.7 9 12 4',edge,.48)+k.bauble(8,10.85,.74,edge),[0,4,16,12]),'cutout');
}
module.exports=entries;

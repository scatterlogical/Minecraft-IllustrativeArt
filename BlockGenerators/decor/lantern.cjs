'use strict';
const {rectangle,polygon,bevel,shade,group,move}=require('../core.cjs');
const {disk}=require('../hardware.cjs');
const timber=require('../timber.cjs');
const {fit}=require('./components.cjs');
const {compose}=require('../surface.cjs');
const steel='3d404d';
const pitch='21202c';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const metal=(x,y,w,h,c=steel)=>bevel(x,y,w,h,1,Math.min(.24,w*.17,h*.17),c,27);
function loop(x,y,w,h) {
  const outline=[[0,.27],[.31,0],[.69,0],[1,.27],[1,.74],[.67,1],[.3,1],[0,.7]];
  const ring=(points,width,c)=>'<polygon points="'+points.map(([u,v])=>[u*w,v*h].join(',')).join(' ')+
    '" fill="none" stroke="#'+c+'" stroke-linejoin="bevel" stroke-width="'+width+'"/>';
  const inner=outline.map(([u,v])=>[.13+u*.74,.13+v*.74]);
  return move(x,y,ring(inner,w*.25,pitch)+ring(inner,w*.16,'626879'));
}
function glow(x,y,w,h,color,pulse) {
  const center=shade(color,43+pulse);
  return group('translate('+x+' '+y+') scale('+w/16+' '+h/16+')',
    rectangle(0,0,16,16,shade(color,pulse-18))+
    polygon([[0,12],[3,3],[7,0],[14,2],[16,8],[13,15],[6,16]],center,.69)+
    polygon([[3,9],[6,2],[10,1],[14,9],[11,14],[5,13]],shade(center,43),.79)+
    polygon([[6,9],[9,3],[9,6],[12,9],[9,13]],'fffedc',.85));
}
function shell(x,y,w,h,tint) {
  return move(x,y,rectangle(0,0,w,h,tint)+rectangle(0,0,.43,h,shade(tint,-24))+
    rectangle(w-.6,0,.6,h,shade(tint,-29))+rectangle(.5,0,.49,h,shade(tint,23)));
}
function lens(x,y,w,h,c) {
  return move(x,y,rectangle(0,0,w,h,c,.55)+rectangle(.23,.5,.31,h*.52,'effbff',.56)+
    polygon([[w-.74,h-.44],[w-.24,h-2.36],[w-.24,h-.44]],'e7ffff',.69));
}
// Atlas coordinates below are in the mod's 16 or 48 unit source grids. The two bowl halves have
// different purposes. The hanging model reads the left half and the standing model reads the right.
function bowl(color,pulse) {
  const flame=(x,y,w,h)=>group('translate('+x+' '+y+') scale('+w/8+' '+h/8+')',
    polygon([[0,8],[.5,5],[3,2],[3.2,0],[5,1.8],[5,4],[7,3],[8,6],[6,8]],shade(color,pulse))+
    polygon([[1,8],[2,5],[4,2],[4,6],[6,4],[6,8]],shade(color,64+pulse))+
    polygon([[2,8],[3,5.8],[4,7],[5,6],[6,8]],'fffbe4'));
  const base=x=>move(x,0,metal(0,13.4,8,1.62)+metal(1,15,6,1,'605a5b')+
    rectangle(.3,13.6,7.4,.3,'9c9888'));
  return metal(2,0,4,.92)+metal(3.4,.7,1.14,5.8)+
    polygon([[.2,13.4],[3.5,5.7],[4.5,5.7],[7.8,13.4],[6.7,13.4],[4,7],[1.3,13.4]],steel)+
    flame(1.5,8-pulse*.04,5,5.6+pulse*.04)+flame(9.3,7-pulse*.07,5.4,6.8+pulse*.07)+base(0)+base(8);
}
function paper(color,tint,pulse,soul) {
  const y=soul?1:0,h=soul?6:9;
  const shadeBody=shell(0,y,8,h,tint)+rectangle(1.2,y,5.6,h,shade(tint,pulse+14),.7)+
    repeat(3,i=>rectangle(0,y+(i+1)*h/4,8,.24,shade(tint,-41)))+
    rectangle(0,y,8,.34,shade(tint,29))+rectangle(0,y+h-.42,8,.42,shade(tint,-29));
  const base=soul?metal(1,0,6,1,tint)+metal(1,7,6,1,tint)+metal(9,0,6,6,tint)+
    loop(10,5,4,3)+disk(4,12,3.4,tint,8,19):
    metal(1,9,6,4,tint)+metal(0,13,8,2,tint)+metal(1,15,6,1,tint)+metal(8,0,8,8,tint);
  return shadeBody+base+metal(8,8,8,8,tint)+glow(11,soul?2:3,2,2,color,pulse)+
    rectangle(8.3,11.7,7.4,.6,shade(tint,-37))+rectangle(11.7,8.3,.6,7.4,shade(tint,-37));
}
function special(name,c) {
  const wide=name.includes('wide'),donut=name.includes('donut');
  const tall=metal(17,16,4,2)+metal(16,18,6,13)+glow(16.55,19,4.9,10.4,c,5)+
    metal(16,31,6,10)+glow(16.7,32,4.6,7,c,4)+metal(16,41,6,6)+
    loop(27,17,3,4)+loop(27,23,3,3)+loop(27,26,3,2);
  if(name.includes('tall'))return tall+loop(23,10,9,4)+metal(17,42,4,4,'696976');
  const x=wide?10:9,y=2,w=wide?12:14,h=wide?7:12;
  const cut=donut?'M14 7H18V10H14Z':'';
  const front=metal(x,y,w,h)+glow(x+.84,y+1.2,w-1.68,h-2.4,c,0)+
    rectangle(x,y,w,.96,'767681')+rectangle(x,y+h-1,w,1,pitch);
  const bottom=wide?'':rectangle(32,12,14,2,steel)+rectangle(32,24,14,2,pitch)+
    rectangle(32,14,2,10,steel)+rectangle(44,14,2,10,steel);
  return metal(10,0,12,1)+metal(11,1,10,1)+
    (donut?compose({body:front,mask:cut,reverse:true}):front)+
    loop(27,1,3,4)+loop(27,5.8,3,2.3)+loop(23,10,9,4)+
    metal(32,0,12,12)+metal(33,1,10,10,'505460')+bottom+
    (donut?tall:'');
}
function lamp(name,{soul=false,specialAtlas=false,tint,frame=0}={}) {
  const c=soul?'20cee0':'ff9227';
  const pulse=[0,17,-13][frame];
  const links=loop(11,1,3,4)+loop(11,5.8,3,2.2)+loop(11,10,3,2.4);
  if(specialAtlas)return group('scale('+128/48+')',special(name,c));
  function model() {
    if(name==='paper_lantern_bottom')return rectangle(0,0,8,16,'46332a')+
      fit(0,0,8,8,timber({color:'71543f',boards:4,depth:19}))+metal(0,8,8,8,'624435');
    if(name.includes('paper'))return paper(c,tint,pulse,soul);
    if(name.includes('iron_bowl'))return bowl(c,pulse);
    if(name.includes('checkered')||name.includes('burning_coal')) {
      const coal=name.includes('burning');
      return links+metal(1,0,4,2)+metal(0,2,6,7)+
        glow(.3,2.4,5.4,6.1,c,pulse)+metal(0,9,6,6)+
        (coal?disk(3,12,2.1,'27222b',6):glow(.8,9.8,4.4,4.4,c,pulse))+
        polygon([[0,3],[.5,2.6],[6,7.8],[6,8.6],[5.6,8.6],[0,3.7]],steel)+
        polygon([[6,3],[5.5,2.6],[0,7.8],[0,8.6],[.4,8.6],[6,3.7]],steel);
    }
    if(name.includes('small'))return lens(0,0,4,14,tint)+metal(0,0,4,.5)+metal(0,12.9,4,1.1)+
      glow(8,1,2,2,c,pulse)+loop(11,0,3,4)+loop(11,7,3,2);
    if(name.includes('wooden_cage'))return rectangle(0,0,8,16,'543e27')+
      fit(0,0,8,16,timber({color:'816044',boards:8,groove:3}))+glow(8,0,6,10,c,pulse)+
      metal(8,0,1,10,'543f2a')+metal(13,0,1,10,'543f2a')+loop(9,11,4,2);
    if(name.includes('tube')||name.includes('ender')||name.includes('wrought')) {
      const iron=name.includes('wrought');
      const metalTone=name.includes('ender')?'66487a':steel;
      const cover=iron?metal(0,0,1,10)+metal(5,0,1,10)+metal(0,1,6,1)+metal(0,8,6,1):
        lens(0,0,6,10,tint||'856a98')+metal(0,0,6,1,metalTone)+metal(0,9,6,1,metalTone);
      return cover+metal(0,10,6,6,metalTone)+metal(1,11,4,4,metalTone)+
        glow(7,3,2,7,name.includes('ender')?'ebcaff':c,pulse);
    }
    throw Error('Unknown Chipped lantern '+name);
  }
  return group('scale(8)',model());
}
module.exports=lamp;

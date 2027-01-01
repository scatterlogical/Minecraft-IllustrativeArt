'use strict';
const {rectangle,polygon,bevel,shade,group,move}=require('../core.cjs');
const {disk}=require('../hardware.cjs');
const timber=require('../timber.cjs');
const {fit}=require('./components.cjs');
const steel='3d404d';
const pitch='21202c';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const metal=(x,y,w,h,c=steel)=>rectangle(x,y,w,h,shade(c,-21))+
  bevel(x,y,w,h,Math.min(0.56,w/3,h/3),Math.min(.24,w*.17,h*.17),c,27);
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
  const edge=soul?'bf38d6':shade(tint,-32);
  const curl=polygon([[1,5],[1.6,3.1],[3.4,2.3],[5.8,3],[6.4,4.8],[5,6.3],[3.4,5.9],[3.1,4.3],
    [4.3,3.7],[5.2,4.6],[4.4,4.3],[4,5.1],[4.9,5.4],[5.4,4.5],[5,3.5],[3.3,3.2],[2.3,4.4],[2.7,6.4]],edge,0.85);
  const tassel=tint==='bc353d'?'f7cf48':tint==='4a7c3f'?'ef8d56':'92c64a';
  const fringe=rectangle(0,13,8,1,shade(tassel,-24))+repeat(6,i=>
    polygon([[0.36+i*1.25,13.4],[1.51+i*1.25,13.4],[0.9+i*1.25,16-(i%3)*0.42]],
      shade(tassel,i%2?18:-9)));
  const base=soul?metal(1,0,6,1,edge)+metal(1,7,6,1,edge)+metal(9,0,6,6,tint)+loop(10,5,4,3)+
    metal(1,10,6,4,tint)+metal(2,14,4,1,edge)+metal(2,9,4,1,edge)+glow(3,11,2,2,color,pulse):
    metal(1,9,6,4,tint)+metal(8,0,8,8,tint)+fringe+curl;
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
  const front=metal(x,y,w,h)+glow(x+.84,y+1.2,w-1.68,h-2.4,c,0)+
    rectangle(x,y,w,.96,'767681')+rectangle(x,y+h-1,w,1,pitch);
  const bottom=wide?'':rectangle(32,12,14,2,steel)+rectangle(32,24,14,2,pitch)+
    rectangle(32,14,2,10,steel)+rectangle(44,14,2,10,steel);
  return metal(10,0,12,1)+metal(11,1,10,1)+
    // The ring opening is geometry. Its inner walls use the middle of the front panel.
    front+
    loop(27,1,3,4)+loop(27,5.8,3,2.3)+loop(23,10,9,4)+
    metal(32,0,12,12)+metal(33,1,10,10,'505460')+bottom+
    (donut?tall:'');
}
function lamp(name,{soul=false,specialAtlas=false,tint,frame=0}={}) {
  const c=soul?'20cee0':'ff9227';
  const pulse=[0,17,-13][frame];
  const links=metal(12,12,4,4)+loop(11,1,3,4)+loop(11,6,3,4)+loop(11,10,3,2);
  if(specialAtlas)return group('scale('+128/48+')',special(name,c));
  function model() {
    if(name==='paper_lantern_bottom')return rectangle(0,0,8,16,'46332a')+
      fit(0,0,8,8,timber({color:'71543f',boards:4,depth:19}))+metal(0,8,8,8,'624435');
    if(name.includes('paper'))return paper(c,tint,pulse,soul);
    if(name.includes('iron_bowl'))return bowl(c,pulse);
    if(name.includes('checkered')||name.includes('burning_coal')) {
      const coal=name.includes('burning');
      const iron=coal?'462932':steel;
      const frame=links+metal(1,0,4,2,iron)+metal(0,2,6,7,iron)+
        glow(.32,2.5,5.36,5.94,c,pulse)+metal(0,9,6,6,iron);
      if(coal)return frame+disk(3,12,2.1,'27222b',6)+
        polygon([[.23,8.8],[.23,6.1],[1.22,7.4],[2.24,6.6],[3.1,7.65],[4.8,6.78],[5.75,7.3],[5.75,8.8]],iron)+
        polygon([[.8,8.1],[1.3,7.6],[2.45,8.1],[2.1,8.4]],'b84b31')+
        polygon([[3.4,8.3],[4.46,7.53],[4.93,7.7],[4.42,8.43]],'9c3828');
      const bars=repeat(3,i=>metal(1.22+1.5*i,2.4,.49,6.2,iron))+
        repeat(3,i=>metal(.16,3.7+1.5*i,5.68,.46,iron));
      return frame+glow(.8,9.8,4.4,4.4,c,pulse)+bars+
        repeat(8,i=>metal((i%2)*3+(Math.floor(i/2)%2?1.78:.29),2.54+Math.floor(i/2)*1.5,.9,1,iron));
    }
    if(name.includes('small'))return metal(0,0,4,2,'728ba2')+metal(0,2,4,4,'879cb5')+
      glow(0,6,4,4,shade(tint,26),pulse)+lens(0,6,4,4,tint)+metal(0,10,4,4,tint)+
      metal(8,1,2,2,'b74b34')+loop(11,0,3,4)+loop(11,7,3,4);
    if(name.includes('wooden_cage'))return rectangle(0,0,8,16,'543e27')+
      fit(0,0,8,16,timber({color:'816044',boards:8,groove:3}))+glow(8,0,6,10,c,pulse)+
      metal(8,0,1,10,'543f2a')+metal(13,0,1,10,'543f2a')+loop(9,11,4,2);
    if(name.includes('tube')||name.includes('ender')||name.includes('wrought')) {
      const iron=name.includes('wrought');
      const metalTone=name.includes('ender')?'775680':iron?'412634':steel;
      const glass=soul?'25dbd7':'ffd249';
      const tube=glow(0,0,6,10,glass,pulse)+metal(0,0,6,.68,shade(glass,-42))+
        metal(0,9.32,6,.68,shade(glass,-54))+metal(0,.68,.46,8.64,shade(glass,-18))+
        metal(5.54,.68,.46,8.64,shade(glass,-33))+
        polygon([[.9,3.7],[.9,2.36],[2.4,.93],[3.43,.93]],'fffef1',.85)+
        polygon([[1,5.1],[1,4.36],[1.82,3.5],[1.65,4.48]],'fffef1',.86);
      const ender=name.includes('ender');
      const cover=ender?metal(0,0,6,1,'805080')+metal(0,9,6,1,'805080')+
        metal(0,1,0.6,8,'925790')+metal(5.4,1,0.6,8,'925790')+
        polygon([[1,4],[1.2,2.5],[2.5,1.6],[1.7,3]],'e7b9ff'):
        iron?metal(0,0,1,10,metalTone)+metal(5,0,1,10,metalTone)+
        metal(0,1,6,1,metalTone)+metal(0,8,6,1,metalTone):tube;
      return cover+metal(0,10,6,6,metalTone)+metal(1,11,4,4,metalTone)+
        glow(7,3,2,7,ender?'ebcaff':c,pulse)+loop(11,1,4,3);
    }
    throw Error('Unknown Chipped lantern '+name);
  }
  return group('scale(8)',model());
}
module.exports=lamp;

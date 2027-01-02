'use strict';
function consoleKit(k) {
  const {r,panel,repeat,move,bolt,gleam}=k;
  function casework(x,y,w,h,c='454651') {
    return r(x,y,w,h,'20212a')+panel(x,y,w,h,c,0.43);
  }
  function vents(x,y,w,n) {
    return repeat(n,i=>panel(x,y+i*1.36,w,0.94,'21222b',0.24,-23));
  }
  function logo(x,y) {
    return move(x,y,panel(0,0,12,12,'25252e',0.65,-21)+
      k.pen('M3.2 2.7V9H7.1M6.1 7.4V4.2L8.94 4.77V7.4','b2bbcd',0.91)+k.gleam(1,1,10,10,0.055));
  }
  function terminal(x,y,w,h) {
    const lines=[0.36,0.74,0.62,0.47,0.81,0.31,0.57];
    return move(x,y,casework(0,0,w,h)+panel(0.8,0.8,w-1.6,h-1.6,'16171c',0.38,-28)+
      k.place(1.3,1.3,w-2.6,h-2.6,k.fill('125444')+
        repeat(7,i=>r(1.13,1.25+2*i,lines[i]*15,0.82,i%3?'5cc683':'bdff97')+
          r(1.53+lines[i]*15,1.25+2*i,1.12,0.82,'7ddd69'))+gleam(0.32,0,12,16,0.14))+
      bolt(w-1.68,h-0.69,0.39,'6fffbc'));
  }
  function drive(x,y,c) {
    return move(x,y,casework(0,0,5,2,'383842')+panel(0.36,0.43,1.72,1.13,'161720',0.24,-19)+
      panel(2.29,0.29,2.3,1.42,c,0.2)+k.gleam(2.53,0.48,1.52,0.87));
  }
  return {casework,terminal,vents,logo,drive};
}
function desktop(k) {
  const {r,repeat,panel,bolt}=k;
  const {casework,terminal,vents,logo,drive}=consoleKit(k);
  const tower=casework(0,0,9,16)+k.place(0.9,5,7.2,7.2,logo(0,0))+vents(1.1,11.41,6.8,3)+
    drive(2,1,'6ddace')+panel(2,3,5,1.35,'272834',0.32)+
    casework(9,0,16,16)+panel(10.31,1.49,13.38,13.12,'262630',0.36,-23)+
    vents(11.31,5,5.22,6)+drive(11.28,2.34,'ffce73')+k.gleam(11,2,12,11,0.06)+
    casework(25,0,16,16)+panel(26.32,1.39,13.36,13.22,'2f3038',0.48,-24)+
    k.gleam(27,2,11.5,11.7,0.06)+casework(41,0,9,16)+vents(42.2,6.3,6.6,6)+
    repeat(3,i=>bolt(43.3+2.19*i,2.4,0.76,['e95a40','afb0b9','b1b6bf'][i]))+
    casework(50,0,9,16)+vents(51,1.4,7,4)+panel(51,7,3.4,7,'1b1c24',0.46,-15)+
    repeat(3,i=>bolt(56.6,8.16+2.32*i,0.86,'8393a9'))+casework(0,16,9,16)+vents(1.2,18,6.6,7);
  const monitor=casework(9,25,22,12)+casework(10,24,20,14)+terminal(10,25,20,12)+
    casework(31,25,20,12)+vents(32.3,26.48,4.2,7)+panel(38,27,6,6,'6d7481',0.49)+
    panel(39.1,28.1,3.8,3.8,'24262f',0.42,-32)+r(44,34,5,0.67,'fbc85b')+
    casework(49,16,10,4)+casework(53,22,6,11)+casework(54,21,4,2)+casework(54,33,4,11);
  const keyboard=casework(17,16,16,8)+casework(33,16,16,8)+
    repeat(4,j=>repeat(10,i=>panel(18+i*1.38,16.94+1.37*j,1.2,1.13,'676876',0.19)))+
    panel(21.64,22.41,6.23,0.93,'77788a',0.18)+r(30,22.54,1.4,0.54,'53e3e1');
  const mouse=casework(9,17,8,5)+casework(10,16,3,7)+panel(10.18,17.08,2.64,4.78,'515463',0.48)+
    panel(11.12,17.63,0.76,1.61,'a1adbb',0.18);
  return tower+monitor+keyboard+mouse;
}
function rack(k) {
  const {r,panel,repeat,move,bolt}=k;
  const {casework,terminal,vents,logo,drive}=consoleKit(k);
  function mesh(x,y) {
    const lattice=repeat(8,i=>repeat(6,j=>k.pen('M'+(1+2*j)+' '+(2*i+1)+'l1 -1 1 1 -1 1Z','595966',0.42)));
    return move(x,y,r(0,0,14,1,'434451')+r(0,15,14,1,'434451')+
      r(0,0,1,16,'434451')+r(13,0,1,16,'434451')+lattice);
  }
  const shell=mesh(0,0)+casework(0,16,14,14)+logo(1,17)+casework(14,0,14,16)+casework(14,16,3,14)+casework(25,16,3,14)+
    repeat(4,i=>casework(17,17+3*i,8,2))+casework(17,28,8,2)+
    repeat(4,i=>drive(16+5*(i%2),2+2.46*(i>>1),'f6b448'))+
    panel(15.71,11,10.64,3.86,'cec4b9',0.42)+r(16.4,12,1.6,2,'ffd24a')+vents(19,12,6,2)+
    casework(28,0,1,30)+casework(29,0,1,30)+
    casework(0,30,16,16)+vents(2.61,32.82,10.78,8)+casework(0,46,16,16)+
    mesh(44,30)+casework(44,46,14,14)+logo(45,47);
  const blade=casework(30,0,14,30)+casework(44,0,13,28)+casework(44,28,14,2)+
    drive(31,2,'51feee')+drive(31,4,'5af6ec')+panel(37,3,6,2,'1f2430',0.38)+
    r(37.5,3.47,4.95,1.06,'72d3a6')+terminal(34,9,9,6)+vents(30.74,9.57,2.33,4)+
    drive(31,18,'52dede')+drive(31,20,'fa974c')+drive(38,20,'6ee8e0')+
    vents(37,23.41,6,4)+bolt(32,28,0.94,'bec5db')+bolt(35,28,0.94,'a7b9c9')+
    repeat(7,i=>vents(45.4,0.68+4*i,10.18,2));
  const inside=casework(16,30,14,4)+casework(16,34,12,13)+casework(30,30,1,2)+
    casework(30,32,14,12)+vents(31,33.65,12,7)+casework(16,47,14,12)+casework(30,47,14,12);
  return shell+blade+inside;
}
module.exports=[['desktop',desktop],['server_rack',rack]].map(([name,draw])=>({
  key:'block/'+name,alpha:'cutout',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k),64);
  }
}));

'use strict';
module.exports=function fixtures(t) {
  const {part,c,steel,iron,black,cream,brass,use,pack,paint,shade,box,poly,disk,bolt,repeat,metal,sheet,ribs}=t;
  const porcelain='f4ede5',sink='ded7cc',base=box(0,0,64,64,porcelain);
  const glaze=(x,y,w,h,inset=false)=>metal(x,y,w,h,inset?sink:porcelain,inset?-19:15);
  const drain=(x,y,r=1.32)=>disk(x,y,r,steel,8)+disk(x,y,r*.7,iron,8,-25)+disk(x,y,r*.44,black,6);
  const mixer=(x,y,u,v)=>metal(x,y,2,2,steel)+metal(u,v,2,2,steel)+
    bolt(x+1,y+1,.69,'ba372b')+bolt(u+1,v+1,.69,'3875b4');
  if(part==='basin') {
    const art=base+glaze(0,0,16,14,true)+repeat(2,i=>ribs(16,4*i,2,4,1,c)+sheet(18,4*i,12,4)+
      ribs(30,4*i,2,4,1,c)+sheet(32,4*i,14,4)+glaze(46,i*3,16,3))+
      repeat(2,i=>glaze(16,8+i*3,12,3,true)+glaze(28,8+i*3,8,3,true)+glaze(44,8+i*3,14,3))+
      glaze(36,8,8,6)+glaze(0,14,12,8,true)+drain(6,18)+
      repeat(2,i=>glaze(12+14*i,14,8,9)+glaze(20+14*i,14,6,9))+
      sheet(40,14,12,4)+ribs(52,14,8,6,4,steel)+ribs(60,8,4,14,2,c)+metal(46,6,12,2,c)+
      ribs(40,18,2,4,1,steel)+ribs(58,8,2,8,1,steel)+metal(58,6,4,2,steel)+ribs(62,0,2,8,1,steel)+
      ribs(58,20,2,2,1,steel)+mixer(52,18,56,16);
    return pack(64,32,art,[[0,0,64,3],[0,3,62,2],[0,5,64,13],[0,18,42,4],[52,18,12,2],
      [58,20,6,2],[12,22,28,1]]);
  }
  if(part==='bath') {
    const side=(x,y)=>glaze(x,y,16,9)+sheet(x,y+9,16,5);
    const art=base+glaze(0,0,16,16,true)+glaze(0,16,16,16,true)+
      repeat(4,i=>side(16+16*(i%2),i>1?14:0))+side(0,32)+side(16,28)+
      glaze(48,0,12,12,true)+drain(54,6,1.65)+glaze(48,12,12,12,true)+
      repeat(2,i=>glaze(32,28+i*12,14,12,true)+glaze(46,28+i*12,12,12,true))+
      glaze(16,42,12,14,true)+glaze(0,46,12,12,true)+glaze(12,46,4,16)+glaze(28,42,4,16)+
      glaze(32,52,12,2)+ribs(44,52,14,6,7,steel)+ribs(32,54,12,5,6,steel)+
      ribs(0,58,12,2,6,steel)+ribs(16,56,12,2,6,steel)+ribs(16,58,2,2,1,steel)+mixer(48,54,18,56);
    return pack(64,64,art,[[0,0,60,28],[0,28,58,26],[0,54,36,2],[38,54,20,2],[0,56,58,2],
      [0,58,18,2],[32,58,8,1],[12,60,4,2]]);
  }
  if(part==='kitchen_sink') {
    const art=base+glaze(0,0,16,14,true)+sheet(16,0,16,8)+sheet(32,0,12,8)+glaze(44,0,14,8)+
      ribs(58,0,6,16,3,c)+glaze(16,8,16,8)+glaze(32,8,12,6,true)+glaze(44,8,14,8)+
      glaze(0,14,16,8)+glaze(1,15,14,6,true)+
      glaze(16,16,12,6,true)+glaze(32,14,12,10,true)+drain(38,19)+
      ribs(28,16,4,8,2,steel)+ribs(12,24,12,2,6,steel)+ribs(24,24,12,2,4,steel)+
      repeat(4,i=>metal(44,16+i*2,12,2,c))+ribs(56,16,8,8,4,c)+
      repeat(2,i=>glaze(44+i*10,24,10,6,true))+metal(0,22,24,2,c)+sheet(0,24,12,4)+
      ribs(54,20,2,4,1,steel)+metal(12,26,16,2,c)+ribs(24,22,4,2,2,steel)+mixer(12,24,26,22);
    return pack(64,32,art,[[0,0,64,24],[0,24,33,2],[35,24,1,2],[44,24,20,6],[0,26,28,2]]);
  }
  if(part==='toilet') {
    const art=base+repeat(2,i=>glaze(17*i,0,5,13)+glaze(5+17*i,0,12,13))+
      glaze(34,0,12,4)+glaze(34,4,12,10,true)+glaze(46,0,8,11,true)+
      repeat(2,i=>glaze(54,i*4,10,4))+sheet(0,13,12,11)+metal(3.5,16.5,5,7,c,-18)+
      glaze(12,13,12,5)+glaze(12,18,12,6)+disk(17.2,20.7,.86,steel,7)+disk(19,20.7,.65,steel,7)+
      glaze(24,14,6,8,true)+drain(27,19,1.35)+glaze(30,14,8,4,true)+glaze(30,18,8,4,true)+
      repeat(2,i=>glaze(38+i*11,18,11,4)+metal(44+10*i,16,10,2,c))+
      glaze(24,22,12,2)+metal(36,22,10,2,c)+glaze(46,22,12,2)+glaze(60,18,4,6,true)+metal(0,24,12,1,c)+
      box(44,14,2,2,c)+box(50,15,4,1,c);
    return pack(64,32,art,[[0,0,64,13],[1,13,10,1],[12,13,52,1],[0,14,62,2],[0,16,64,6],[0,22,58,2],
      [60,22,4,2],[0,24,16,1]],[[4,17,4,6]]);
  }
  if(part==='frying_pan') {
    const pan=(x,y,color)=>metal(x,y,9,9,color,-27)+disk(x+4.5,y+4.5,4.13,shade(color,14),12,-26);
    const art=box(0,0,32,16,iron)+metal(0,0,11,11,iron)+disk(5.5,5.5,4.6,black,12)+
      disk(5.5,5.5,3.5,iron,10)+disk(5.5,5.5,2.9,black,10)+pan(11,3,iron)+pan(20,7,'868591')+
      metal(22,0,7,3,black)+bolt(23,1.5,.67,steel)+ribs(29,0,2,11,2,steel);
    return pack(32,16,art,[[0,0,31,11],[0,11,29,1],[20,12,9,4]]);
  }
  const stone={andesite:'817e79',diorite:'bfbfbc',deepslate:'45444c',granite:'986a59',stone:'797470'};
  if(part.endsWith('_stepping_stones')) {
    const color=stone[part.split('_')[0]];
    const art=box(0,0,32,16,color)+repeat(4,i=>{
      const x=(i%2)*14,y=i>1?7:0;
      return metal(x,y,14,7,color)+paint(x+.31,y+.31,13.38,6.38,
        use('rock')({color,seed:7+i,count:9,depth:17,stretch:.71}))+metal(28+i,0,1,14,color)+metal(7*i,14,7,1,color);
    });
    return pack(32,16,art,[[0,0,32,14],[0,14,28,1]]);
  }
  if(part==='plate'||part.endsWith('_plate')) {
    const glazeColors={apricity:'e9b458',cerulean:'70b8b9',stardust:'aa92bb',tuscan:'87a679',plate:brass};
    const band=glazeColors[part.split('_')[0]];
    const rim=(r,n)=>disk(4,4,r,band,n,13)+disk(4,4,r-.25,porcelain,n,-13);
    const rosette=repeat(8,i=>t.group('rotate('+i*45+' 4 4)',
      poly([[4,.54],[4.32,1],[4,1.24],[3.68,1]],band)));
    const art=base+glaze(0,0,8,8)+rim(3.88,12)+rim(2.82,12)+rosette+glaze(0,8,8,8)+
      disk(4,12,3,cream,10)+disk(4,12,2.4,porcelain,10)+metal(8,0,6,2,band)+metal(8,2,1,12,band);
    if(part==='plate')return pack(32,32,art+glaze(8,2,8,12)+ribs(16,2,4,12,2,cream),
      [[0,0,18,2],[0,2,20,12],[0,14,16,2],[0,16,4,1]]);
    return pack(16,16,art,[[0,0,14,2],[0,2,12,4],[0,6,10,2],[0,8,9,6],[0,14,8,2]]);
  }
};

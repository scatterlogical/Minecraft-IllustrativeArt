'use strict';
module.exports=function soft(t) {
  const {part,c,steel,iron,black,cream,pack,shade,box,bevel,disk,bolt,metal,board,
    fabric,handle,ribs,opaque,repeat}=t;
  const oak='865f38',base=box(0,0,64,64,c||iron);
  const cushion=(x,y,w,h,color=c)=>bevel(x,y,w,h,.46,.34,shade(color,-8),23)+
    fabric(x+.52,y+.52,w-1.04,h-1.04,color);
  if(part==='sofa') {
    const art=base+board(0,0,16,16,oak,false,3)+repeat(3,i=>cushion(16,10*i,16,10))+
      repeat(2,i=>cushion(32,12*i,14,12)+cushion(46,12*i,12,12)+cushion(0,16+15*i,16,15))+
      ribs(58,0,6,24,2,oak)+cushion(16,30,16,12)+cushion(32,24,16,10)+
      repeat(3,i=>cushion(48+4*i,24,4,10))+repeat(2,i=>cushion(48+4*i,34,4,16))+
      ribs(56,34,4,16,2,oak)+ribs(60,24,3,12,1,oak)+cushion(60,36,3,16)+ribs(48,50,12,14,3,c)+
      [[46,50,55,60,64],[42,46,50,53,56,60,64],[34,38,42,47,52,57,60,62,64]].map((ys,i)=>
        ys.slice(1).map((y,j)=>cushion(i*16,ys[j],16,y-ys[j],i===2&&y>=62?oak:c)).join('')).join('');
    return pack(64,64,art,[[0,0,64,24],[0,24,63,28],[0,52,60,8],[0,60,56,2],[0,62,52,2]]);
  }
  if(part==='stool') {
    const art=base+cushion(0,0,12,12)+board(0,12,12,12,oak,false,3)+
      repeat(4,i=>cushion(12,6*i,12,5)+metal(12,6*i+5,12,1,oak))+ribs(24,0,6,22,2,oak);
    return pack(32,32,art,[[0,0,30,22],[0,22,24,2]]);
  }
  if(part==='lamp') {
    const art=base+repeat(4,i=>{
      const x=i%2*10,y=i>1?9:0;
      return fabric(x,y,10,9)+metal(x,y,10,.65,shade(c,-12))+metal(x,y+8.35,10,.65,shade(c,-12));
    })+repeat(6,i=>board(20+i%2*6,Math.floor(i/2)*6,6,6,oak,true,1))+
      box(0,18,10,10,oak)+ribs(3,18,1,10,1,oak)+ribs(6,18,1,10,1,oak)+
      metal(0,21,10,1,oak)+metal(0,24,10,1,oak)+repeat(2,i=>{
        const x=10+i*4;
        return ribs(x,18,4,5,1,i?'ffae3c':cream);
      })+box(10,23,4,4,cream)+box(14,23,4,4,'ffae3c')+disk(12,25,2,cream,8)+disk(16,25,2,'ffe883',8);
    return pack(32,32,art,[[0,0,32,18],[3,18,1,10],[6,18,1,10],[10,18,8,9],
      [0,21,3,1],[4,21,2,1],[7,21,3,1],[0,24,3,1],[4,24,2,1],[7,24,3,1]],[],
      [30,30,20,10].map((a,i)=>opaque(18+i,18,1,1,'ffc14d',a)).join(''));
  }
  if(part==='door_mat') {
    const body=t.use('textile')({color:'a36832',fabric:'carpet',accent:'d8ae6d',depth:14});
    return pack(32,16,box(0,0,32,16,oak)+t.paint(0,0,16,12,body)+fabric(16,0,16,12,'493324')+
      repeat(2,i=>metal(i*15,0,1,12,oak))+metal(0,12,28,2,oak),[[0,0,32,12],[0,12,28,2]]);
  }
  if(part==='trampoline') {
    const holes=Array.from({length:25},(_,i)=>[5+3*(i%5),4+3*Math.floor(i/5),1,1]);
    const art=base+cushion(3,3,16,16,'35353b')+repeat(5,i=>cushion(0,22+3*i,22,3))+
      repeat(2,i=>ribs(i*19,0,3,22,1,c)+ribs(i*19,37,3,19,1,c)+cushion(3,19*i,16,3))+
      ribs(3,37,8,8,4,steel)+ribs(11,43,4,2,4,steel)+repeat(4,i=>metal(3,45+i*2,14,2,steel))+
      ribs(17,45,2,8,2,steel)+cushion(3,53,16,3);
    return pack(32,64,art,[[0,0,22,37],[0,37,11,6],[0,43,15,2],[19,37,3,8],[0,45,22,11]],holes);
  }
  if(part==='cooler') {
    const art=base+metal(0,0,14,10,'483e39',-25)+metal(0,10,14,10,c)+
      repeat(4,i=>bolt(1.2+i%2*11.6,i>1?18.8:11.2,.68,iron))+
      metal(14,0,14,10,c)+metal(14,10,14,10,cream)+metal(15,11,12,8,'c6b8a8',-20)+
      repeat(2,i=>metal(28,i*9,10,9,c)+metal(38,i*9,14,9,c)+
        handle(30,i*9+1.25,6,1.2,steel)+metal(45,i*9+1,6,6.8,shade(c,-18),-16))+
      handle(42,0,6,2,steel)+bolt(45,1,.62,iron)+metal(28,18,14,2,cream)+metal(28,20,10,2,cream);
    return pack(64,32,art,[[0,0,52,18],[0,18,42,2],[28,20,10,2]]);
  }
  if(part==='rubbish_bin') {
    const art=base+repeat(4,i=>ribs(i%2*10,i>1?12:0,10,12,4,steel))+metal(20,0,11,11,steel)+
      disk(25.5,5.5,4.9,iron,10)+metal(20,11,10,10,black,-36)+
      ribs(20,0,1,12,1,steel)+metal(11,24,5,4,steel)+ribs(11,28,2,4,1,steel)+
      metal(20,21,10,10,iron)+bolt(25,26,1.4,steel)+repeat(4,i=>metal(0,24+i*2,11,2,steel));
    return pack(64,32,art,[[0,0,31,11],[0,11,30,13],[0,24,16,4],[20,24,10,7],[0,28,13,4]]);
  }
  if(part==='grill') {
    const holes=[[1,1,12,12],[15,15,12,12]];
    const art=base+metal(0,0,14,14,c)+metal(14,14,14,14,c)+metal(0,14,14,14,shade(c,-32),-24)+
      disk(7,21,5.8,shade(c,-13),10)+repeat(7,i=>{
        holes.push([14+2*i,0,1,14]);
        return ribs(15+2*i,0,1,14,1,steel);
      })+repeat(2,i=>{
        const y=10*i;
        for(const x of [29,31,34,36])holes.push([x,y+(x===29||x===36?2:1),1,x===29||x===36?6:8]);
        return metal(28,y,10,10,steel)+ribs(30,y+1,6,8,3,iron)+metal(38,i*5,14,5,black);
      })+repeat(4,i=>metal(28,20+i*5,14,5,c))+repeat(2,i=>metal(14,28+i*5,14,5,c))+
      ribs(38,10,4,10,2,steel)+ribs(42,10,4,34,2,black)+box(44,16,1,12,black)+
      metal(0,28,14,14,iron)+
      metal(42,42,4,2,black)+metal(44,14,4,2,black)+box(0,42,14,4,black)+
      repeat(3,i=>disk(2+i*4,44,2,black,8)+bolt(2+i*4,44,.7,steel))+
      disk(44,12,2,black,8)+bolt(44,12,.7,steel)+
      ribs(14,38,14,11,7,steel)+ribs(28,40,14,11,7,steel);
    return pack(64,64,art,[[0,0,52,10],[0,10,46,4],[0,14,48,2],[0,16,45,2],[0,18,46,4],
      [0,22,45,6],[0,28,44,2],[0,30,46,4],[0,34,44,8],[0,42,46,2],[0,44,42,2],[14,46,28,3],
      [28,49,14,1],[28,50,2,1]],holes);
  }
};

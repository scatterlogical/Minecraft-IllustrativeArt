'use strict';
module.exports=function joinery(t) {
  const {part,c,wood,steel,iron,black,cream,brass,clip,pack,shade,box,poly,bevel,
    bolt,repeat,metal,board,sheet,handle,ribs,opaque,glass}=t;
  const dark=shade(c||'77532c',-29);
  const base=(w,h,a=dark)=>box(0,0,w,h,a);
  const drawer=(x,y,w,h,m,grain)=>bevel(x,y,w,h,.36,.46,m,22)+
    (grain?board(x+.55,y+.55,w-1.1,h-1.1,m,false,1):metal(x+.6,y+.6,w-1.2,h-1.2,m))+
    handle(x+w*.33,y+h*.31,w*.34,1.28,grain?brass:iron);
  const studs=(x,y,w,h)=>repeat(4,i=>bolt(x+(i%2?w-1:1),y+(i>1?h-1:1),.65,iron));
  if(part==='table') {
    // The sixteen neighbour combinations have identical centres. Each unused side adds one unit of lip.
    const tops=[[0,0,1,1,1,1],[0,18,1,1,1,0],[0,35,1,0,1,1],[18,0,1,1,0,0],[35,0,0,1,1,0],
      [18,17,1,0,0,1],[35,17,0,0,1,1],[18,34,1,1,0,1],[35,34,0,1,1,1],[52,0,0,1,0,1],
      [52,18,0,1,0,0],[52,35,0,0,0,1],[68,0,1,0,1,0],[86,0,0,0,0,0],[68,16,1,0,0,0],[68,32,0,0,1,0]];
    const art=base(128,64)+tops.map(([x,y,l,n,r,s])=>
      board(x+l,y+n,16,16,c,false,3)+(l?metal(x,y,1,16+n+s,c):'')+(r?metal(x+l+16,y,1,16+n+s,c):'')+
      (n?metal(x, y,16+l+r,1,c):'')+(s?metal(x,y+n+16,16+l+r,1,c):'')).join('')+
      ribs(102,0,8,14,4,c)+repeat(7,i=>metal(110,i*2,18,2,c))+
      metal(102,14,18,2,c)+metal(85,16,27,2,c);
    return pack(128,64,art,[[0,0,128,8],[0,8,127,4],[0,12,128,2],[0,14,120,2],
      [0,16,112,2],[0,18,85,30],[0,48,68,4]]);
  }
  if(part==='desk'||part==='drawer') {
    const tops=repeat(4,i=>{
      const x=i%2*16,y=i>1?16:0;
      return board(x,y,16,16,c,false,3)+metal(x,y,16,.76,c)+metal(x,y+15.24,16,.76,c)+
        (i===0||i===3?metal(x,y,.76,16,c):'')+(i<2?metal(x+15.24,y,.76,16,c):'');
    });
    if(part==='desk')return pack(64,32,base(64,32)+tops+repeat(3,i=>metal(32,i*2,32,2,c))+
      repeat(3,i=>metal(32,6+4*i,14,4,c))+ribs(32,18,12,14,4,c),
    [[0,0,64,6],[0,6,46,8],[0,14,44,15],[0,29,40,1],[0,30,42,2]]);
    const art=base(64,64)+tops+repeat(2,i=>board(32,14*i,15,14,c,true,3))+
      drawer(47,1,16,6,c,true)+drawer(47,7,16,7,c,true)+board(47,14,16,14,c,true,3)+
      repeat(2,i=>metal(32,28+i*2,32,2,c))+board(0,33,16,15,dark)+board(16,33,42,5,dark,false,1);
    return pack(64,64,art,[[0,0,63,28],[0,28,64,5],[0,33,58,4],[0,37,26,2],[42,37,16,1],[0,39,16,9]]);
  }
  if(part==='chair') {
    const art=base(32,32)+repeat(2,i=>board(0,i*12,12,12,c,false,3)+
      board(12,i*10,12,10,c)+metal(12,i*10,12,1.1,c)+studs(12,i*10,12,10))+
      ribs(24,0,8,26,4,c)+ribs(12,22,12,8,4,c)+metal(0,24,12,2,c)+metal(0,26,12,2,c)+metal(0,28,12,4,c);
    return pack(32,32,art,[[0,0,32,26],[0,26,26,4],[0,30,12,2]]);
  }
  if(part==='crate') {
    const art=base(32,32)+board(0,0,14,14,c,false,3)+poly([[0,0],[3,0],[14,11],[14,14],[11,14],[0,3]],dark)+
      poly([[0,0],[2,0],[14,12],[14,14],[12,14],[0,2]],c)+studs(0,0,14,14)+
      metal(14,0,16,2,c)+ribs(14,2,4,12,2,c)+ribs(26,2,4,12,2,c)+repeat(3,i=>metal(14,14+i*2,16,2,c))+
      ribs(0,14,4,18,2,c)+board(14,20,12,12,shade(c,-50),false,3);
    return pack(32,32,art,[[0,0,30,2],[0,2,18,12],[26,2,4,12],[0,14,4,18],[14,14,16,6],[14,20,12,12]]);
  }
  if(part==='cutting_board') {
    const art=base(16,16)+board(0,0,14,10,c,false,3)+repeat(3,i=>
      poly([[3+i*1.75,2+i*.7],[8+i,7.3],[7.5+i,7.2]],dark,.8))+
      metal(0,10,14,2,c)+metal(0,12,10,2,c);
    return pack(16,16,art,[[0,0,14,12],[0,12,10,2]]);
  }
  if(part==='storage_cabinet'||part==='kitchen_storage_cabinet') {
    const kitchen=part.startsWith('kitchen'),side=kitchen?12:14,m=kitchen?cream:c;
    const wall=(x,y,w)=>kitchen?metal(x,y,w,16,m):board(x,y,w,16,m,true,3);
    const front=(x,y,r)=>metal(x,y,16,16,c)+metal(x+1.1,y+1.1,13.8,13.8,dark,-24)+
      sheet(x+1.74,y+1.74,12.52,12.52)+handle(x+(r?12.5:2),y+6,1.48,4,kitchen?steel:brass);
    const art=base(64,64,m)+wall(0,0,16)+metal(0,16,16,16,shade(m,kitchen?-109:-53),-26)+
      wall(16,0,side)+wall(16+side,0,side)+front(16+2*side,0,true)+front(0,32,false)+
      sheet(48,16,16,16,shade(c,-10))+wall(16,16,16)+wall(32,16,16)+
      ribs(kitchen?56:60,0,kitchen?8:4,16,kitchen?4:2,c)+
      (kitchen?metal(16,28,32,2,c):ribs(16,30,4,16,2,c)+metal(20,30,16,2,c)+metal(20,32,16,2,c))+
      repeat(2,i=>metal(kitchen?58:62,3+i*8,2,2.7,steel)+metal(kitchen?60:16,(kitchen?3:33)+i*8,2,2.7,steel))+
      (kitchen&&wood?front(32,48,false)+front(48,48,true):'');
    return pack(64,64,art,[[0,0,64,30],[0,30,16,18],[48,30,16,2],
      ...(!kitchen?[[16,30,20,4],[16,34,4,12]]:wood?[[32,48,32,16]]:[])]);
  }
  if(part==='kitchen_cabinetry'||part==='kitchen_drawer') {
    const common=base(64,64,cream)+sheet(0,0,16,16)+metal(16,0,16,14,shade(cream,-37))+studs(16,0,16,14);
    if(part==='kitchen_drawer') {
      const art=common+sheet(32,0,16,12)+drawer(16,14,16,6,cream)+drawer(16,20,16,7,cream)+
        metal(32,14,16,12,'776b5d',-24)+metal(32,26,12,6,cream)+repeat(2,i=>metal(48,i*13,14,13,cream))+
        metal(0,16,16,13,cream);
      return pack(64,32,art,[[0,0,64,7],[0,7,62,18],[0,25,32,1],[48,25,14,1],[0,26,44,2],
        [0,28,16,1],[32,28,12,4]],[[48,12,13,1]],opaque(48,12,13,1,shade(cream,-26),204));
    }
    const art=common+metal(0,16,16,16,shade(cream,-28))+studs(0,16,16,16)+
      metal(32,0,14,13,cream)+metal(16,14,16,13,cream)+metal(32,26,14,13,cream)+
      metal(16,27,16,13,cream)+metal(17.2,28.2,13.6,10.6,shade(cream,-13),-19)+
      metal(32,13,14,13,cream)+metal(46,13,16,12,cream)+metal(47,14,14,10,shade(cream,-13),-19)+
      sheet(0,32,16,16)+sheet(0,48,16,16)+repeat(4,i=>metal(46,3*i,16,3,c));
    return pack(64,64,art,[[0,0,64,15],[0,15,62,10],[0,25,63,1],[0,26,46,13],[47,26,16,1],
      [0,39,32,1],[0,40,16,24]],[[46,12,1,1]]);
  }
  if(part==='mail_box') {
    const art=base(32,32)+board(0,0,8,7,c)+board(8,0,8,7,c)+metal(9,2.7,6,1.6,black,-20)+
      board(16,0,9,7,c)+ribs(0,7,12,11,4,c)+repeat(2,i=>board(12+i*6,7,6,10,c,true))+
      metal(25,0,2,2,'ce3126')+metal(25,2,1,2,'ce3126')+metal(24,7,8,9,c)+board(0,18,9,7,c)+board(9,18,10,7,dark);
    return pack(32,32,art,[[0,0,27,2],[0,2,26,2],[0,4,25,3],[0,7,32,9],[0,16,24,5],[0,21,19,4]]);
  }
  if(part==='post_box') {
    const blue='315f9e';
    const art=base(64,32,blue)+metal(0,0,14,4,blue)+metal(2,1,10,2.2,black,-34)+metal(0,4,14,6,blue)+
      metal(0,10,14,4,blue)+metal(0,14,14,10,blue)+metal(2,15,10,8,shade(blue,-15),-21)+bolt(7,17,1,brass)+
      metal(14,0,12,10,blue)+metal(14,10,12,10,blue)+
      metal(26,0,14,10,blue)+metal(28,2,10,6,cream)+poly([[28,2],[38,2],[33,6]],iron)+
      poly([[28,2],[38,2],[33,5.4]],cream)+metal(26,10,14,12,steel)+ribs(40,0,16,7,4,steel)+
      metal(40,7,8,8,steel)+metal(48,7,8,8,iron)+metal(40,15,10,6,steel)+
      metal(40,21,10,2,blue)+metal(56,4,8,10,blue)+metal(56,0,8,4,steel)+metal(56,14,8,4,steel);
    return pack(64,32,art,[[0,0,64,15],[0,15,50,5],[56,15,8,3],[0,20,14,4],[26,20,24,2],[40,22,10,1]]);
  }
  if(part==='workbench') {
    const oak='855d38',art=base(64,32,'4e351f')+board(0,0,16,16,oak,false,3)+
      metal(2,4.8,12,6.4,iron)+metal(3,6.8,10,2.4,black,-22)+studs(0,0,16,16)+
      board(0,16,16,16,'4e351f')+repeat(4,i=>{
        const x=16+i%2*16,y=i>1?13:0;
        return board(x+1,y+1,14,11,oak)+ribs(x,y,1.7,13,1,oak)+ribs(x+14.3,y,1.7,13,1,oak)+
          metal(x,y,16,2,oak)+metal(x,y+11,16,2,oak)+studs(x,y,16,13);
      });
    return pack(64,32,art,[[0,0,48,26],[0,26,16,6]]);
  }
  if(part==='storage_jar') {
    const frame='94bbb9',holes=[[1,10,6,6],[1,18,6,6]];
    const glints=repeat(4,i=>{holes.push([1+i*8,1,6,7]);return glass(1+i*8,1,6,7,'fffdfa',!!(i%2));});
    const art=base(32,32,frame)+repeat(4,i=>metal(8*i,0,8,9,frame))+
      metal(0,9,8,8,frame)+metal(0,17,8,8,frame)+repeat(2,i=>board(8+i*8,9,8,8,c,true))+metal(24,9,8,6,c);
    return pack(32,32,art,[[0,0,32,14],[0,14,28,1],[0,15,24,2],[0,17,8,8]],holes,glints);
  }
  if(part==='lattice_fence'||part==='lattice_fence_gate') {
    const gate=part.endsWith('_gate'),x=gate?0:16,y=gate?16:0,w=gate?5:6,h=gate?12:10;
    const mesh=repeat(2,i=>{
      const bars=repeat(2,j=>repeat(7,k=>{
        const a=(k-3)*4+.5,b=a+(j?-h:h);
        const slat=[[a-.68,0],[a+.68,0],[b+.68,h],[b-.68,h]];
        return poly(slat,dark)+poly(slat.map(([u,v])=>[u-.21,v]),j?c:shade(c,12));
      }));
      return clip(t.move(x+i*w,y,bars)+metal(x+i*w,y,w,1,c)+metal(x+i*w,y+h-1,w,1,c),[[x+i*w,y,w,h]]);
    });
    const art=base(32,32)+ribs(0,0,16,16,gate?8:4,c)+(gate?
      ribs(16,0,12,12,6,c)+repeat(7,i=>metal(10,12+2*i,18,2,c)):
      ribs(28,0,4,8,2,c)+repeat(3,i=>metal(16,10+2*i,16,2,c)));
    if(gate)return pack(32,32,art,[[0,0,28,24],[0,24,24,2],[0,26,16,2]],[[0,16,10,12]],mesh);
    return pack(32,16,art,[[0,0,32,16]],[[16,0,12,10],[28,8,4,2]],mesh);
  }
};

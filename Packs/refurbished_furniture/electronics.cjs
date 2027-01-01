'use strict';
module.exports=function electrical(t) {
  const {part,c,steel,iron,black,cream,brass,pack,shade,box,poly,bevel,disk,bolt,eye,repeat,
    metal,board,vents,handle,ribs,opaque,glass}=t;
  const glow='ffc14d',light='fff8c4',off='544e48',green='4fd785',red='e14631';
  const casework=(w,h,color=c)=>box(0,0,w,h,color);
  const lens=(x,y,size,hot)=>metal(x,y,size,size,hot?'db6a22':iron)+
    eye(hot?glow:steel,x+size/2,y+size/2,size*.41)+(hot?disk(x+size/2,y+size/2,size*.18,light,6):'');
  const bloom=(x,y,h)=>[30,30,20,10].map((a,i)=>opaque(x+i,y,1,h,glow,a)).join('');
  const lightSocket=(x,y,s)=>metal(x,y,s,s,steel,-24)+bolt(x+s/2,y+s/2,s*.29,iron);
  if(part==='ceiling_light') {
    const art=casework(16,16)+lens(0,0,6,true)+metal(6,0,6,6,c)+lightSocket(0,6,6)+lens(6,6,6,false)+
      ribs(12,0,3,12,1,c)+metal(0,12,12,3,c);
    return pack(16,16,art,[[0,0,15,12],[0,12,12,3]],[[7,1,4,4]],
      opaque(7,1,4,4,steel,50)+bloom(12,12,4));
  }
  if(part==='dark_ceiling_fan'||part==='light_ceiling_fan') {
    const m=part.startsWith('dark')?'373843':'c1bfcc';
    const art=casework(32,16,m)+repeat(2,i=>board(i*5,0,5,16,c,true,1)+bolt(i*5+2.5,1.5,.67,brass))+
      lightSocket(10,0,6)+metal(10,6,6,6,m)+repeat(4,i=>metal(16,i*3,6,3,m))+
      metal(22,0,5,5,m)+lightSocket(27,0,5)+repeat(2,i=>metal(22,5+3*i,10,3,m))+
      ribs(10,12,8,3,4,m)+lens(22,11,5,false)+lens(27,11,5,true);
    return pack(32,16,art,[[1,0,3,1],[6,0,3,1],[10,0,22,1],[0,1,32,11],[0,12,18,3],[0,15,10,1],[22,12,10,4]],
      [[23,1,3,3]],opaque(23,1,3,3,steel,50)+bloom(18,12,3));
  }
  if(part==='electric_node'||part==='electricity_nodes') {
    const nodes=[glow,red,green,'4acbd1'].map((a,i)=>metal(i*8,0,8,8,iron)+eye(a,i*8+4,4,3.15)).join('');
    // DeferredElectricRenderer samples a solid white quarter below the first lamp for vertex tinting.
    return pack(32,32,nodes+(part==='electricity_nodes'?box(0,8,32,24,'ffffff'):''));
  }
  if(part==='powerable_area'||part==='unpowerable_area') {
    // LinkHandler scrolls V in block units and adds its own alpha. Leave the horizontal ends open.
    const color=part==='powerable_area'?'fbb248':'bf3f3c';
    const stripe=y=>box(0,y,16,2,color)+box(0,y,16,.45,shade(color,26))+
      box(0,y+1.55,16,.45,shade(color,-36));
    return pack(16,16,stripe(0)+stripe(8));
  }
  if(part==='doorbell'||part==='lightswitch') {
    const bell=part==='doorbell',m=bell?steel:c;
    const toggle=(x,y,on)=>metal(x,y,6,8,m)+metal(x+1,y+1,4,6,iron,-20)+
      (bell?eye(on?brass:cream,x+3,y+4,on?1.42:1.88):
        bevel(x+1.4,y+(on?2.7:1.25),3.2,4,.38,.3,shade(m,13),31)+
        handle(x+1.65,y+(on?1.4:5.48),2.7,.92,on?green:red));
    return pack(16,16,casework(16,16,m)+metal(0,0,6,8,m)+ribs(0,8,4,8,2,m)+metal(4,8,6,4,m)+
      toggle(6,0,false)+toggle(10,8,true),[[0,0,12,8],[0,8,16,4],[0,12,4,4],[10,12,6,4]]);
  }
  if(part==='electricity_generator') {
    const art=casework(64,32)+repeat(4,i=>metal(i*16,0,16,16,c))+
      vents(2,2,12,12,5,c)+metal(18,2,12,8,black,-23)+vents(19,3,10,6,3,iron)+
      repeat(2,i=>disk(26+i*2.5,12,1,iron,7))+metal(35,3,10,10,black)+
      vents(50,2,12,6,4,c)+metal(50,9,5,5,iron)+vents(56,10,6,4,3,c)+
      metal(0,16,16,16,c)+metal(2,19,12,10,iron,-26)+repeat(2,i=>
        metal(3+6*i,20,4,8,black)+handle(3.5+6*i,24,3,2,i?glow:red))+
      metal(16,16,16,16,c)+metal(18,18,12,12,shade(c,-12),-18)+
      repeat(4,i=>bolt(19+i%2*10,19+Math.floor(i/2)*10,.66,steel))+
      vents(21,21,6,7,3,c)+ribs(32,16,6,8,2,iron)+metal(38,16,3,3,black)+
      eye(glow,34,26,1.7)+eye(green,34,30,1.7);
    return pack(64,32,art,[[0,0,64,16],[0,16,41,3],[0,19,38,5],[0,24,36,8]],[[51,10,3,3]]);
  }
  if(part==='fridge') {
    // Lower and upper doors share the shell. Open doors expose the two shelf interiors.
    const shelves=y=>metal(0,y,16,16,c)+metal(1,y+1,14,14,shade(c,-44),-24)+
      repeat(3,i=>handle(1.2,y+3+i*4.7,13.6,.82,c));
    const back=y=>metal(0,y,16,16,c)+metal(1.3,y+1,13.4,14,iron,-20)+vents(2,y+2,12,13,5,iron);
    const art=casework(64,64)+back(0)+shelves(16)+back(32)+
      metal(0,48,16,13,c)+vents(2,50,12,9,4,c)+
      t.move(32,0,shelves(0))+metal(16,0,16,16,c)+repeat(2,i=>metal(16+i*16,16,16,16,c)+
        metal(18+i*16,18,12,12,shade(c,6),-9)+metal(32+i*13,32,13,16,c))+
      metal(16,32,16,16,c)+metal(16,48,13,16,c)+metal(48,0,13,16,c)+
      repeat(2,i=>vents(i?18:50,i?53:5,9,6,4,c))+
      metal(48,16,16,13,c)+metal(48,29,16,3,c)+ribs(29,48,6,16,2,c)+ribs(58,32,6,16,2,c)+
      repeat(3,i=>metal(35,48+3*i,16,3,c))+ribs(51,48,4,9,2,steel)+metal(59,48,4,2,steel);
    return pack(64,64,art,[[0,0,61,16],[0,16,64,32],[0,48,63,2],[0,50,55,7],[0,57,35,4],[16,61,19,3]]);
  }
  if(part==='stove') {
    // The ten-unit burner takes the game's temperature tint. Keep the metal neutral.
    const door=y=>metal(32,y,16,13,c)+metal(34,y+4,12,7,iron,-30);
    const art=casework(64,32)+metal(0,0,16,16,c)+metal(3,3,10,10,iron,-24)+
      disk(8,8,4.5,black,10)+disk(8,8,3.5,steel,10)+disk(8,8,2.75,iron,10)+disk(8,8,1.7,black,8)+
      metal(0,16,16,14,c)+metal(16,0,16,14,c)+vents(18,4,12,6,3,c)+
      metal(16,14,16,14,iron)+metal(17,15,14,11,black,-24)+handle(18,22,12,.74,steel)+
      door(0)+door(13)+repeat(2,i=>metal(48,i*14,14,14,c)+vents(50,i*14+4,10,7,3,c))+
      ribs(62,0,2,26,1,c)+metal(32,26,16,2,c)+repeat(4,i=>metal(i*16,28,16,2,c))+
      metal(0,30,32,2,c)+handle(32,30,12,1.5,steel);
    return pack(64,32,art,[[0,0,64,30],[0,30,46,2]],[[35,5,10,5],[35,18,10,5]],
      glass(35,5,10,5)+glass(35,18,10,5,'fffdfa',true));
  }
  if(part==='microwave') {
    const art=casework(32,32)+metal(0,2,14,8,c)+vents(2,4,10,4,3,c)+metal(14,0,14,9,c)+
      vents(16,2,4,5,3,c)+metal(21,1,6,6,iron)+vents(22,2,4,4,3,black)+
      ribs(28,0,1,5,1,steel)+metal(0,12,14,8,iron)+metal(14,9,10,9,c)+metal(15,10,8,7,iron,-30)+
      metal(24,9,4,9,c)+handle(24.8,10,2.4,.8,red)+handle(24.8,12,2.4,.8,green)+eye(iron,26,15,1.4)+
      repeat(2,i=>metal(i*12,20,8,9,c))+ribs(8,20,4,9,2,steel)+metal(20,20,10,9,iron,-23)+
      disk(25,24.5,3.8,black,10,-23)+ribs(30,20,2,9,1,c);
    return pack(32,32,art,[[0,0,31,1],[0,1,29,4],[0,5,28,4],[0,9,30,9],[0,18,14,2],[0,20,32,9]],
      [[16,11,6,5]],glass(16,11,6,5));
  }
  if(part==='range_hood') {
    const art=casework(32,32)+metal(0,1,16,4,c)+metal(16,20,16,4,c)+
      repeat(2,i=>lens(1+10*i,1,4,true)+lens(17+10*i,20,4,false))+
      metal(0,5,16,11,iron)+vents(1,6,14,10,5,iron)+metal(16,0,16,14,c)+
      repeat(4,i=>bolt(18+i%2*12,2+Math.floor(i/2)*10,.6,steel))+
      metal(0,16,16,4,c)+repeat(3,i=>metal(0,20+i*3,16,3,c))+metal(16,17,16,3,c)+
      metal(0,29,4,3,c)+metal(4,29,4,3,c)+metal(16,24,14,2,c)+metal(16,26,10,1,c)+
      metal(16,27,7,1,c)+metal(16,28,4,1,c)+handle(4,26.8,6,1,iron)+
      eye(red,11.2,27.2,.55)+eye(green,12.5,27.2,.55);
    return pack(32,32,art,[[0,0,32,24],[0,24,30,2],[0,26,26,1],[0,27,23,1],[0,28,20,1],[0,29,8,3]]);
  }
  if(part==='toaster') {
    const art=casework(32,16)+repeat(2,i=>metal(6*i,0,6,10,c)+metal(6*i,10,6,6,c))+
      metal(12,0,6,10,c)+repeat(2,i=>metal(13+i*2.5,.8,1.5,8.4,black,-25))+
      metal(18,0,7,11,iron)+metal(25,0,7,11,black)+metal(12,11,18,2,iron)+ribs(30,11,2,4,2,iron)+
      metal(12,10,6,1,black)+metal(2.55,12,.9,3,iron,-18);
    return pack(32,16,art,[[0,0,32,13],[0,13,12,3],[30,13,2,2]]);
  }
  if(part==='television') {
    const shell='564942',face=(x,y,on)=>metal(x,y,12,12,shell)+metal(x+.5,y+.5,11,10,black,-28)+
      vents(x+1,y+10.2,5,1.6,2,iron)+eye(on?green:red,x+9,y+11,.59);
    const art=casework(64,32,shell)+face(12,0,false)+face(46,0,true)+metal(0,0,12,12,iron)+
      vents(1,1,10,6,4,iron)+metal(2,8,8,3,black)+eye(red,4,9.5,.65)+eye(glow,7,9.5,.65)+
      metal(24,0,12,12,shell)+metal(24,12,12,12,shell)+
      repeat(2,i=>metal(i*12,12,12,12,shell)+vents(i*12+2,15,8,6,3,shell))+
      metal(36,0,10,9,black)+poly([[37,6],[42,1],[44,1],[38,7]],'716576',.27)+ribs(36,11,2,9,2,iron);
    return pack(64,32,art,[[0,0,58,11],[0,11,38,9],[46,11,12,1],[0,20,36,4]],[[13,1,10,9],[47,1,10,9]]);
  }
  if(part==='computer') {
    const color='a69b8d';
    const art=casework(32,32,color)+metal(1,1,12,8,black)+glass(1,1,12,8,'48444e')+
      metal(0,9,14,6,color)+repeat(4,i=>repeat(i===3?3:10,j=>
        handle(3.2+j*(i===3?3.5:1.07),9.5+1.3*i,i===3?3.16:.87,.73,j===0&&i===2?red:cream)))+
      metal(0,15,14,2,color)+metal(0,17,14,5,iron)+metal(0,22,14,6,color)+
      metal(14,0,14,6,color)+metal(14,6,14,4,color)+handle(18,7,6,1.2,iron)+
      metal(14,10,14,9,color)+metal(19,12,8,6,iron)+vents(20,15,6,2,2,black)+
      repeat(3,i=>eye([red,green,glow][i],20.5+2.2*i,13.5,.66))+
      repeat(2,i=>metal(14+i*6,19,6,12,color)+vents(15+i*6,22,4,6,4,color))+
      ribs(28,0,3,18,1,color)+metal(30,25,2,6,color)+eye(green,31,28,.74);
    return pack(32,32,art,[[0,0,32,14],[0,14,31,4],[0,18,32,3],[0,21,31,4],[0,25,32,3],
      [0,28,26,3],[30,28,2,3],[0,31,24,1]]);
  }
};

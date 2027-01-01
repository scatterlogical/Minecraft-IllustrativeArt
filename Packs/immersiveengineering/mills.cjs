'use strict';
const {details}=require('./foundry.cjs');

function workshop(t,key) {
  const {iron,steel,black,polished,blue,navy,red,brass,amber,oak,cream,cold,copper,wood,rail,ribs,grille,
    panel,drum,plate,socket,stud,lamp,dial,fill,facet,line,opacity}=t;
  const {beam,tread,ieStamp,ornamental,hub}=details(t);
  if(key==='assembler')return panel(0,0,34,14,steel,iron)+ieStamp(5,2,1.5)+line([[18,7],[28,7]],1.5,iron)+
    facet([[24,3],[30,7],[24,11]],iron)+grille(34,0,14,14,3,polished)+plate(48,0,10,18)+socket(53,5,5)+lamp(52,14,3)+
    beam(0,14,42,12)+ribs(0,22,42,20,10,polished)+drum(42,10,6,16,steel)+plate(48,18,12,8)+
    beam(8,42,36,8)+rail(0,42,6,8,oak)+rail(0,50,48,6,iron)+panel(44,26,16,16)+lamp(52,34,2.6,red)+
    rail(45,42,3,8)+rail(60,0,4,34,iron)+tread(0,56,8)+plate(48,48,16,16)+socket(56,56,9,iron);
  if(key==='autoworkbench')return beam(0,0,32,6)+wood(0,6,32,16)+plate(0,22,20,14,'344124')+
    rail(19,22,9,14,brass)+plate(28,20,8,16,'63212a')+ribs(0,36,36,16,9,polished)+
    ribs(32,0,10,20,3,iron)+drum(42,0,14,20,steel)+panel(56,0,8,20)+lamp(60,4,2)+
    plate(36,20,12,16,steel)+socket(42,30,4,iron,false)+panel(36,36,12,12)+lamp(41,41,2,blue)+
    wood(48,20,16,30)+wood(36,48,12,5)+wood(0,52,48,4,oak,0)+panel(48,50,12,14)+lamp(54,56,2,red)+
    tread(0,56,8)+dial(22,26,2.59)+rail(10,31,6,4,brass);
  if(key==='autoworkbench_blueprint') {
    let body=plate(8,4,56,56,'2554a0');
    for(let i=0;i<11;i++)body+=fill(12+i*4.8,10,0.52,44.5,cold)+fill(12,10+i*4.4,48,0.52,cold);
    return body+line([[62,6],[12,6],[10,9],[10,58],[62,58],[62,6]],0.65,'edf9ff');
  }
  if(key==='bottling_machine')return plate(0,0,10,12,iron)+rail(0,8,10,3,steel)+rail(0,12,10,4,iron)+
    opacity(0.4,drum(10,0,8,10,cold))+rail(10,10,8,2,steel)+drum(18,0,14,6,polished)+
    rail(27,6,5,10,steel)+plate(18,6,9,4,polished);
  if(key==='metal_press')return panel(0,0,12,12)+panel(12,0,12,12)+rail(24,0,4,12,polished)+
    panel(0,12,48,16)+panel(0,28,16,17)+line([[2,30],[14,43]],1.5,black)+line([[2,43],[14,30]],1.5,black)+
    grille(16,28,10,16)+plate(26,28,18,10)+socket(31,33,5.5,steel)+lamp(40,32,3)+beam(0,45,48,11)+wood(48,48,4,8)+
    rail(52,48,12,8)+rail(48,27,16,21,iron)+tread(0,56,11)+panel(18,50,12,14)+lamp(24,57,2,red);
  if(key==='sawmill')return beam(0,0,48,8)+rail(0,8,48,3,iron)+wood(0,11,6,31,cream)+
    panel(6,11,12,12)+drum(6,23,10,12,navy)+plate(6,35,10,10,navy)+stud(11,40,2)+
    panel(18,11,13,26)+wood(32,11,16,16,cream)+plate(32,27,16,16,black,-46)+rail(0,45,26,3,black);
  if(key==='squeezer')return hub(22,0,26,26)+rail(11,0,4,19,polished)+plate(0,0,11,19,iron)+
    socket(8,3,2.7)+panel(0,18,21,14)+drum(15,0,7,18,steel)+plate(0,32,8,8)+grille(0,40,8,8,2)+
    plate(8,31,8,17,black)+socket(12,35,3.3)+rail(8,44,8,3,amber)+wood(18,30,30,18)+
    rail(18,34,30,1.4,iron)+rail(18,44,30,1.4,iron);
  if(key==='mixer')return panel(0,0,10,24)+rail(10,0,6,24,steel)+panel(16,0,32,16)+lamp(39,8,3)+
    panel(16,16,32,24)+dial(23,22,3.7)+dial(23,30,3.1)+grille(32,18,12,16,5)+socket(23,38,2.6)+
    hub(48,0,16,16)+plate(4,24,10,22,'3b531c')+terminalsMini()+rail(48,16,4,20,black)+
    rail(0,40,6,24,polished)+rail(4,46,30,2)+drum(8,48,26,16,steel)+drum(34,40,30,24,steel);
  function terminalsMini() {return socket(9,29,4.8,brass,false);}
  if(key==='lightningrod')return wood(0,0,16,32)+wood(16,16,16,16)+plate(16,6,12,10,'74251e')+
    lamp(22,11,3)+plate(26,3,10,13,iron)+lamp(30,6,2.1,red)+rail(36,0,4,28,brass)+
    panel(40,0,24,22,'602629',steel)+socket(54,10,5,brass,false)+panel(0,32,16,24)+drum(16,32,16,16)+
    grille(16,48,16,16,3,'7b1618')+ribs(32,32,10,24,4,brass,false)+beam(0,56,48,8)+
    ornamental(48,28,8,36)+ribs(56,28,8,36,2,copper)+rail(56,38,8,2,brass)+rail(56,52,8,2,brass);
}

function power(t,key) {
  const {steel,iron,black,amber,red,copper,blue,panel,plate,socket,lamp,drum,ribs,rail,stud,grille,fill}=t;
  const {wiring,tread,beam,terminals,ieStamp,hub}=details(t);
  if(key==='crusher')return hub(0,0,42,42)+panel(42,0,42,42)+drum(0,42,42,24,iron)+
    beam(0,42,42,5)+beam(0,61,42,5)+beam(0,66,10,35)+rail(10,66,4,35)+rail(14,66,14,15,iron)+
    rail(42,42,10,28)+terminals(52,42,amber)+rail(68,42,16,16,iron)+ribs(71,45,10,10,2,copper)+
    beam(42,58,34,12)+panel(42,70,15,13);
  if(key==='bucket_wheel')return panel(0,0,24,16)+panel(0,16,24,24)+panel(24,0,28,14)+
    plate(34,2,7,6,black,-24)+rail(52,0,11,18,iron)+rail(24,14,32,3)+drum(24,17,18,14,steel)+
    drum(24,30,16,16,iron)+beam(0,40,14,6)+beam(0,46,14,6)+ribs(0,52,14,10,3)+panel(24,46,16,16);
  if(key==='diesel_generator') {
    let body=tread(0,0,19)+beam(0,8,48,16)+beam(48,8,48,8)+rail(96,8,32,8,steel)+plate(48,16,80,24,iron)+
      terminals(0,24,amber)+plate(16,24,22,16)+grille(17,25,10,14,3)+rail(28,26,6,12,copper)+terminals(38,24,blue)+
      lamp(51,20,2,red)+ribs(54,16,8,6,4,t.enamel)+socket(67,21,3.5)+panel(72,16,16,16)+drum(96,16,32,14,steel)+
      panel(0,40,64,48)+rail(64,40,8,44,iron)+ribs(72,40,28,28,10,black)+rail(100,40,14,35,iron)+
      panel(114,32,14,51)+beam(104,75,8,45)+beam(64,68,36,8)+beam(64,76,29,8)+panel(0,88,43,18)+
      rail(43,88,43,18,iron)+panel(86,88,18,18)+ribs(0,106,39,8,2,black,false)+beam(39,106,48,16)+
      rail(122,108,6,14,iron);
    for(const x of [8,24,40])body+=lamp(x,16,3.2);
    for(let i=0;i<5;i++)body+=plate(2+i*8,90,7,9,steel)+stud(5.5+i*8,94,1);
    for(const y of [42,49,56,63])body+=rail(72,y,28,1.2);
    return body;
  }
  if(key==='excavator') {
    let body=panel(0,0,16,16)+wiring([[3,10],[6,9],[6,5],[14,5]])+panel(0,16,16,16)+lamp(8,24,2,red)+
      grille(0,32,16,16)+panel(0,48,16,16)+panel(16,0,48,16)+plate(26,2,28,12,black)+panel(16,16,48,16)+
      panel(16,32,24,16)+panel(48,32,16,16)+panel(16,48,48,16,black,steel)+
      wiring([[22,56],[30,56],[30,53],[55,53],[55,58],[61,58]])+panel(0,64,16,16)+panel(16,64,48,16)+
      panel(0,80,32,48)+panel(32,80,16,48)+socket(40,104,4.7)+panel(48,80,16,48)+
      panel(64,0,48,48)+panel(70,6,36,36,steel,iron)+ieStamp(74,27,1.4)+rail(92,38,10,2,amber)+
      grille(72,8,8,15,5,iron)+grille(96,8,8,15,5,iron)+wiring([[83,20],[83,13],[92,13]])+
      drum(64,50,34,16)+rail(64,48,34,2)+rail(98,50,18,16,iron)+ribs(64,66,32,16,10,iron)+
      panel(64,82,32,32)+beam(96,66,8,48)+grille(104,66,16,48,8,iron)+beam(104,114,16,8)+
      rail(64,114,40,14,black)+lamp(79,120,3);
    for(const x of [16,48])body+=panel(x,64,16,16);
    for(let i=0;i<4;i++)body+=rail(68+i%2*24,86+Math.floor(i/2)*20,2,5,copper);
    for(let i=0;i<4;i++)body+=fill(88,27+i*2,13-(i%2)*3,0.55,iron);
    return body;
  }
}

function instrumentation(t,key) {
  const {wood,planked,rail,plate,stud,iron,steel,brass,black,amber,red,polished,cold,panel,fill,cut,line,
    opacity,ribs,grille,round,place,use,lamp,socket}=t;
  const {beam,ornamental}=details(t);
  if(key.startsWith('shelf_crate')) {
    const frame=key.endsWith('reinforced')?steel:t.dark;
    return planked(2,2,12,12,t.oak,frame)+line([[3,3],[13,13]],1.7,frame)+line([[3,13],[13,3]],1.7,frame)+
      stud(8,8,0.76,brass);
  }
  if(key==='shelf')return planked(1,1,62,32)+ornamental(3,3,10,26)+ornamental(50,3,10,26)+
    beam(0,33,60,4)+lamp(58,35,1.4)+wood(12,37,12,12);
  if(key==='chunk_loader') {
    let body=opacity(0.21,plate(0,0,36,36,cold))+panel(36,0,36,36,'7c6b60','97877b')+
      place(72,0,24,24,use('rock')({color:'103945',count:12,depth:18,openPlanes:false}))+
      line([[77,22],[79,15],[77,10],[78,6]],2,'b997fb')+rail(72,24,16,14)+panel(88,16,8,32,black,iron)+
      lamp(92,21,2)+lamp(92,36,2)+beam(0,54,48,6)+plate(0,36,80,18,'897567')+plate(48,38,32,16,'827065')+
      plate(48,54,16,10,iron)+grille(52,59,12,8,3,t.dark)+fill(64,54,12,15,'eee8df');
    for(let i=0;i<5;i++) {
      const a=i*Math.PI*0.4;
      const points=[[1,4],[10,6],[13,3],[12,-3],[9,-4],[7,-1],[9,0]];
      const path=points.map(([x,y])=>[54+x*Math.cos(a)-y*Math.sin(a),18+x*Math.sin(a)+y*Math.cos(a)]);
      body+=line(path,2.2,'071c27')+line(path,1.05,'157886');
    }
    return body+round(54,18,2.7,'3b9496');
  }
  if(key==='radio_tower') {
    let dish=fill(0,0,80,106,'91b6b5');
    for(let y=0;y<13;y++)for(let x=0;x<11;x++)dish+=round(8*x+(y%2?0:4),8.65*y,5,'c0dddd',6,15)+
      round(8*x+(y%2?0:4),8.65*y,4.3,'d9efee',6,9);
    let body=cut(0,0,80,106,dish)+ribs(0,106,80,16,12,polished)+rail(0,124,80,4,black)+
      place(80,0,48,128,use('rock')({color:'8b7c74',count:30,depth:6,variation:7}))+
      beam(80,0,48,6)+beam(80,128,48,6)+place(80,134,48,32,use('masonry')({rows:4,columns:3,
        color:'897971',mortar:'65564c'}))+panel(0,128,48,16)+rail(0,144,48,8,iron)+panel(0,152,48,16)+
      panel(0,168,48,24)+grille(48,144,16,24,5,steel)+panel(64,152,16,16)+grille(64,168,16,24)+
      grille(48,176,16,16,2)+lamp(8,176,2,t.green)+lamp(8,184,2,red)+socket(39,180,4);
    for(let x=0;x<64;x+=16)body+=ribs(x,106,8,16,2,'9c4548');
    for(const x of [8,24,40])body+=plate(x-4,144,8,4,black)+lamp(x,160,3,x===40?red:amber);
    return body+plate(18,154,12,12,brass)+lamp(24,160,3,red);
  }
}

module.exports=function mills(add,atlas) {
  atlas('multiblocks',workshop,{
    '32x16':['bottling_machine'],48:['sawmill','squeezer'],
    64:['assembler','autoworkbench','autoworkbench_blueprint','metal_press','mixer','lightningrod']
  });
  atlas('multiblocks',power,{64:['bucket_wheel'],128:['crusher','diesel_generator','excavator']});
  atlas('multiblocks',instrumentation,{
    16:['shelf_crate','shelf_crate_reinforced'],64:['shelf'],96:['chunk_loader'],192:['radio_tower']
  });
  add('multiblocks/chunk_loader_paper',(t,{sheet})=>{
    const frames=Array.from({length:7},(_,i)=>{
      let body=t.fill(5,0,6,16,'fcf9e8');
      for(let y=0;y<16;y+=2) {
        const marks=((y+i*2)%14)/2;
        body+=t.fill(5.6+marks%2,y,1+marks%3,0.86,'302836');
      }
      return [body];
    });
    return {...sheet(frames),mcmeta:{animation:{interpolate:false,frametime:10}}};
  },'cutout');
};

'use strict';
// All cuboid coordinates below use the layers declared in CableModel, ReactorModel, CubeModel and OrbModel.
// Each model unit covers eight pixels at 128x. The beam has its own repeated, blurred texture.
module.exports=function models(use,name,accent) {
  const {move,rectangle,polygon,group,shade}=use('core');
  const {bolt,tube,disk,corners,strap}=use('hardware');
  const {plate,pane,band,eye,repeat,radial}=use('decor/instruments');
  const shell='34323e',recess='1c1a26',metal='55545e';
  const at=(x,y,body)=>move(x*8,y*8,body);
  const sheet=(width,height,body)=>({w:8*width,h:8*height,body});
  const jacket=(x,y,w,h,color)=>pane(8*x,8*y,8*w,8*h,color,Math.min(5,w*2,h*2));
  if(name==='beam') {
    // Two crossing quads are coloured by the rod tier. Avoid saturating the additive pass.
    const shine=rectangle(32,0,56,240,'09080d')+rectangle(41,0,38,240,'171419')+
      rectangle(52,0,16,240,'322b38')+rectangle(58,0,4,240,'4c424e');
    return {...sheet(15,30,shine),mcmeta:{texture:{blur:true}}};
  }
  if(name==='energy_charge') {
    // The additive orb model samples a 5 by 5 by 5 cube, with solid black in the two unused corners.
    const glow=pane(0,0,40,40,'0c0910',3,7)+rectangle(4,4,32,32,'0a070f')+
      polygon([[8,13],[13,8],[17,8],[8,17]],'22192c');
    return sheet(20,10,rectangle(0,0,160,80,'000000')+at(5,0,glow)+at(10,0,glow)+repeat(4,i=>at(i*5,5,glow)));
  }
  if(name.startsWith('energy_cable_')) {
    // RECEIVE binds _out, EXTRACT binds _in. Paired sides in a box net may have opposite U orientation.
    const mode=name.split('_').at(-1);
    const lead=(x,y,vertical,backwards)=>{
      const arrow=polygon([[6,12],[15,3],[21,3],[13,12],[21,21],[15,21]],accent)+
        polygon([[6,12],[15,3],[21,3],[12,12]],shade(accent,37));
      const left=mode==='all'||backwards===(mode==='out');
      const right=mode==='all'||!left;
      const body=rectangle(0,0,48,24,recess)+rectangle(0,3,48,17,shell)+rectangle(0,4,48,4,metal)+
        (left?arrow:'')+(right?group('translate(48 0) scale(-1 1)',arrow):'');
      return at(x,y,vertical?group('translate(24 0) rotate(90)',body):body);
    };
    const socket=pane(0,0,40,40,shell,4)+pane(6,6,28,28,metal,4,-26)+eye(accent,20,20,10);
    const plates=repeat(2,i=>at(1+6*i,21,socket)+at(13+6*i,25,socket)+at(31+5*i,20,socket))+
      jacket(1,20,10,1,metal)+jacket(0,21,1,5,metal)+jacket(6,21,1,5,metal)+
      jacket(18,20,2,5,metal)+jacket(18,25,1,5,metal)+jacket(24,25,1,5,metal)+jacket(26,25,20,1,metal);
    const runs=repeat(2,i=>{
      const z=i*10,x=i*7,b=Boolean(i);
      return lead(6,z,true,b)+lead(9,z,true,b)+lead(0,6+z,false,b)+lead(9,6+z,false,!b)+
        lead(22,x,false,b)+lead(28,x,false,b)+lead(22,3+x,false,b)+lead(31,3+x,false,!b)+
        repeat(4,j=>lead(38+j*3,3+z,true,!b));
    });
    return sheet(64,32,runs+plates);
  }
  const rim=radial(4,strap(13,13,42,9,accent,23)+rectangle(13,22,9,33,accent));
  const hatch=plate(shell)+rim+pane(35,35,58,58,recess,6,-19)+pane(44,44,40,40,shell)+corners(metal,5,10);
  if(name.startsWith('reactor_block_'))return sheet(64,32,at(16,0,hatch)+at(32,0,hatch)+
    repeat(4,i=>at(i*16,16,hatch)));
  const side=body=>sheet(256,128,repeat(4,i=>at(i*48,48,body)));
  // Each layer has the same four side UVs. The tier brackets, live light and fill gauges do not overlap.
  if(name==='reactor_on')return side(jacket(23,42,2,2,'38e69c')+rectangle(187,338,9,3,'b6ffd3'));
  if(name==='reactor_filled') {
    const column=tube(0,0,32,72,'42ac32',45)+repeat(4,i=>rectangle(0,i*18+15,32,3,'2e7429'));
    return side(at(0,49,column)+at(44,49,column));
  }
  if(name.startsWith('reactor_')) {
    const bracket=pane(32,32,24,8,accent,2)+pane(32,40,8,16,accent,2);
    return side(at(16,48,radial(4,bracket)));
  }
  if(name!=='reactor')throw Error('Unknown Powah model '+name);
  const lid=pane(0,0,384,384,shell,10)+at(16,16,hatch)+
    repeat(4,i=>group('rotate('+(i*90)+' 192 192)',bolt(24,24,10,metal)+strap(55,18,274,11,recess,14)));
  const trace=points=>{
    const line=(w,c)=>'<polyline stroke="#'+c+'" stroke-width="'+w+'" stroke-linejoin="bevel" fill="none" points="'+
      points.map(([x,y])=>x+','+y).join(' ')+'"/>';
    const [x,y]=points[0];
    return line(12,recess)+line(5,'484655')+disk(x,y,15,recess,8)+bolt(x,y,10,'686775');
  };
  const circuit=trace([[49,57],[95,57],[117,79],[117,142],[149,174],[149,258],[192,301]])+
    trace([[88,197],[48,197],[48,251],[76,279],[120,279],[169,328],[192,328]])+
    trace([[52,340],[87,340],[117,370],[117,409],[152,444]])+
    trace([[100,116],[70,116],[48,138],[48,165]])+disk(48,165,8,recess,6)+disk(48,165,4,metal,6)+
    trace([[144,45],[144,97],[177,130],[177,224],[192,239]]);
  const nodes=[239,301].map(y=>disk(192,y,11,recess,8)+disk(192,y,7,metal,8)).join('');
  const leds=repeat(2,i=>at(i*44,49,pane(0,0,32,72,'0c0a12',3,-12)));
  const panel=pane(0,0,384,512,'30303c',9)+
    repeat(2,i=>repeat(3,j=>move(128*j,468*i,band('353440',10)+strap(9,10,110,17,metal,28))))+
    circuit+group('translate(384 0) scale(-1 1)',circuit)+nodes+
    repeat(2,i=>bolt(24+i*336,36,10,metal)+bolt(53+i*278,453,10,metal))+
    at(16,48,hatch)+at(23,42,pane(0,0,16,16,'b02634',3))+disk(192,344,6,'dd353a',8)+leds;
  return {...side(panel),body:at(48,0,lid)+at(96,0,lid)+side(panel).body};
};

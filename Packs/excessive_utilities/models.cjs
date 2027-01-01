'use strict';
const drumColors={stone:'777479',iron:'bdbcc4',bedrockium:'44434b',creative:'9336a7',demonic:'bb3823',
  reinforced:'61cdd2'};
module.exports=function models(use,kind,part,name,t) {
  const {polygon,rectangle,turn,move,shade,group}=use('core');
  const {disk,bolt,tube,strap}=use('hardware');
  const {repeat,radial,pane,plate,eye,sevenSegment,rainbow}=use('decor/instruments');
  const {strip,scale:uv}=use('decor/machined');
  const {compose}=use('surface');
  const metal='646572',black='2d2e36',gold='bc8835',wood='99623b',green='2a886e',cyan='76e4dc';
  const dark='272531',ender='233b48';
  const box=(x,y,w,h,c)=>strip(c,x,y,w,h);
  const brace=(x,y,w,h,c)=>pane(x,y,w,h,c,Math.min(4,w/6,h/6));
  if(kind==='drum') {
    // Both OBJ materials share the eight radial UV strips. The liquid layer receives the client tint.
    if(name==='center_colored')return repeat(2,i=>move(0,8+80*i,rectangle(0,0,128,32,'efefef')+
      rectangle(0,0,128,4,'cacaca')+rectangle(0,24,128,8,'cfcfcf')));
    const c=drumColors[part];
    if(name==='center')return brace(0,0,128,8,c)+brace(0,40,128,48,c)+brace(0,120,128,8,c)+
      repeat(4,i=>bolt(16+32*i,64,5,shade(c,20)));
    const top=part==='reinforced'?gold:c;
    return disk(64,64,63,top,8,37,7,Math.PI/8)+disk(64,64,46,shade(top,-24),8,-28,5,Math.PI/8)+
      disk(64,64,40,top,8,24)+disk(64,95,13,black,8)+bolt(64,95,8,top);
  }
  if(kind==='redstone_lantern') {
    // The rightmost strip indexes power on the inner cube. Outer numerals have different widths from 10 up.
    const red=n=>shade('811a15',n*7);
    if(name==='base') {
      const casing=pane(8,8,112,112,'641f22')+pane(17,17,94,94,'321b23',5,-28)+
        radial(4,disk(20,20,8,'622729',8,-26));
      const holes='M16 16H24V24H16Z M104 16H112V24H104Z M16 104H24V112H16Z M104 104H112V112H104Z';
      return compose({body:casing,mask:holes,reverse:true})+repeat(16,i=>rectangle(120,i*8,8,8,red(i)));
    }
    return repeat(16,i=>{
      const wide=i>9,n=wide?i-10:i,pitch=wide?40:24,across=wide?3:5;
      return sevenSegment(i,1+pitch*(n%across),1+(wide?64:0)+32*Math.floor(n/across),wide?34:18,26,red(i));
    });
  }
  if(kind==='trash_can') {
    const c={item:'484852',chest:'49434b',energy:'a03947',fluid:'354186'}[part],chest=part==='chest';
    if(name==='bottom'||name==='top')return pane(8,8,112,112,black)+
      pane(16,16,96,96,name==='top'?c:dark,6,-22)+(name==='top'?pane(40,48,48,32,shade(c,-23)):'')+
      (chest?brace(48,name==='top'?0:120,32,8,metal):'');
    const x=chest?8:16;
    return pane(x,48,128-2*x,80,c)+repeat(5,i=>brace(20+18*i,53,13,69,shade(c,-10)))+
      pane(8,16,112,32,c)+brace(40,8,48,8,metal)+(name==='front'?brace(48,32,32,56,metal)+
        bolt(64,62,7,'b3a48c'):chest?brace(0,32,8,56,metal)+brace(120,32,8,56,metal):'');
  }
  if(kind==='mini_chest')return repeat(4,i=>move(i%2*64,Math.floor(i/2)*64,
    pane(0,0,64,64,wood)+strap(0,9,64,23,'ac7740',21)+strap(0,32,64,24,'965f32',16)+
    (i>1?brace(0,23,64,8,black):'')+(i===3?brace(25,14,14,30,'c1ac83')+bolt(32,23,4,metal):'')));
  if(kind==='creative_chest'||kind==='player_chest'||kind==='slightly_larger_chest') {
    const creative=kind==='creative_chest',small=kind!=='slightly_larger_chest';
    const c=creative?'8738ad':small?'be9954':wood;
    const top=name==='top'||name==='bottom';
    const side=creative?plate(c):use('timber')({color:c,boards:4,grain:2,depth:18});
    const panel=small?rectangle(0,0,128,128,dark)+group('translate(8 '+(top?8:16)+') scale(.875)',side):side;
    const lid=brace(0,43,128,12,creative?'49275a':metal);
    const lock=name==='front'?brace(48,40,32,40,'48434b')+brace(54,42,20,31,'c3c1bb')+bolt(64,53,5,gold):'';
    const face=kind==='player_chest'&&name==='top'?pane(23,23,82,82,'68412c')+pane(28,37,72,48,'ad7150')+
      rectangle(38,51,14,7,'dfe3e4')+rectangle(78,51,14,7,'e9e2d7')+
      repeat(2,i=>rectangle(45+32*i,51,7,7,'47598d'))+pane(54,70,20,10,'714133',2):'';
    const art=panel+(top?face:lid+lock);
    if(!small)return art;
    const mask=top?'M8 8H120V120H8Z':'M8 16H120V128H8Z';
    return compose({body:art,mask})+(!creative?'':top?brace(48,0,32,8,metal):name==='side'?
      brace(0,40,8,40,metal)+brace(120,40,8,40,metal):'');
  }
  if(kind==='magical_snow_globe') {
    const corner=group('scale(.5)',radial(4,brace(0,0,128,14,'bfdbe2'))+
      polygon([[20,50],[51,17],[67,17],[20,63]],'cbe5eb',.87));
    const base=pane(64,0,64,64,'542734')+pane(73,9,46,46,'6a3033',4);
    return corner+base+move(0,64,corner)+rectangle(0,117,64,11,'773c3b')+
      polygon([[6,116],[25,100],[34,110],[47,99],[58,116]],'d3eef0');
  }
  if(kind==='ender_collector') {
    const on=name.endsWith('_on'),lamp=on?'94d990':'be4545';
    if(name.startsWith('antenna'))return uv(box(1,6,14,4,green)+box(6,1,4,14,green)+
      repeat(4,i=>group('rotate('+i*90+' 8 8)',box(6.5,2,3,3,lamp)))+box(6,6,4,4,metal));
    if(name.startsWith('side'))return uv(box(1,14,14,2,ender)+box(4,12,8,2,green)+box(5,10,6,2,ender)+
      tube(6,0,4,10,green,33)+box(1,2,14,4,ender)+box(1.5,2.5,4,3,lamp)+box(10.5,2.5,4,3,lamp)+
      box(6.5,2.5,3,3,lamp));
    return uv(box(1,4,14,8,ender)+box(4,1,8,14,ender)+box(4,4,8,8,green)+box(5,5,6,6,dark)+box(6,6,4,4,green));
  }
  if(kind==='ender_flux_crystal') {
    const on=name.endsWith('_on'),emerald=on?'7ae766':'679444',trim=on?'50d6ab':green;
    if(name==='bottom')return plate(ender)+pane(32,32,64,64,green);
    if(name.startsWith('top'))return pane(8,8,112,112,trim)+pane(32,32,64,64,emerald)+eye(trim);
    return pane(8,72,112,56,ender)+brace(8,92,112,12,trim)+pane(32,8,64,64,emerald)+pane(42,14,44,52,trim);
  }
  if(kind==='wireless_fe_transmitter') {
    if(name==='side')return uv(box(0,0,16,2,metal)+box(4,14,8,2,metal)+box(2,15,12,1,dark)+
      tube(0,2,1,12,black,20)+tube(15,2,1,12,black,20));
    return radial(4,brace(56,16,16,16,metal))+pane(32,32,64,64,black)+
      eye(name==='top'?'bd3a2e':metal,64,64,20);
  }
  if(kind==='transfer_pipe') {
    const shaft=tube(48,0,32,128,metal,45)+(name==='blocked'?repeat(5,i=>brace(48,7+26*i,32,12,black)):'');
    return shaft+turn(90,shaft)+pane(48,48,32,32,black,4);
  }
  if(kind==='terraformer'&&part==='antenna') {
    if(name==='base')return uv(box(2,2,12,12,metal)+box(2,15,12,1,black));
    if(name==='side')return uv(box(7,6,2,10,black)+box(4,6,8,4,'48525e')+
      repeat(3,i=>box(i*6,0,4,11,'688491')));
    return uv(box(6,0,4,16,metal)+box(0,6,16,4,metal)+box(6,6,4,4,'53777d')+
      repeat(4,i=>group('rotate('+i*90+' 8 8)',box(6,0,4,4,'8fa9ae'))));
  }
  if(kind==='magnum_torch') {
    if(name==='side')return tube(48,0,32,128,wood,32)+brace(48,0,32,34,'ffc44b')+
      repeat(2,i=>brace(48,35+i*55,32,10,gold));
    return pane(48,48,32,32,name==='bottom'?wood:'ffda65',4);
  }
  if(kind==='ender_marker')return tube(56,24,16,104,dark,25)+brace(56,24,16,8,'92e174')+
    brace(56,40,16,8,'badeaf')+brace(56,51,16,8,green);
  if(kind==='peaceful_table') {
    const boards=use('timber')({color:'603a25',boards:3,depth:17});
    if(name==='bottom')return boards+radial(4,brace(8,8,32,32,'493225'));
    if(name==='top')return boards+radial(4,eye('349140',25,25,14))+eye(cyan,64,64,39);
    return compose({body:boards,mask:'M0 0H128V32H0Z'})+brace(8,32,32,96,wood)+brace(88,32,32,96,wood);
  }
  if(kind==='rainbow_generator_slab') {
    if(name==='center')return rainbow(t)+pane(8,8,112,112,'77747a');
    return compose({body:rainbow(t),mask:name==='top'?'M0 0H128V72H0Z':'M0 56H128V128H0Z'});
  }
  return null;
};

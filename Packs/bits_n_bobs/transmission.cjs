'use strict';
const {atlas,tools}=require('./kit.cjs');

// ChainQuadBuilder samples the sides in two strips of 3 units. The second strip is half a link ahead.
// Clip the repeating drawing once, then duplicate it for Create's scroll shader.
function links(t,wound=false) {
  const {move,clipRegion,line,stroke}=t;
  let body=wound?line(1,0,13,16,'171729'):'';
  const count=wound?4:2;
  for(let i=0;i<count;i++) {
    let strip='';
    for(let y=-8;y<=24;y+=8) {
      // One pair of links per eight units. Centre both eyes on the reflection axes, as some pulley
      // quads invert V. An edge-on return link joins the eyes even when the other plane is hidden.
      const shape='M8 -18H16L21 -12V12L16 18H8L3 12V-12Z';
      const eye=stroke(shape,'171a29',.86)+stroke(shape,'414b63',.64)+stroke('M3 1V-12L8 -18H16','838ca6',.23);
      const edge=line(1,-5.9,1,4.6,'111321')+line(1.12,-5.58,.74,4.15,'434c62')+
        line(1.15,-5.28,.19,3.21,'78829e');
      strip+=move(0,8*(y+((i%2)*4)),eye+edge);
    }
    body+=move(8*(3*i+(wound?1.5:0)),0,clipRegion(0,0,3,16,strip));
  }
  return body;
}

function belt(t) {
  const {line,facet}=t;
  let body=line(0,0,10,16,'3c3329');
  for(const x of [0,2,5,7]) {
    const w=x===0||x===5?2:3;
    body+=line(x,0,.28,16,'251e1a')+line(x+.31,0,.36,16,'675748')+line(x+w-.44,0,.44,16,'2f271e');
    for(const y of [2,6,10,14])body+=facet([[x+.3,y],[x+w-.5,y-.2],[x+w-.4,y+.27],[x+.5,y+.49]],'544636');
  }
  return body;
}
function rope(t) {
  const {line,facet,clipRegion}=t;
  let build=line(0,0,12,16,'623515')+line(12,0,4,16,'f6f6f5');
  for(let x=0;x<12;x+=3) {
    let face='';
    for(let y=-4;y<20;y+=4) {
      face+=facet([[x,y],[x+3,y-2],[x+3,y+.9],[x,y+3]],'a76c34')+
        facet([[x,y],[x+2,y-1.4],[x+2.8,y-.9],[x,y+1.4]],'c18e51')+
        facet([[x+2.5,y-1.6],[x+3,y-2],[x+3,y+1],[x+2.35,y+1.4]],'865021');
    }
    build+=clipRegion(x,0,3,16,face);
  }
  return build;
}
function pulley(t,across) {
  const {rail,plate,hub,wooden,steel,iron,stud,turn,clipRegion}=t;
  const face=wooden(0,0,16,16)+hub(8,8,4.64,iron);
  let body=(across?turn(90,face):face)+rail(16,0,16,2,iron)+rail(16,14,16,2,iron)+
    plate(18,3,12,10,steel,steel)+plate(18,19,12,10,steel,steel)+stud(24,24,2.7,iron);
  for(const x of [16,30])body+=rail(x,0,2,16,iron)+rail(x,16,2,16,iron);
  for(const x of [0,14])body+=rail(x,16,2,16,iron);
  body+=rail(2,16,12,2,iron)+rail(3,30,10,2,iron)+rail(2,18,1,12,steel)+rail(13,18,1,12,steel);
  const drive=hub(22,8,3.4,iron)+rail(24,6.6,4,2.8,iron)+stud(26.5,8,.9,steel);
  return body+clipRegion(18,3,12,10,across?'<g transform="rotate(-90 192 64)">'+drive+'</g>':drive);
}
function magnet(t) {
  const {rail,plate,iron,steel,box,stud}=t;
  let body=plate(0,0,10,10,iron,steel)+rail(0,10,10,5,iron)+rail(10,12,6,2,iron)+
    rail(12,8,4,4,steel)+stud(14,10.4,.98,iron)+box(12,0,4,4,iron);
  for(let x=2;x<9;x+=2)body+=rail(x,1,1,8,steel);
  return body;
}

function carriage(t) {
  const {rail,plate,steel,iron,black,wooden,brass,place,gel,stud,rim}=t;
  let body=plate(0,0,16,16,iron,steel)+rail(6,0,4,16,black)+wooden(16,0,16,10)+
    place(0,16,16,16,gel())+rim(0,16,16,16,steel)+rail(6,16,4,16,iron)+rail(0,22,16,4,iron)+
    rail(17,10,4,4,iron)+rail(16,12,6,2,iron)+rail(22,10,6,4,iron)+rail(22,14,6,3,brass)+
    rail(29,14,3,3,brass)+rail(16,20,2,10,t.oak)+rail(22,17,5,2,steel)+rail(22,19,1,4,steel);
  for(const x of [2,14])for(const y of [2,14,18,30])body+=stud(x,y,.78,steel);
  return body;
}

function bearing(t) {
  const {line,plate,hub,rail,wooden,brass,iron,dark,stud,oak}=t;
  let body=line(0,2,16,26,dark)+rail(0,2,16,4,brass)+rail(0,6,16,4,iron)+rail(0,10,16,6,oak)+
    rail(0,16,16,5,dark)+rail(0,21,16,7,brass)+wooden(16,0,16,16,brass,dark,0)+hub(24,8,5.7,iron)+
    wooden(16,16,16,16,brass,dark,0);
  for(const x of [2,12])body+=plate(x-1,22,4,5,iron,dark)+stud(x+1,24.5,1.04,brass);
  return body;
}
function largeCog(t) {
  const {line,plate,stud,iron,rail,black,box}=t;
  const stone='2a2e33';
  let body=plate(0,0,20,20,stone,stone)+box(3,3,14,14,'1c2025',-22)+rail(20,0,4,14,stone)+
    plate(20,18,3,4,black,iron)+stud(21.5,19.8,.94,iron)+rail(0,20,20,3,stone)+
    rail(0,23,30,3,stone)+rail(0,26,30,4,stone)+line(23,31,8,1,t.dark);
  for(let x=24;x<32;x+=2)body+=rail(x,0,2,14,stone);
  return body;
}
// The gigantic OBJ obtains all of its teeth from the selectable wood material. Its own atlas supplies
// the metal hoop, bolt heads, mounting lugs, bearing and shaft. The model flips V before sampling.
function hoop(t) {
  const {iron,steel,black,rail,plate,stud,hub,facet}=t;
  let body=rail(0,0,30,6,iron)+rail(0,5,29,2,black)+rail(2,7,25,3,iron)+rail(2,10,12,3,iron)+
    plate(14,10,4,3,iron,black)+stud(16,11.5,1.2,steel)+plate(0,13,12,12,iron,black)+hub(6,19,4.97,iron)+
    rail(12,13,4,4,steel)+rail(16,15,8,2,steel)+rail(12,17,16,4,steel);
  for(const x of [2,8,21,27])body+=stud(x,2.6,.73,steel);
  return body+facet([[1,5],[5,.5],[9,.5],[5,5]],'89878d',.31);
}

function throttle(t) {
  const {rail,plate,black,iron,steel,stud,stroke,clipRegion,line}=t;
  const arc='M7 62L11 39L25 20L46 8H66L87 20L101 39L105 62';
  let body=clipRegion(0,0,14,8,stroke(arc,iron,2.2)+stroke(arc,steel,1.55))+
    plate(1,9,12,7,black,iron)+stud(7,14,1.46,steel)+rail(6,16,2,6,black)+
    plate(5,22,4,4,black,steel)+rail(10,18,2,6,iron)+rail(0,30,14,2,'912d3b')+
    rail(14,0,3,11,black)+rail(17,0,14,1,steel)+plate(17,2,14,10,black,steel)+
    line(26,17,0.5,3,steel)+rail(16,14,10,17,black)+rail(26,20,4,4,'ede5d5')+rail(26,24,4,7,steel);
  for(const x of [0,12])body+=rail(x,30,2,2,steel);
  for(const x of [19,29])for(const y of [4,10])body+=stud(x,y,.66,steel);
  for(let y=16;y<30;y+=2)body+=line(19,y,4,.43,steel)+line(18,y+.08,6,.22,iron);
  return body;
}

module.exports=add=>{
  for(const wound of [false,true])for(const scroll of [false,true]) {
    const name=wound?'chain_pulley_coil':'chain';
    add(name+(scroll?'_scroll':''),ctx=>{
      const t=tools(ctx),body=links(t,wound);
      return scroll?{w:128,h:256,body:body+t.move(0,128,body.replaceAll('rolling','lowerRolling'))}:body;
    },'cutout');
  }
  atlas(add,'chain_belt',16,belt);
  atlas(add,'chain_rope',16,rope,'opaque');
  atlas(add,'chain_pulley_rope',16,t=>{
    let body=t.line(0,0,16,16,'212336');
    for(let i=0;i<8;i++)body+=t.rail(2*i,0,2,16,'373c52');
    return body;
  },'opaque');
  for(const z of [false,true])atlas(add,'chain_pulley'+(z?'_z':''),32,t=>pulley(t,z));
  atlas(add,'chain_pulley_magnet',16,magnet);
  atlas(add,'chain_carriage',32,carriage);
  atlas(add,'flywheel_bearing',32,bearing);
  atlas(add,'large_dark_cogwheel',32,largeCog);
  atlas(add,'gigantic_cog',32,hoop);
  atlas(add,'throttle_lever',32,throttle);
  require('./older.cjs')(add);
};

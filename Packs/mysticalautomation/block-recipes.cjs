// Mystical Automation 1.0.8. The orientable parent obtains its other faces from Mystical Agriculture.
'use strict';
const recipes=[];
module.exports=recipes;
const casing=c=>c.use('pilot/essence');

// Glowing altar cores seen through the two slots, with the same cross and gold trim as the placed altar.
function altar(c,on,awake) {
  const {bevel,rectangle,polygon,shade}=c.use('core');
  const {bolt,strap}=c.use('hardware');
  const gold=on?'e9ae4c':'895b31';
  const cloth=awake?(on?'ce6519':'71421f'):(on?'a2292b':'561d24');
  let body=rectangle(16,54,96,60,shade(cloth,-36));
  body+=bevel(21,55,86,56,7,5,cloth);
  for(const x of [43,80])body+=rectangle(x,54,5,60,gold);
  for(const a of [1,-1]) {
    const tip=83-21*a,start=83-4*a;
    body+=polygon([[50,start],[64,tip],[78,start]],gold)+
      polygon([[57,start],[64,tip+8*a],[71,start]],shade(cloth,19));
  }
  body+=strap(15,78,98,11,'716967',28)+bolt(27,83,4,'959087')+bolt(101,83,4,'959087');
  return casing(c).window(on,body);
}

// A three by three press bed between upright piston guides.
function crafter(c,on) {
  const {bevel}=c.use('core');
  const {tube}=c.use('hardware');
  let body='';
  for(const x of [25,90])body+=tube(x,52,13,65,on?'785245':'514849',31);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++) {
    const x=40+16*i,y=59+17*j;
    body+=bevel(x,y,15,15,2,3,on?'a4613b':'543e39',29)+bevel(x+4,y+4,7,7,1,2,on?'723923':'302629',-21);
  }
  return casing(c).window(on,body);
}

// A green lit folio with uneven leather corners and an engraved curl.
function enchanternator(c,on) {
  const {polygon,spiral,shade,move}=c.use('core');
  const color=on?'337e48':'28482e',ink=on?'b5f778':'609355';
  let body='';
  for(const sign of [-1,1]) {
    const page=(points,tone)=>polygon(points.map(([x,y])=>[64+sign*x,y]),tone);
    body+=page([[0,68],[19,59],[35,60],[43,101],[20,99],[0,108]],'483528')+
      page([[0,69],[20,58],[34,58],[40,98],[21,96],[0,104]],shade(color,-17))+
      page([[0,68],[19,58],[32,58],[38,94],[17,93],[0,101]],color)+
      page([[0,68],[19,58],[32,58],[31,62],[20,61],[5,70],[2,96]],shade(color,32));
  }
  body+=spiral(45,79,14,15,1.84,6,ink);
  for(let i=0;i<3;i++) {
    const y=72+i*7;
    body+=polygon([[73,y],[87,y-4],[93-i,y-3],[90-i,y],[73,y+3]],ink);
  }
  return casing(c).window(on,move(0,3,body));
}

// The farmer grows from seed, soil and crux inside the machine.
function farmer(c,on) {
  const {bevel,polygon}=c.use('core');
  const {blade}=c.use('pilot/sprig');
  const {strap}=c.use('hardware');
  const pot=on?'62536f':'3e3549';
  let body=bevel(30,85,68,24,8,5,pot)+bevel(35,77,57,17,6,3,'4b3328',-19);
  body+=blade(64,88,-57,0.81,0.88,on?'639837':'435137')+
    blade(61,89,29,0.84,0.93,on?'80bb50':'4b663e');
  body+=strap(17,86,94,10,pot,30)+polygon([[56,90],[63,82],[72,90],[65,102]],'2b2238')+
    polygon([[59,90],[63,86],[69,90],[65,98]],on?'a46cc6':'6c567c');
  return casing(c).window(on,body);
}

function infuser(c,on) {
  const {bevel,rectangle,polygon}=c.use('core');
  const liquid=on?'5cafaa':'2e5756';
  let body=rectangle(16,51,96,66,on?'386e72':'1f353e');
  for(const x of [21,51,81]) {
    body+=bevel(x,54,26,59,7,5,liquid,26)+polygon([[x+5,70],[x+10,60],[x+15,61],[x+6,91]],'ecffff',0.26);
  }
  return casing(c).window(on,body+casing(c).grate('777170',3,58));
}

// The vanes alternate their tilt at five ticks. Only the moving paddles are animated.
function fertilizer(c,on,step) {
  const {bevel,polygon}=c.use('core');
  const {tube}=c.use('hardware');
  let body=bevel(20,55,88,59,3,4,'343139',-18);
  for(let i=0;i<5;i++) {
    const x=24+i*16;
    body+=tube(x,59,15,54,on?'454452':'33313d',19);
    const offset=(step+i)%2===0?1:-1;
    for(const y of [69,86,103]) {
      body+=polygon([[x,y-5*offset],[x+15,y+5*offset],[x+15,y+5*offset+2],[x,y-5*offset+2]],'191921')+
        polygon([[x,y-5*offset],[x+9,y+offset],[x,y-5*offset+4]],'878493');
    }
  }
  return casing(c).window(on,body);
}

const devices={farmer,fertilizer,infuser,crafter,enchanternator,
  infusion_altarnator:(c,on)=>altar(c,on,false),awakening_altarnator:(c,on)=>altar(c,on,true)};
for(const [name,design] of Object.entries(devices)) {
  const other='block/'+name+'_front';
  const key=other+'_on',alpha='opaque';
  const state={other,regions:[[5,1,11,6],[2,6,14,15]],eachFrame:design===fertilizer};
  recipes.push({key:other,alpha,draw:c=>design(c,false,0)});
  if(design===fertilizer) {
    const animation={frametime:5};
    recipes.push({key,alpha,state,animation,frameCount:2,
      draw:c=>({...c.sheet([0,1].map(step=>[design(c,true,step)])),mcmeta:{animation}})});
  } else recipes.push({key,alpha,state,draw:c=>design(c,true,0)});
}

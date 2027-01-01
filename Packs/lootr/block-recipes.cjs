// NeoForge 1.11.38.127. A viewer's looted flag selects the metal, independently of the physical lid.
'use strict';
const recipes=[];
module.exports=recipes;
const add=(name,draw,checks={})=>recipes.push({key:'block/'+name,draw,alpha:'opaque',...checks});
const atlas=(key,draw)=>recipes.push({key,draw,alpha:'mapped'});
const gold='df9f2c',silver='99928a',ice='9bc9eb',purple='9142d8',green='6aca47';
const oak='51381e',rust='49311e',clay='8f513f';

// Open=true selects this loader. Its two current variants formerly used the closed submodels.
const physical={
  parent:'block/block',loader:'lootr:barrel',textures:{particle:'lootr:block/opened_barrel_side'},
  unopened:{parent:'lootr:block/lootr_barrel_unopened_open'},opened:{parent:'lootr:block/lootr_opened_barrel_open'},
  vanilla:{parent:'minecraft:block/barrel_open'},old_opened:{parent:'lootr:block/old_lootr_opened_barrel_open'},
  old_unopened:{parent:'lootr:block/old_lootr_barrel_unopened_open'}
};

for(const old of [false,true])for(const used of [false,true]) {
  const style=old?'old_':'';
  const metal=used?(old?ice:silver):gold;
  const jewel=used?purple:green;
  const timber=old?rust:oak;
  const name=style+(used?'opened_':'')+'barrel_';
  const vessel=(c,container)=>c.use('storage')({container,color:timber,boards:5,accent:metal,metal,depth:27});
  add(name+'side',c=>{
    const {turn,bevel,polygon,shade}=c.use('core');
    const {bolt}=c.use('hardware');
    let body=vessel(c,'barrel');
    for(const y of [20,94]) {
      if(old) {
        for(let i=0;i<5;i++) {
          const x=8+i*24;
          body+=bevel(x-6,y-6,12,26,3,3,shade(metal,9))+bolt(x,y+7,4,metal);
        }
      } else {
        const brace=polygon([[0,y],[30,y],[19,y+19],[0,y+22]],shade(metal,-17))+
          polygon([[0,y],[27,y],[14,y+14],[0,y+17]],metal)+bolt(9,y+8,5,metal);
        body+=brace+turn(180,brace);
      }
    }
    if(used&&!old)return {body,models:{lootr_barrel_open:physical}};
    return body;
  });
  for(const surface of ['bottom','top','top_open'])add(name+surface,c=>{
    const {rectangle,bevel,turn,shade}=c.use('core');
    const {bolt}=c.use('hardware');
    const {trim}=c.use('surface');
    const {socket}=c.use('pilot/flux');
    let face=vessel(c,'bottom');
    if(surface==='bottom')face=turn(90,face);
    if(surface==='top_open') {
      face+=rectangle(9,9,110,110,'1e0c04',0.6)+bevel(15,15,98,98,19,8,'21130b',-14);
    }
    face+=trim({color:metal,width:8,depth:31,chipping:0.33});
    for(let i=0;i<4;i++) {
      let corner=bevel(0,0,old?23:17,old?23:17,3,3,metal);
      corner+=old?socket(11,11,10,jewel,metal):bolt(8,8,4,shade(metal,12));
      face+=turn(90*i,corner);
    }
    if(surface!=='top_open'&&old&&used)face+=socket(64,64,19,jewel,metal);
    else if(surface==='top')face+=bolt(30,73,10,metal);
    return face;
  });

  const suffix=used?'_opened':'';
  for(const trap of [false,true])atlas(style+'chest'+(trap?'_trapped':'')+suffix,c=>{
    const {rectangle,shade,bevel,move,group}=c.use('core');
    const {socket,within}=c.use('pilot/flux');
    const {chest}=c.use('pilot/coffer');
    const grain=c.use('timber')({color:timber,boards:3,depth:18,seed:924,grain:1,groove:4});
    const net=chest({caseTone:timber,trim:metal,latch:old?silver:shade(metal,14),interior:'251608',
      boards:4,signature(w,h,i,lid) {
        let body='';
        if(!old&&(i===1||!lid)) {
          // Diagonal staves stop at the corner plates, hinges and escutcheon.
          const field=move(w/2,h/2,group('rotate(39)',move(-64,-64,grain)));
          body+=within(field,[[13,19,w-26,h-38],[19,13,w-38,6],[19,h-19,w-38,6]]);
          if(i===3)for(const x of [20,w-40])body+=bevel(x,h-16,20,16,3,3,metal);
          if(i===5)body+=bevel(39,h-26,34,26,5,4,metal)+bevel(51,h-21,10,17,2,2,shade(metal,-42),-20);
        }
        if(old&&(i===1||!lid)) {
          for(const x of [10,w-10])for(const y of (lid?[10,h-10]:[10]))body+=socket(x,y,9,jewel,metal);
          if(used&&i===1)body+=socket(56,56,16,jewel,metal);
        }
        if(trap&&i===5) {
          const y=lid?0:h-26;
          body+=bevel(w/2-16,y,32,26,5,4,'711a20',28);
          if(!lid)body+=socket(56,y-7,10,'df2125','81282e');
        }
        return body;
      }});
    // One legacy sheet includes solid padding, in contrast to the other seven nets.
    if(old&&!trap&&!used)net.body=rectangle(0,0,net.w,net.h,'221711')+net.body;
    return net;
  });
  atlas(style+'shulker'+suffix,c=>c.use('pilot/treasure').shulker({
    tone:used?'805a83':'8f608e',trim:!old&&used?'4d565b':metal,seal:old&&used?purple:metal,jeweled:old,head:old
  }));
}

atlas('entity/loot_pot',c=>c.use('pilot/treasure').vessel({tone:clay,trim:gold}));
atlas('entity/loot_pot_open',c=>c.use('pilot/treasure').vessel({tone:clay,trim:silver,broken:true}));
atlas('entity/decorated_pot/loot_pottery_pattern',c=>c.use('pilot/treasure').cofferMark(clay));

// The reference pack overrides template_item_frame. All four #wood slots sample narrow edge strips.
for(const [name,metal] of [['gold',gold],['silver',silver]])add(name+'_planks',c=>{
  const {trim}=c.use('surface');
  const {bolt}=c.use('hardware');
  const {turn}=c.use('core');
  let rails=c.use('timber')({boards:2,color:metal,seed:431,depth:24})+
    trim({width:5,color:metal,depth:30,chipping:0.5});
  for(let i=0;i<4;i++)rails+=turn(i*90,bolt(7,7,4,metal));
  return rails;
});

// A diagonal ripple field periodic on both axes, including when sand meets a completed excavation.
function dunes(c,phase=-20,shift=22,bend=18) {
  const {polygon,rectangle}=c.use('core');
  const band=(index,width)=>{
    const points=[];
    for(let t=-160;t<=160;t+=4) {
      const u=(index+width)*128/3+shift+bend*Math.sin((t+phase)*Math.PI/64);
      points.push([(u+t)/2,(u-t)/2]);
    }
    return points;
  };
  let face=rectangle(0,0,128,128,'f8edc0');
  for(let i=-1;i<=7;i++) {
    const edge=band(i,0);
    face+=polygon(edge.concat(band(i,0.47).reverse()),'f3e5ad');
    face+=polygon(edge.concat(band(i,0.14).reverse()),'f4e5a1');
  }
  return face;
}

for(const gravel of [true,false])add('suspicious_'+(gravel?'gravel':'sand')+'_open',c=>{
  const {facets,polygon}=c.use('core');
  const base=gravel?c.use('granular')({stones:51,segmented:true,color:'978787',seed:317,depth:24}):dunes(c);
  const hole=[[23,24],[53,39],[84,27],[99,15],[89,55],[109,93],[77,81],[43,92],[19,113],[34,69]];
  const edge=hole.map(([x,y])=>[64+(x-64)*0.76,64+(y-64)*0.78]);
  return base+facets(hole,edge,gravel?'635958':'e1cb83',-30,gravel?'403738':'c5a571')+
    polygon([[39,68],[44,51],[79,38],[85,58],[72,51],[51,61],[47,78]],gravel?'30282a':'b79566');
},{repeat:['x','y']});

const {random,move,turn,group,shade,bevel,rectangle,polygon,facets}=require('../core.cjs');
const {regular,compose}=require('../surface.cjs');
const {strap,disk,bolt}=require('../hardware.cjs');
const vegetation=require('../vegetation.cjs');
const crystal=require('../crystal.cjs');
const connected=require('../connected.cjs');
const control=require('../control.cjs');
const {carving}=require('../ribbon.cjs');
function bramble({seed,stage,density,color,depth}) {
  const roll=random(seed*173+581);
  const {ribbon}=carving(seed,0.56);
  const t=stage/7;
  const scale=0.22+t*0.78;
  const wood=shade(color,-12);
  const point=(x,y,w)=>[64+(x-64)*scale,128+(y-128)*scale,w];
  const tips=[];
  let body='';
  function cane(nodes,width) {
    const {band}=ribbon(nodes,width*(0.42+0.58*t));
    body+=band(-1,1,shade(wood,-depth))+band(-0.72,0.58,wood)+band(-0.65,-0.27,shade(wood,depth));
  }
  const forks=[];
  for(const sign of [-1,1,0]) {
    const x=64+sign*16;
    const knee=point(x+sign*(4+roll()*9),107+roll()*8,0.86);
    const fork=point(x+sign*3+roll()*10-6,84+roll()*9,0.7);
    const elbow=point(x+sign*13+roll()*9-7,67+roll()*9,0.47);
    cane([point(63+sign*7,139,1),knee,fork,elbow],sign?8:10);
    forks.push({fork,elbow});
    for(const [node,angle] of [[knee,sign*63-18],[fork,sign*76+23],[elbow,sign*48-42]]) {
      const leaf=polygon([[0,1],[-10,-8],[-8,-15],[-1,-22],[9,-13],[8,-6]],shade(color,-depth))+
        polygon([[0,-1],[-8,-8],[-6,-14],[-1,-19],[6,-12],[5,-6]],color)+
        polygon([[0,-2],[-7,-9],[-1,-18],[-2,-10]],shade(color,depth));
      body+=move(node[0],node[1],group('rotate('+angle+') scale('+scale+')',leaf));
    }
  }
  for(let i=0;i<density;i++) {
    const fraction=i/(density-1);
    const {fork,elbow}=forks[fraction<0.34?0:fraction>0.66?1:2];
    const low=density>4&&(i===0||i===density-1||i===3&&density>=7);
    const base=low?fork:elbow;
    const x=22+84*fraction+roll()*6-3;
    const height=low?69+roll()*10:25+Math.abs(fraction-0.5)*48+roll()*18;
    const end=point(x,height,0.28);
    const bend=[(base[0]+end[0])/2+(roll()-0.5)*18*scale,(base[1]+end[1])/2,0.72];
    cane([[base[0],base[1],1],bend,end],4.6);
    tips.push(end);
  }
  return {body,tips};
}
function growth(p) {
  const {species,stage,seed,color,accent,depth}=p;
  const t=stage/7,roll=random(seed);
  if(species==='Crystal') return crystal({seed,color:accent,height:27+88*t,count:1+2*Math.floor(2.1*t),spread:30});
  if(['Grain','Flower'].includes(species)) return vegetation({...p,plant:species==='Grain'?'crop':'flower',
    bloom:accent,density:p.density,bend:0.6});
  const hung=species==='Orchard';
  const bush=species==='Berries'?bramble(p):null;
  let body=bush?.body||'';
  const clusters=bush?bush.tips.length:hung?3:1;
  for(let i=0;i<clusters;i++) {
    const x=bush?bush.tips[i][0]:64+(i-(clusters-1)/2)*85/clusters;
    const y=bush?bush.tips[i][1]:hung?16+roll()*24:111-t*(50+roll()*39);
    const stem=hung?0:129;
    if(!bush) body+=polygon([[62,stem],[x-3,y],[x+2,y],[67,stem]],shade(color,-38));
    for(let j=0;j<5;j++) {
      const length=(bush?7:9)+(bush?10:14)*t+roll()*9;
      const c=shade(color,roll()*36-20);
      const leaf=polygon([[0,0],[-12,-9],[-10,-length+6],[0,-length],[12,-13],[9,-5]],shade(c,-depth))+
        polygon([[0,-2],[-9,-11],[-7,-length+6],[0,3-length],[7,-12]],c)+
        polygon([[0,-2],[0,3-length],[-6,-length+6],[-7,-12]],shade(c,depth));
      body+=move(x,y,group('rotate('+(j*72+roll()*36)+') scale('+(0.37+t*0.63)+')',leaf));
    }
    if(stage<3) {
      if(bush) {roll();roll();}
      continue;
    }
    const r=(species==='Berries'?4:9)+t*(species==='Root'?15:6);
    const tone=stage<5?'e8bbb6':stage<6?shade(color,39):accent;
    const u=x+roll()*9-4,v=species==='Root'?128-r*0.22:y+(hung?24:6);
    if(hung) body+=polygon([[x-2,y],[x+2,y],[u+2,v],[u-2,v]],shade(color,-35));
    if(stage<5) {
      const size=bush?0.29+0.54*t:1;
      for(let j=0;j<5;j++) body+=move(u,v,group('rotate('+72*j+')',disk(0,-6*size,6*size,tone,5,25,2*size)));
      body+=disk(u,v,4*size,'eab347',5,25,size);
    } else body+=disk(u,v,r,tone,7,40,r*0.32,0.2)+
      polygon([[u-r*0.6,v-1],[u-r*0.36,v-r*0.58],[u+2,v-r*0.47],[u-1,v]],'fff1cc',0.56);
  }
  return body;
}
function bonds(p) {
  const {color,depth,seed,bond,grout,wear}=p;
  let body=rectangle(0,0,128,128,grout);
  function unit(x,y,w,h) {
    const a=(x+256)%128,b=(y+256)%128;
    const roll=random((a*37+b*137+seed*541)>>>0);
    const c=shade(color,(roll()-0.5)*p.variation);
    const lip=2+roll()*1.4;
    const n=w*(0.28+roll()*0.42);
    const cut=wear*(1+roll()*5);
    const corners=[[1,2],[w-3,0],[w-0.4,2],[w-1,h-3],[w-4,h-1],[2,h-0.4],[0,h-3]];
    const inset=corners.map(([u,v])=>[lip+u*(w-2*lip)/w,lip+v*(h-2*lip)/h]);
    let face=facets(corners,inset,c,depth)+polygon([[n-7,h-3],[n-2,h-lip-cut],[n,h-3-cut*0.5],
      [n+7,h-3],[n+3,h-1],[n-4,h-1]],shade(c,-depth*0.7));
    if(p.wood) for(let j=0;j<3;j++) {
      const v=5+roll()*(Math.min(w,h)-10),u=Math.max(w,h);
      const grain=[[4,v],[u*0.52,v-2],[u-5,v+1],[u*0.54,v-0.6]];
      face+=polygon(w>h?grain:grain.map(([a,b])=>[b,a]),shade(c,j?-depth:depth),0.48);
    }
    body+=move(x,y,face);
  }
  for(let y=-64;y<128;y+=16) for(let x=-64;x<128;x+=16) {
    const i=x/16+4,j=y/16+4;
    if(bond==='Herring') {
      if((i+j)%4===0) unit(x,y,32,16);
      if((i+j)%4===2) unit(x,y,16,32);
    } else if(bond==='Basket') {
      if((Math.floor(i/2)+Math.floor(j/2))%2===0) {
        if(i%2===0) unit(x,y,32,16);
      } else if(j%2===0) unit(x,y,16,32);
    } else if(bond==='Flemish') {
      if((i+j*2)%4===0) unit(x,y,48,16);
      if((i+j*2)%4===3) unit(x,y,16,16);
    } else if(bond==='Ashlar') {
      if(j%2===0&&(i+j)%4===0) unit(x,y,64,32);
    } else if(bond==='Stack') {
      if(i%2===0&&j%2===0) unit(x,y,32,32);
    } else if((i+j)%2===0) unit(x,y,32,16);
  }
  return body;
}
function track(p) {
  const {style,color,trim,accent,depth:d,gauge,angle,ties,active}=p;
  const bend=style==='Curve';
  let body='';
  for(let i=0;i<ties;i++) {
    const pos=(i+0.5)/ties;
    const wood=shade(color,Math.sin(p.seed+i*43)*6);
    const h=74/ties;
    const tie=bevel(8,-h/2,112,h,3,2,wood,d)+
      polygon([[12,2],[39,-1],[69,2],[40,1]],shade(wood,-d));
    body+=bend?group('rotate('+90*pos+' 128 128)',move(0,128,tie)):move(0,128*pos,tie);
  }
  const lit=active?accent:shade(accent,-99);
  if(style==='Detector') body+=bevel(42,28,44,72,6,5,trim,d)+disk(64,64,17,lit,6,d);
  if(style==='Powered'||style==='Activator') body+=strap(10,54,108,20,trim,d)+
    disk(64,64,24,'39322e',6,d)+disk(64,64,18,trim,6,d)+disk(64,64,12,lit,5,45,3);
  const ribbon=(x,w,c)=>{
    if(!bend) return rectangle(x,0,w,128,c);
    const arc=u=>Array.from({length:7},(_,i)=>[128-(128-u)*Math.cos(i*Math.PI/12),
      128-(128-u)*Math.sin(i*Math.PI/12)]);
    return polygon(arc(x).concat(arc(x+w).reverse()),c);
  };
  for(const sign of [-1,1]) {
    const x=64+sign*gauge/2;
    body+=ribbon(x-9,18,'241e1e')+ribbon(x-7,14,shade(trim,-d))+ribbon(x-6,10,trim)+
      ribbon(x-6,2,shade(trim,d))+ribbon(x+3,1,shade(trim,10));
    if(style==='Powered') body+=ribbon(x-2,4,lit);
    if(style==='Freight') body+=ribbon(x-sign*15-3,6,shade(trim,-20));
  }
  return turn(angle,body);
}
function casing(p) {
  const {color,trim,accent,width,depth,port,active}=p;
  const rows=[];
  for(let y=0;y<3;y++) {
    const row=[];
    for(let x=0;x<3;x++) {
      let body=connected({surface:'plate',color,trim,accent,width,depth,joins:[y>0,x<2,y<2,x>0]});
      if(x===1&&y===1) {
        body+=bevel(10,10,108,108,15,6,trim,depth)+bevel(17,17,94,94,10,6,color,-depth);
        if(port==='Vent') for(let j=0;j<5;j++) body+=strap(29,29+j*15,70,11,trim,depth);
        else if(port==='Inlet'||port==='Outlet') {
          body+=disk(64,64,39,trim,8,depth)+disk(64,64,33,shade(color,-48),8,depth);
          body+=turn(port==='Inlet'?180:0,polygon([[54,88],[54,59],[40,59],[64,36],[88,59],[74,59],[74,88]],
            active?accent:shade(accent,-65)));
        } else body+=move(26,26,group('scale(0.59375)',control({instrument:port.toLowerCase(),color,trim,
          level:active?0.8:0.1,active,signal:accent})));
      }
      row.push(body);
    }
    rows.push(row);
  }
  return rows;
}
module.exports={growth,bonds,track,casing};

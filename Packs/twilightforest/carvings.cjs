'use strict';

function spiral(t) {
  // Five turns of the masonry spiral. Each step is 1.5 UV units on a 256-wide face.
  const tracks=[[128,128]];
  for(let j=0;j<10;j++) {
    const step=(20+24*Math.floor(j/2))*(j%2?-1:1);
    const y=tracks.at(-1)[1];
    tracks.push([128+step,y],[128+step,128+step]);
  }
  tracks.push([244,12]);
  let body=t.rectangle(0,0,256,256,'242224');
  for(let i=tracks.length-1;i>0;i--) {
    const first=tracks[i],last=tracks[i-1],value=t.shade('2f2c2f',i*4.8);
    const [x,y]=first,[a,b]=last;
    const w=Math.abs(a-x),h=Math.abs(b-y);
    body+=t.bevel(Math.min(x,a)-11,Math.min(y,b)-11,w+22,h+22,5,5,value,21);
  }
  return {body,w:256};
}
function shaft(t,shadow) {
  let body=t.fill('211f23');
  if(shadow) {
    const rim=t.rectangle(0,0,22,128,'363438')+t.rectangle(0,0,14,128,'525052')+
      t.polygon([[0,0],[8,0],[6,42],[8,61],[5,64],[7,128],[0,128]],'757377');
    return body+rim+t.turn(180,rim);
  }
  for(let i=0;i<6;i++) {
    const y=i*24;
    const color=t.shade('898789',-i*17);
    body+=t.rectangle(0,y,128,24,color)+t.rectangle(0,y,128,5,t.shade(color,12))+
      t.polygon([[0,y+17],[29,y+18],[54,y+14],[55,y+17],[103,y+19],[128,y+17],[128,y+24],[0,y+24]],
        t.shade(color,-20));
  }
  return body;
}

function terror(t,type) {
  const bed=t.use('rock')({color:'717070',depth:7});
  const incision=(p,width=15)=>t.cut(p,width+5,'5c5a5b',10,{edge:true})+
    t.cut(p,width,'888586',17,{edge:true});
  const bend=incision([[0,32],[19,32],[42,38],[74,55],[83,84],[96,105],[96,128]]);
  const curl=incision([[0,96],[14,96],[25,103],[32,114],[32,128]]);
  if(type==='arcs_end')return bed+t.disk(64,64,53,'6c696b',9,-21,10)+
    t.disk(64,64,33,'868485',9,17,6)+t.disk(64,64,15,'6f6e6e',7,-14);
  if(type.startsWith('arcs_side')) {
    const bridge=incision([[0,32],[21,32],[37,46],[87,46],[106,32],[128,32]]);
    return bed+t.turn(type.endsWith('b')?90:0,bridge+t.turn(180,bridge));
  }
  if(type.startsWith('lines')) {
    const diagonal=incision([[0,32],[32,0]])+incision([[0,96],[96,0]])+
      incision([[32,128],[128,32]])+incision([[96,128],[128,96]]);
    return bed+t.turn(type.endsWith('b')?90:0,diagonal)+t.disk(64,64,14,'807d7b',6,17);
  }
  const pair=bend+curl;
  const values={a:0,b:90,c:180,d:270};
  const opposite=incision([[32,0],[32,16],[47,35],[83,44],[97,63],[110,96],[128,96]])+
    incision([[96,0],[96,11],[114,32],[128,32]]);
  return bed+t.turn(values[type.at(-1)],pair+opposite);
}

function column(t,type) {
  const bed=t.use('rock')({color:'828081',depth:10});
  const border=t.trim({color:'838082',width:8,depth:27,edges:[true,false,true,false]});
  const cap=t.inset(13,13,102,102,'89878a',8);
  if(type==='stone_pillar_end')return bed+cap+t.disk(64,64,36,'8c898b',8,20,8);
  if(type==='stone_pillar_side')return bed+t.turn(90,border)+[26,64,102].map(x=>
    t.cut([[x,0],[x,128]],18,'969497',30,{edge:true})).join('');
  if(type==='twisted_stone_cap_end')return bed+t.edge('898689',9);
  if(type==='twisted_stone_end')return bed+cap+t.inset(38,38,52,52,'838082',7);
  if(type==='twisted_stone_cap_side')return bed+border+t.rectangle(0,11,128,5,'5f5d60')+
    t.rectangle(0,112,128,5,'969496');
  const twisted=type==='twisted_stone_pillar';
  let body=bed;
  for(let i=-2;i<4;i++) {
    const x=i*32;
    const nodes=[[x,128],[x+64,0]];
    body+=t.cut(nodes,twisted?25:19,twisted?'898688':'8e8a8d',twisted?24:20,{edge:true});
  }
  return body;
}
function slider(t) {
  const color='a77851';
  return t.clip(0,40,128,48,t.use('timber')({color,bark:true})+
    t.rectangle(0,40,128,8,'43281c')+t.rectangle(0,80,128,8,'382014')+
    t.cut([[0,60],[21,60],[45,57],[74,60],[109,60],[128,60]],16,'bd8e60',26,{edge:true}));
}

module.exports=add=>{
  for(const [name,angle] of Object.entries({down:0,left:90,up:180,right:270})) {
    add('spiral_inner_'+name,t=>t.turn(angle,shaft(t,false)));
  }
  add('spiral_shadow_x',t=>shaft(t,true));
  add('spiral_shadow_z',t=>t.turn(90,shaft(t,true)));
  add('stone_spiral_large',spiral);
  for(const kind of ['curves_a','curves_b','curves_c','curves_d','arcs_end','arcs_side_a','arcs_side_b',
    'lines_a','lines_b'])add('terrorcotta_'+kind,t=>terror(t,kind));
  for(const name of ['stone_pillar_end','stone_pillar_side','twisted_stone_cap_end','twisted_stone_end',
    'twisted_stone_cap_side','twisted_stone_pillar','twisted_stone_side'])add(name,t=>column(t,name));
  add('slider_h',slider,'cutout');
  add('slider_h_90',t=>t.turn(90,slider(t)),'cutout');
  add('slider_v',t=>t.turn(-90,slider(t)),'cutout');
  add('slider_top',t=>t.bevel(40,40,48,48,0,7,'4b2d1c')+t.bevel(48,48,32,32,2,5,'b28259'),'cutout');
};

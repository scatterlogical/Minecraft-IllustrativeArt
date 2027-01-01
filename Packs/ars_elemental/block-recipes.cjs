'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const contract=require('./model-inputs.json');

function prism(ctx,name) {
  const {use}=ctx;
  const jewel=use('production/a')(ctx,{ns:'ars_elemental',key:name});
  if(!['arc_prism','homing_prism'].includes(name))return jewel;
  // The lens item uses the centre of this sheet. The block samples six 14-unit squares in a 64-unit map.
  const faces=[[0,0,3.5,3.5],[0,3.5,3.5,7],[3.5,0,7,3.5],[3.5,3.5,7,7],[3.5,10.5,0,7],[10.5,0,7,3.5]];
  const paint=use('extension/uv').place(faces,()=>jewel);
  return jewel+use('surface').compose({body:paint,opacity:0.86});
}

function upstream({use},element,cap,glow,t) {
  const colors={
    water:['489ba6','18396b','86dfdf'],air:['f6edcc','e4c35b','fffaad'],magma:['7b2210','350b0e','ff8c19']
  };
  const [color,shadow,light]=colors[element];
  const {shade,polygon,turn,spiral,move}=use('core');
  const pulse=Math.round(Math.sin(t*2*Math.PI)*18);
  let body=glow?'':use('cut')({finish:'polished',color,depth:15,width:7});
  if(cap){
    const segment=polygon([[51,15],[64,5],[77,13],[72,18],[64,14],[56,20]],light);
    for(let i=0;i<4;i++)body+=turn(90*i,segment);
    if(!glow)body+=spiral(64,67,48,48,2,6,shadow,0.5);
    return body+spiral(64,63,48,48,2,6,shade(light,pulse),0.5);
  }
  const down=element==='water';
  const arrow=polygon([[13,77],[64,32],[115,77],[94,79],[64,55],[32,80]],shade(light,pulse))+
    polygon([[13,77],[64,32],[64,40]],'fff9ba')+polygon([[37,86],[64,65],[92,85],[62,96]],light);
  if(!glow)body+=turn(down?180:0,move(0,4,polygon([[9,81],[64,25],[120,81],[64,103]],shadow)));
  return body+turn(down?180:0,arrow);
}

function archwood({use},index,stripped,t) {
  const {shade,move,spiral}=use('core');
  const color=stripped?'77716c':'565449';
  const wood=use('timber')({color,bark:true,angle:90,depth:stripped?10:17,boards:6,grain:1,seed:57+index});
  const gold=shade(stripped?'a99650':'dcc23c',Math.round(35*Math.sin(t*Math.PI*2)));
  const x=[51,76,43,66][index],y=[74,45,52,87][index];
  const {band}=use('ribbon').carving(52+index,0.66).ribbon([
    [60,-8,1],[60,8,1],[x+16,y-31,0.94],[x+28,y,0.82],[x+11,y+23,0.74],[60,118,1],[60,136,1]
  ],6,{edge:true});
  return wood+band(-1.25,1.5,'40362e')+band(-0.98,1,gold)+move(x-64,y-64,
    spiral(64,68,28,28,1.72,7,'44392f',0.38)+spiral(64,65,28,28,1.72,7,gold,0.38));
}

function artifact({use},name,color) {
  const {rectangle,bevel,polygon,shade}=use('core');
  const gilding='d9b758';
  let body=rectangle(0,0,128,128,shade(color,-23));
  if(name==='spell_mirror') {
    body=rectangle(0,0,128,128,gilding)+bevel(0,0,24,32,2,3,'fcdf8d')+bevel(0,32,24,32,2,3,'fff2df');
    body+=use('extension/uv').place([[3,0,8,9],[8,0,13,9]],()=>use('glass')({
      color:'e4fbfb',trim:'b48938',width:9,shine:0.51,opacity:0.8
    }));
    return body;
  }
  if(name==='siren_shrine') {
    for(const [x,y,w,h]of [[0,3,30,119],[31,0,40,74],[73,0,52,90],[34,76,36,48],[74,93,50,35]]) {
      body+=bevel(x,y,w,h,3,3,color,20)+polygon([[x,y+h],[x+6,y+13],[x+w-6,y+4]],shade(color,25),0.52);
    }
    return body;
  }
  // Relays have a cluster of four stone faces and separate fine metalwork.
  body=rectangle(0,0,128,128,'d8b94e');
  for(const x of [0,35])for(const y of [0,35]) {
    body+=bevel(x,y,35,35,1,3,shade(color,20),31)+bevel(x+4,y+4,27,27,5,4,color,25);
  }
  return body;
}

module.exports=collection(contract,face=>{
  const solid=(name,draw)=>face(name,'opaque',draw);
  const open=(name,draw)=>face(name,'cutout',draw);
  for(const type of ['acc','arc','chaining','dec','homing','pierce','rainbow','spell']) {
    const name=type==='spell'?'spell_prism_base':type+'_prism';
    solid(name,ctx=>prism(ctx,name));
  }
  for(const element of ['air','water','magma'])for(const suffix of ['','_top']) {
    const key=element+'_upstream'+suffix;
    solid(key,(ctx,i,t)=>upstream(ctx,element,!!suffix,false,t));
    if(element==='magma')open(key+'_e',(ctx,i,t)=>upstream(ctx,element,!!suffix,true,t));
  }
  solid('mermaid_rock',ctx=>ctx.use('production/a')(ctx,{ns:'ars_elemental',key:'mermaid_rock'}));
  for(const [name,color]of Object.entries({
    air_relay:'ebd263',fire_relay:'dc5640',water_relay:'5d92d2',earth_relay:'72c779',
    spell_mirror:'eeeedd',siren_shrine:'338f89'
  }))open(name,ctx=>artifact(ctx,name,color));
  for(const plant of [false,true]){
    const name='source_vines'+(plant?'_plant':'');
    for(const part of ['','_lit','_lit_e','_lit_s']){
      face(name+part,part==='_lit_s'?'opaque':'cutout',({use})=>use('composition/grove').vine({
        color:'176348',berry:'871f9d',end:!plant,lit:!!part,seed:7,
        layer:part.endsWith('_e')?'emission':part.endsWith('_s')?'specular':'base'
      }));
    }
  }
  for(const emission of [true,false])open(emission?'sparkflower_e':'sparkflower',({use})=>{
    const {polygon,turn}=use('core');
    const {leaf,branch,fruit}=use('composition/grove');
    let body=emission?'':branch(9,[[64,129,1.3],[59,88,1],[64,55,0.64]],8,'968234')+
      leaf(63,125,'888238',-42,1.63)+leaf(62,114,'a39437',49,1.64);
    for(let i=0;i<8;i++)body+=turn(i*45,polygon([[62,65],[56,43],[65,24],[70,44],[68,62]],'ffdf68'));
    return body+fruit(64,62,'fff286',15);
  });
  open('everfull_urn',({use})=>{
    const {bevel,rectangle}=use('core');
    const {strap,tube}=use('hardware');
    return rectangle(0,0,128,128,'98523d')+bevel(0,0,72,72,0,6,'aa6350',26)+
      strap(-4,64,80,8,'b4794f',18)+bevel(0,72,56,56,0,6,'9b5442',25)+
      bevel(11,83,34,34,6,5,'401f27',-24)+strap(53,72,55,16,'c4794e',25)+
      tube(56,88,48,32,'8e4738',25);
  });
  open('everfull_urn_0',({use},i)=>{
    const {rectangle,bevel,polygon}=use('core');
    const {strap}=use('hardware');
    const band=i?'ce8560':'b26a50';
    return rectangle(0,0,128,128,'94503f')+bevel(0,0,96,72,0,5,'ac6150',21)+
      strap(-4,6,104,9,'cb8458',19)+strap(-4,59,104,8,'7d4135',19)+
      polygon([[0,31],[25,31],[45,46],[72,23],[85,32],[96,32],[96,39],
        [82,39],[72,32],[45,55],[23,38],[0,38]],band);
  });
  for(let i=0;i<3;i++){
    open('yellow_archwood_leaves'+(i?'_'+i:''),({use})=>use('foliage')({
      form:'maple',color:'caa724',size:1.04,seed:15+i*28,density:6,variation:40
    }));
    open('archfruit/flashing_archfruit_pod_'+i,({use})=>{
      const {bevel,rectangle}=use('core');
      const [w,h]=[[32,32],[28,48],[36,64]][i];
      let body=rectangle(0,0,128,128,'857732');
      for(let row=0;row<2;row++)for(let col=0;col<3;col++){
        const u=col*w,v=row*h;
        body+=bevel(u,v,w,h,4,4,'3f78a7',35)+bevel(u+6,v+7,w-12,h-15,5,4,'78b8ee',30);
        body+=use('core').polygon([[u+6,v+9],[u+11,v+5],[u+w-6,v+4],[u+8,v+h/2]],'aad8ff');
      }
      if(i) {
        const crown=i===1?24:32;
        body+=bevel(crown,h,crown,crown,4,3,'af8522')+bevel(crown+4,h+4,crown-8,crown-8,2,3,'eac84c');
        body+=rectangle(0,h+crown+1,128,4,'b89c34');
      }
      return body;
    });
  }
  open('yellow_archwood_sapling',({use})=>use('composition/grove').sapling(45,'716660','c8aa27','f4d726'));
  for(const name of ['archwood_log_top','yellow_archwood_log_top','stripped_archwood_log_top']) {
    solid(name,({use})=>use('timber')({color:name.startsWith('yellow')?'7e7c6e':'766d7e',
      endgrain:true,seed:name.startsWith('stripped')?49:7,depth:20}));
  }
  for(let index=0;index<4;index++)for(const stripped of [false,true]) {
    const name=(stripped?'stripped_':'')+'yellow_archwood_log'+(index?'_'+index:'');
    solid(name,(ctx,i,t)=>archwood(ctx,index,stripped,t));
  }
});

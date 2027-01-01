'use strict';
function leaf({p,shade,move,group},x,y,lean,c,scale=1) {
  return move(x,y,group('rotate('+lean+') scale('+scale+')',
    p([[0,0],[-1.45,-1.4],[-1.17,-2.8],[0.17,-4.03],[1.36,-2.37],[1.1,-0.8]],shade(c,-31))+
    p([[0,-0.36],[-1.12,-1.57],[-0.88,-2.72],[0.13,-3.68],[1.03,-2.38],[0.79,-1.07]],c)+
    p([[-0.96,-1.72],[-0.78,-2.72],[0.15,-3.59],[-0.21,-1.55]],shade(c,23))));
}
function bloom(k,x,y,c,r) {
  return k.repeat(5,i=>k.spin(72*i,x,y,k.p([[x,y],[x-r*0.52,y-r*0.68],
    [x-r*0.07,y-r],[x+r*0.44,y-r*0.75]],k.shade(c,-18+i*8))))+k.disk(x,y,r*0.32,'ffe484',5);
}
function flax(k,stage,top) {
  const c=['5e9735','57942f','629b2e','4f8b2a','558731','6a872d','85822c','817e23'][stage];
  const h=top?[0,0,0,0,4.2,7.8,13.7,15.71][stage]:[5.9,10.6,13.5,15.6,16,16,16,16][stage];
  const tip=16-h;
  const crop=top||stage<4;
  let body=k.path('M7.4 16L8.07 '+(16-h*0.37)+'L7.2 '+(16-h*0.66)+'L7.45 '+tip+
    'h1.1L8.2 '+(16-h*0.66)+'L9.16 '+(16-h*0.37)+'L8.6 16Z',k.shade(c,-23));
  const count=Math.floor(h/1.87);
  for(let i=0;i<count;i++) {
    const y=15.61-i*1.86;
    body+=leaf(k,8+0.47*Math.sin(i*0.74),y,(i%2?-1:1)*(64-i%3*6),k.shade(c,(i%3-1)*9),
      Math.min(1.26,(y-tip)*0.36));
  }
  if(crop)body+=leaf(k,8,tip+2,8,c,0.49);
  if(top&&stage===7)for(const [x,y] of [[4.7,5.39],[10.26,2.62],[10.63,7.84]]) {
    body+=k.line('M8 '+(y+3.49)+'L'+x+' '+y,'646b28',0.53)+bloom(k,x,y,'359ebc',2.05);
  }
  return k.crop(body,[0,0,16,16]);
}
function herbs(k,name,c,flower) {
  if(name==='grass'||name==='tall_grass')return k.crop(k.tile('vegetation',{plant:'grass',
    color:c,density:name==='grass'?8:13,stage:name==='grass'?4:5}),[0,6,16,10]);
  if(name==='sugar_cane')return k.repeat(5,i=>{
    const top=[10,7,10,8,11][i],x=1.24+2.84*i;
    return k.tube(x,top,1.86,16-top,'92bd5b',21)+k.band(x,top+2.3,1.86,0.56,'5a882b')+
      leaf(k,x+0.97,top+2.5,i%2?-41:44,'aebe61',0.66);
  });
  if(name==='sunflower'||name==='peony'||name==='rose_bush') {
    const count=name==='rose_bush'?3:2;
    return k.repeat(count,i=>{
      const x=count===3?i*4.51-0.65:i*6-1.15;
      return k.fit(x,6+i%2*1.58,count===3?8:12,10-i%2*1.58,k.use('vegetation')({
        color:c,bloom:flower,heart:name==='sunflower'?'b2691a':k.shade(flower,-42),seed:33+i*7,
        petals:name==='sunflower'?11:6,depth:19}));
    });
  }
  let bush='';
  for(let i=0;i<3;i++) {
    const x=[3.5,7.6,12.26][i],y=[10.5,8.59,10.89][i],stem=k.shade(c,-31);
    bush+=k.line('M'+x+' 16l-0.44 -2.91L'+x+' '+y,stem,0.74);
    for(let j=0;j<4;j++)bush+=leaf(k,x,16-j*1.28,(j%2?1:-1)*(63-j*9),k.shade(c,(j-2)*7),0.98);
    if(name==='lilac')bush+=k.repeat(4,j=>bloom(k,x+(j%2-0.5)*1.07,y-j*0.56,flower,0.86));
    if(name==='berries'||name==='cave_vine')bush+=k.disk(x+0.44,y+2.4,1.22,flower,6,34)+
      k.p(k.regular(x+0.21,y+1.94,0.46,5),k.shade(flower,73));
  }
  if(name==='pitcher')bush+=k.p([[6.22,10.35],[7.56,6.07],[9,6.21],[10.12,10],[8,13]],'298d96')+
    k.disk(8.32,8.47,2.16,'64b4de',6)+k.disk(8.32,7.49,0.95,'7849b1',6);
  return k.crop(bush,[0,6,16,10]);
}
function vine(k,c) {
  // The model wraps the top, six-unit short edge and sixteen-unit front separately.
  let body='';
  for(const [y,w,h] of [[0,16,6],[8,6,4],[12,16,4]]) {
    const roll=k.random(37+y);
    let row='';
    for(let i=0;i<w;i+=2) {
      const x=i+roll()*1.1;
      row+=k.line('M'+x+' 0l1.1 1.3 -0.7 1.2',k.shade(c,-25),0.46)+
        leaf(k,x+1,1.4,130+roll()*70,k.shade(c,(roll()-0.5)*19),0.44+roll()*0.48);
    }
    body+=k.move(0,y,k.crop(row,[0,0,w,h]));
  }
  return body;
}
function salt(k,top,long) {
  const h=long?32:16;
  let body='';
  for(let i=0;i<4;i++) {
    const x=1.2+i*4,y=h*(0.54+0.44*Math.sin(1.12*i+0.26)**2);
    body+=k.p([[x-1.22,0],[x+1.97,0],[x+0.52,y*0.61],[x+1.37,y-1.28],[x-0.3,y],
      [x-0.98,y*0.83],[x-0.41,y*0.47]],'c79b8c')+
      k.p([[x-1.19,0],[x+0.54,0],[x-0.12,y*0.58],[x+0.56,y-1.16],[x-0.3,y],
        [x-0.98,y*0.83],[x-0.41,y*0.47]],'f5d9cd')+
      k.p([[x-0.6,2],[x+1.64,0.7],[x+0.22,4.91]],'fdf4eb');
  }
  return k.move(0,long&&!top?-16:0,body);
}
module.exports=(add,cut)=>{
  for(let stage=0;stage<=7;stage++) {
    cut('flax_bottom_'+stage,k=>flax(k,stage,false));
    if(stage>=4)cut('flax_top_'+stage,k=>flax(k,stage,true));
  }
  cut('flax_pot',k=>k.fit(2,2,12,14,k.use('vegetation')({bloom:'407da8',color:'859145',heart:'d3b858'})));
  cut('wild_flax',k=>k.tile('vegetation',{plant:'grass',density:11,stage:6,color:'798631'})+
    k.repeat(3,i=>k.fit(4.3*i-0.21,i===1?0:3,8,i===1?16:13,
      k.use('vegetation')({color:'837d2a',bloom:'4689af',heart:'dfb953',petals:5}))));
  // The diagnostic texture is the invalid upper half of single-height stages. Keep a visible warning.
  add('flax_seal',k=>k.fill('1c0b25')+k.p(k.regular(8,8.9,8.2,3),'9e44de')+
    k.panel(7.14,5.2,1.72,4.09,'260e31')+k.disk(8,11,0.81,'260e31',6));
  add('flax_block',k=>k.tile('timber',{color:'999039',bark:true,angle:90,boards:14,depth:15,grain:0})+
    k.band(0,3,16,1.89,'284c51')+k.band(0,11,16,1.89,'284c51'));
  for(const top of [false,true])add('flax_block_'+(top?'top':'bottom'),k=>k.tile('organic',{
    tissue:'scales',density:8,depth:13,color:top?'898337':'71692a'}));
  add('fodder',k=>k.tile('timber',{color:'ac8839',bark:true,angle:90,boards:16,depth:13,grain:1}));
  add('sugar',k=>k.tile('rock',{color:'e5dfee',count:37,depth:13,openPlanes:false,roughness:0.16}));
  add('feather_block',k=>k.tile('organic',{tissue:'scales',density:5,depth:12,color:'c6c2b8'}));
  cut('barnacles',k=>{
    const roll=k.random(82);
    return k.repeat(9,i=>{
      const x=i%3*5.25+2.5+roll(),y=Math.floor(i/3)*5.2+2.4+roll(),r=0.91+roll()*1.34;
      return k.disk(x,y,r,'b6b4a4',7)+k.disk(x,y-0.22,r*0.61,'575448',6,-29);
    });
  });
  cut('salt/salt_flower',k=>salt(k,true,false));
  for(const top of [true,false])cut('salt/salt_flower_long_'+(top?'top':'bottom'),k=>salt(k,top,true));
  const entries={berries:['245123','c61d2e'],cave_vine:['728137','ffa42b'],grass:['a2a2a2'],
    large_fern:['979797'],lilac:['518137','b373c1'],peony:['426c2b','e5ade7'],pitcher:['729956'],
    rose_bush:['416928','bb141d'],sugar_cane:['91af44'],sunflower:['69862f','ffd037'],
    tall_grass:['999999'],twisting_vine:['108782'],vine:['8c8c8c'],weeping_vine:['9b1e12']};
  for(const [name,[c,flower]] of Object.entries(entries)) {
    const prefix='plants/simple/potted_'+name;
    cut(prefix,k=>herbs(k,name,c,flower));
    if(name.endsWith('vine')||['berries','peony','rose_bush'].includes(name))cut(prefix+'_vine',k=>vine(k,c));
  }
  for(const [type,c] of Object.entries({honeydew:'a1b446',squash:'d8a32d',cantaloupe:'8c9243'})) {
    cut('plants/'+type+'_block',k=>k.r(11,6,5,10,c)+k.repeat(3,i=>k.tube(11+i*1.66667,11,1.66667,5,
      k.shade(c,26),23))+k.disk(13.5,8.5,2.44,c,8)+k.bolt(13.5,8.5,0.81,'577021'));
  }
  cut('flower_box_top',k=>k.crop(k.timber('754627',2)+k.band(0,0,16,1,'583619')+
    k.band(0,10,16,1,'50301c'),[0,0,16,6],[0,10,16,6]));
  cut('flower_box_sides',k=>k.crop(k.timber('805032',2),[0,0,6,6],[0,10,16,6])+
    k.band(12,0,2,2,'55311d')+k.tube(11,2,1,4,'55311d',17)+k.tube(14,2,1,4,'55311d',17)+
    k.tube(10,6,1,4,'55311d',17)+k.tube(15,6,1,4,'55311d',17));
  const confetti=['c62d2d','e89a29','3b78b2','48a339','b64ce5','f2df25'];
  cut('confetti_litter',k=>{
    const roll=k.random(114);
    return k.repeat(16,i=>k.move(i%4*4+0.58+roll(),Math.floor(i/4)*4+1.04+roll(),
      k.spin(roll()*132,1.14,1,k.p([[0,0],[2.51,0.48],[1.77,2.14],[0.16,1.51]],confetti[i%6])+
        k.p([[0,0],[2.51,0.48],[0.82,1]],'ffffff',0.32))));
  });
  add('pignata',k=>k.fill('ae3d85')+k.repeat(7,i=>{
    const c=['9c28ad','c552c7','4981dc','ebbd38','c14499','8e2f9e','cd50c7'][i];
    return k.repeat(6,j=>k.move(j*2.67,i*2.29,k.p([[0,0],[2.7,0],[2.7,2.59],[1.57,3.04],[0,2.31]],
      k.shade(c,j%2?13:-7))));
  }));
};

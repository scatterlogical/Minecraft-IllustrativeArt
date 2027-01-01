'use strict';
function batSheet(k) {
  const {p,r,panel,disk,pen,repeat}=k;
  // 64-unit layout. The ear, foot and both membrane islands are mirrored by the model.
  const brown='4f3c2d';
  const fur=(x,y,h)=>r(x,y,6,h,brown)+repeat(4,i=>{
    const u=x+i*1.5;
    return p([[u,y],[u+1.56,y],[u+1.39,y+h*0.6],[u+1.01,y+h*0.75],[u+0.26,y+h*0.41]],
      i%2?'594432':'645140');
  })+p([[x,y+h],[x+1.3,y+h-2],[x+3.9,y+h-0.72],[x+5.97,y+h-1.23],[x+6,y+h]],'37271f');
  let body=repeat(4,i=>fur(i*6,6,6)+fur(i*6,22,12))+repeat(2,i=>fur(i*6+6,0,6)+fur(i*6+6,16,6))+
    repeat(2,i=>disk(7.05+i*3.9,8.82,0.99,'1d1818',7)+disk(7.04+i*3.9,8.59,0.52,'fff7ce',6))+
    panel(8,9,2,1.6,'302021',0.32)+panel(1,13,12,2,brown)+
    p([[25,0],[31,0],[32,1],[32,5],[24,5],[24,1]],brown)+panel(26,1,3,4,'9b6251',0.59)+
    p([[3,41],[3,37],[4,35],[8,35],[9,37],[9,41],[7,40],[6,38],[5,40]],'392920');
  body+=p([[43,2],[45,1],[49,2.48],[53,1.84],[53,17],[50,14.28],[43,11.8]],'2b1f19')+
    p([[43,3.69],[46,2.16],[49.36,3.47],[53,2.84],[53,15.2],[49,12.96],[43,10.79]],'67503d')+
    pen('M53 14L46 3.41 43 4.79','473626',0.78)+
    p([[25,27],[25,22],[27,19],[33,16.6],[33,28.16],[30,25.82],[27,26.45],[26,28]],'281a14')+
    p([[26,24.99],[26,22.33],[28,19.83],[33,17.99],[33,26.52],[30,24.86]],'644e39')+
    pen('M33 18L29 21 26 25','8a6742',0.67);
  return k.atlas(body,64);
}
function web(k,name) {
  const corner=name==='cornered',half=['half','hanging','spooky','triangle','pyramid'].includes(name);
  const triangle=name==='triangle'||name==='pyramid';
  const x=corner?1.2:name==='chaotic'?6:8,y=corner?1.71:triangle?14.37:half?0.04:8;
  const ends=corner?[[16,0],[16,6],[11.3,10],[8.2,14.7],[0,16]]:
    triangle?[[0,0],[5.4,0],[10.3,0],[16,0]]:half?[[0,0],[0,6],[5.2,9],[12,8],[16,5.67],[16,0]]:
      [[0,0],[6.53,0],[12,0],[16,1.97],[16,8],[16,16],[10.54,16],[5,16],[0,13],[0,6]];
  const point=(i,f)=>[x+(ends[i][0]-x)*f,y+(ends[i][1]-y)*f];
  let b=k.repeat(ends.length,i=>k.pen('M'+x+' '+y+'L'+ends[i].join(' '),'e5f7f8',0.26));
  const roll=k.random(name==='spooky'?167:3921);
  for(let ring=1;ring<=6;ring++)for(let i=0;i<ends.length-(half||corner?1:0);i++) {
    if(name==='outlined'&&ring<5||name==='chaotic'&&roll()<0.37)continue;
    const f=ring/6.2,j=(i+1)%ends.length;
    const a=point(i,f),c=point(j,f),u=point(i,f*0.85),v=point(j,f*0.85);
    b+=k.pen('M'+a.join(' ')+'Q'+(u[0]+v[0])/2+' '+(u[1]+v[1])/2+' '+c.join(' '),'f6ffff',0.21);
  }
  if(name==='hanging'||name==='spooky')b+=k.repeat(5,i=>{
    const pos=point(i+1,0.62);
    return k.pen('M'+pos.join(' ')+'l0.3 4 -0.5 '+(2+roll()*4),'e0f7ff',0.22);
  });
  b+=k.disk(x,y,triangle?0.66:0.49,'fcffff',7,9);
  if(name==='spooky')b+=k.pen('M0 2L2 9 3 13M12 3L10 8 11 11','ffffff',0.25);
  return name==='pyramid'?k.move(0,8,k.scale(1,0.5,b)):b;
}
function lantern(k,name,lit) {
  const {p,shade}=k;
  const sun=lit?'f4a12a':'e07416';
  let b=k.fill(lit?'cd5e16':'bb4e10');
  const widths=[0,2,5.53,8,10.24,13.81,16];
  for(let i=0;i<6;i++) {
    const x=widths[i],w=widths[i+1]-x;
    b+=p([[x,1.2],[x+w*0.63,0],[x+w,2.1],[x+w,7.1],[x+w*0.84,14],[x+w*0.42,16],[x,13]],
      shade(sun,i%2?0:-17))+
      p([[x+w*0.63,0.6],[x+w,2.1],[x+w*0.81,12.62],[x+w*0.34,10.71]],shade(sun,8));
  }
  const gasp=name==='shocked'||name==='screaming';
  const eye=name==='evil'?[[1.12,2.37],[6.21,4.85],[5,7.34],[2.13,6.72]]:
    name==='friendly'?[[1.18,5.54],[3.1,1.89],[5.78,2.42],[6.05,5.68],[4.5,6.84],[4.25,4.08],[3,4.11]]:
    name==='smile'?[[1.4,3],[3.21,3.59],[4.96,3.3],[3.73,5.51],[3.61,8],[1.56,6.16]]:
    name==='screaming'?[[1.1,1.92],[5.53,4.69],[6.42,6.5],[2.37,6.04]]:
    k.regular(3.87,4.74,2.48,7,0.11);
  const mouth=gasp?(name==='shocked'?k.regular(8,11.08,3.58,9,0.22):
    [[1.19,12.2],[4.76,8.42],[7.59,9.21],[8.32,7.88],[13.6,9.01],[14.52,13.55],[11.41,15.12],
      [10.71,12.83],[8.1,13.02],[7.24,15.66],[4.11,14.84],[3.29,12.84]]):
    name==='evil'?[[2.56,13.6],[6.04,9.14],[9.82,8.91],[13.53,13.53],[11.31,14.39],[9.14,12.06],
      [6.91,11.33],[4.51,14.28]]:name==='friendly'?[[2.35,12.46],[4.51,9.28],[6.62,10.11],[8.31,8.88],
      [12.04,9.11],[14.02,12.72],[11.42,13.5],[10.26,11.29],[5.41,11.97],[4.87,14.31]]:
    [[1.66,9.16],[5.71,10.91],[11.31,10.58],[14.65,8.02],[12.33,12.7],[8.29,14.72],[4.18,13.82]];
  for(const shape of [eye,eye.map(([x,y])=>[16-x,y]).reverse(),mouth]) {
    const shrink=(f,u)=>shape.map(([x,y])=>[x*f+u[0]*(1-f),y*f+u[1]*(1-f)]);
    const center=[0,1].map(t=>shape.reduce((s,a)=>s+a[t],0)/shape.length);
    if(lit)b+=p(shrink(1.46,center),'ffdd69',0.21)+p(shrink(1.19,center),'ffdd69',0.36);
    b+=k.facets(shape,shrink(0.77,center),lit?'ffe772':'481300',lit?22:-21,lit?'fff4a9':'270902');
    if(lit)b+=p(shrink(0.54,center),'ffffed',0.69);
  }
  return b;
}
function potion(k) {
  const {tube,disk,panel,r,gleam}=k;
  const body=(x,y,c)=>tube(x,y,6,7,c,27)+disk(x+1.93,y+4.36,0.49,k.shade(c,49),5)+
    gleam(x+3.12,y+0.59,1.96,3.46,0.87)+gleam(x+1.12,y+4.19,0.87,1.27);
  return tube(0,0,2,4,'b85c31',26)+tube(2,1,4,6,'85bbdc',18)+gleam(3,1.24,1.88,3.06,0.85)+
    r(6,1,4,6,'27824e')+r(6,7,4,4,'80202f')+r(6,11,4,5,'192c62')+
    panel(6,1,4,6,'43b46d')+r(6,1,4,1,'55c97c')+body(10,0,'41c86e')+body(0,9,'2947bc')+
    panel(6,7,4,4,'b32a3e')+panel(6,11,4,5,'273c9b')+body(10,9,'bd182f');
}
module.exports=(add,cut)=>{
  cut('bat',batSheet);
  cut('green_potion',potion);
  for(const name of ['evil','friendly','screaming','shocked','smile'])for(const lit of [true,false]) {
    add((lit?'lit':'carved')+'_'+name+'_pumpkin',k=>lantern(k,name,lit));
  }
  cut('pumpkin_greenies',k=>k.tube(0,0,3,16,'57702d',21)+
    k.pen('M1 5L4.8 0.6 7.4 1.05 6.91 3.28 5.18 3.4 5.7 2.4M2 11L5.18 10.3 6 12 4.12 11.49 '+
      'M1 7L5.62 5.77 6.56 7.81','75882b',0.79)+
    k.sprig(9.63,6.66,1.11,-6.3,2.17,'647738')+k.leaf(10,3,5.93,1.46,1.58,'7c9229')+
    k.sprig(7.77,15.61,6.44,-5.36,2.36,'789036',7));
  for(const name of ['chaotic','cornered','half','hanging','outlined','spooky','triangle','pyramid']) {
    cut(name==='pyramid'?'cobweb_triangle':name+'_cobweb',k=>web(k,name));
  }
  for(const name of ['blank','happy','haunting','boo'])add('ghost_'+name,k=>{
    const d='283043',scary=name==='haunting';
    const base=k.fill('e2e7ef')+k.p([[0,16],[1,9.34],[8,3.2],[10,0],[14,0],[9.68,6.28],[3,12.3]],'eff3fa');
    const eye=k.disk(5.14,6.31,1.21,d,7);
    if(name==='blank')return base;
    const grin=scary?'M4 9L6 11 9 10 12 7 11 10 9 12 6 13Z':'M6 10L9 10.34 11.66 9.27 10.11 11.82 7 11.66Z';
    return base+(scary?k.pen('M3 3.13L6.31 6.32M9.21 6.65L12.2 3.78',d,1.26):eye+k.move(5.96,0,eye))+
      (name==='boo'?k.disk(8,10.5,1.72,d,7):k.path(grin,d));
  });
  const raw=k=>k.stone('858184',12,10);
  add('stone_plain_gravestone',raw);
  add('stone_outlined_gravestone',k=>raw(k)+
    k.scale(0.125,0.125,k.use('surface').trim({color:'8a8789',width:10,depth:21})));
  add('stone_text_plain_gravestone',k=>raw(k)+k.repeat(4,i=>{
    const w=[11.4,8.41,12.32,9.22][i];
    return k.repeat(4,j=>k.panel(8-w/2+j*w/4,2.31+i*3.04,w/4-0.33,1.21,'575458',0.19,-22));
  }));
};

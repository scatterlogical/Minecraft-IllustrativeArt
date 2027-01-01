'use strict';
const gold='f0b824';
const bulbs={green:'43c830',purple:'c93bdd',red:'df4235',blue:'4549df',yellow:'f0df39',orange:'fb9e37'};
const garlands=['blue','green','purple','red','yellow'];
function lights(k,color,stage) {
  // Six lamp islands including their terminals. String and garland quads read the last four columns.
  const {shade,panel,disk,r,gleam,repeat,tube,crop}=k;
  const wire='M14 0H16V1H15V5H14V11H15V14H16V16H14V15H13V11H12V5H13V1H14Z';
  let body=crop(k.fill('29412b')+k.pen('M15.8 -1L14.2 1 13.9 4.6 12.6 5.5 12.71 10.4 14 11.5 '+
    '14 14 15.6 16.5','47623a',0.57),wire);
  return body+repeat(6,i=>{
    const col=i%3,x=col*4,y=i<3?0:8,c=color||Object.values(bulbs)[i];
    const dim=stage===0?(color?col<2:col===0):stage===1&&col===2;
    const base=dim?shade(c,-66):c;
    return r(x,y,4,6,base)+panel(x,y,4,5.9,base,0.57)+
      disk(x+2,y+2.59,1.59,shade(base,dim?5:32),7,17)+
      (dim?'':disk(x+2,y+2.39,0.88,shade(c,77),6,8))+
      gleam(x+0.64,y+0.97,1.39,1.63,dim?0.12:0.78)+tube(x+1,y+6,2,2,shade(base,-26),22);
  });
}
function ornament(k,c) {
  const cap='777077';
  return k.r(0,0,5,5,cap)+k.panel(0,0,5,5,cap)+k.disk(2.5,2.5,1.55,'98949e',8)+
    k.r(1,8,3,1,cap)+k.tube(1,9,1,4,cap,21)+k.tube(3,9,1,4,cap,21)+
    k.crop(k.fill(k.shade(c,-29))+k.p([[4,5],[15,4],[16,11],[12,14],[7,14.6],[4,11]],c)+
      k.p([[4,9],[7,5],[11,4],[15,6],[10,7.2],[7.82,9.35],[4,12]],k.shade(c,24))+
      k.p([[6.1,8.34],[7.69,6.41],[10.27,6.1],[9.13,6.98],[7.87,7.17],[6.4,9]],'fff7fa',0.73)+
      k.gleam(13.15,10.41,1.16,1.78),'M5 4H15V5H16V15H15V16H5V15H4V5H5Z');
}
function paper(k,base,tie,top) {
  const {fill,shade,r,repeat,panel,star,p}=k;
  const pattern=repeat(2,i=>star(3.62+8.85*i,8.65,2.47,shade(base,-21),5,i?0.33:-0.12));
  const band=r(7,0,2,16,tie)+r(7.16,0,0.36,16,shade(tie,36))+r(8.67,0,0.33,16,shade(tie,-23));
  return fill(base)+panel(0,0,16,16,base,0.48)+
    (top?k.spin(90,8,8,band):pattern+panel(0,0,16,3,shade(base,9),0.38)+r(0,3,16,0.36,shade(base,-23)))+
    band+p([[0,13.15],[0,10.55],[5.5,0],[7.4,0]],'fffaea',0.07);
}
function plaid(k,c) {
  return k.fill(c)+k.repeat(4,i=>k.r(i*4,0,2.32,16,'32191c',0.21)+k.r(0,i*4,16,1.78,'4e2029',0.25)+
    k.r(0,i*4+2.1,16,0.29,'fff7ec',0.37)+k.r(i*4+2.88,0,0.29,16,'f7e7bf',0.35));
}
function snowman(k,mood) {
  const dark='22303b',eyes=mood==='chill'?6.75:9.43;
  const smile={smiling:'M1.4 12L3.7 14.19 7.9 14.51 10.87 12.51',chill:'M4 13L6.67 13.23 8 12.26',
    angry:'M1.85 14.5L3.28 13.15 8.47 12.98 10.13 14.59'};
  return k.r(0,4,12,12,'f1ffff')+k.p([[0,7],[3,4],[6,4],[3.91,6.56],[1.84,7.68],[0,10]],'e2f7fb')+
    k.repeat(2,i=>{
      const x=2.6+6.71*i;
      return k.disk(x,eyes,1.47,dark,7,16)+k.disk(x-0.36,eyes-0.41,0.41,'5f7273',5)+
        (mood==='angry'?k.spin(i?-19:19,x,7.53,k.panel(x-1.79,7.06,3.48,0.78,dark,0.15)):'');
    })+(mood==='surprised'?k.disk(6,13.16,1.53,dark,7):k.pen(smile[mood],dark,0.86))+
    k.r(0,0,16,3,'df7420')+k.p([[0,1.22],[4,0.33],[12,0],[15,0.73],[0,1.69]],'f5902d')+
    k.r(13,4,3,5,dark)+k.panel(13,4,3,5,dark)+k.r(13,11,3,4,dark)+k.panel(13,11,3,4,dark);
}
module.exports=(add,cut)=>{
  const ties={red:'c02a30',yellow:gold,white:'f6ebc6',blue:'264598',purple:'732193'};
  const paperColors={blue:'216894',cyan:'137654',dark_blue:'234372',green:'607d21',
    magenta:'b81773',purple:'6c1b83',red:'ab1717',yellow:'d29c14'};
  for(const [name,c] of Object.entries(paperColors)) {
    const tie=ties[['cyan','dark_blue','yellow'].includes(name)?'red':name==='green'?'white':'yellow'];
    for(const top of [true,false])add(name+'_present'+(top?'_top':''),k=>paper(k,c,tie,top));
  }
  for(const [name,c] of Object.entries(ties))cut(name+'_ribbon',k=>k.bow(c));
  for(const name of ['',...Object.keys(bulbs)]) {
    const key=(name?name+'_':'')+'christmas_lights';
    cut(key,k=>lights(k,bulbs[name],-1));
    cut(key+'_on',k=>k.animate(2,{frametime:5},i=>lights(k,bulbs[name],i)));
  }
  const colors={...bulbs,cyan:'16c9c9',gray:'888386',light_blue:'1a9dda',magenta:'b607b8',pink:'e52471',
    silver:'b9bac1'};
  for(const [name,c] of Object.entries(colors))cut(name+'_ornament',k=>ornament(k,c));
  for(const name of ['blue','red','golden','silver']) {
    const c=colors[name]||gold;
    cut(name+'_ornaments',k=>k.r(0,0,6,3,c)+k.panel(0,0,3,3,c)+k.panel(3,0,3,3,c));
  }
  for(const name of garlands) {
    const c=bulbs[name];
    cut(name+'_ornament_wall_deco_1',k=>k.bauble(5,5,2.1,c)+k.bauble(11,11,2.1,c));
    cut(name+'_ornament_wall_deco_2',k=>k.bauble(11.5,4.5,2.6,c)+k.bauble(4.5,11.5,2.6,c));
  }
  cut('bell_side',k=>k.tube(1,0,6,7,gold,35)+k.gleam(2,1.12,2.52,3.76)+
    k.r(0,7,8,2,gold)+k.panel(0,7,8,2,'f3c131'));
  cut('bell_top',k=>k.r(0,0,8,8,gold)+k.panel(0,0,8,8,gold)+k.disk(4,4,2.54,'ffde59',8,-27)+
    k.disk(4,4,1.33,'cf8412',7));
  for(const [prefix,c] of Object.entries({'':'cd4028',blue_:'415cc8',brown_:'895c34',green_:'78a635'})) {
    add(prefix+'shirt',k=>plaid(k,c));
  }
  for(const mood of ['chill','angry','surprised','smiling'])cut(mood+'_snowman',k=>snowman(k,mood));
  for(const name of ['blue','red','green','yellow'])for(const slim of [true,false]) {
    add(name+'_candy'+(slim?'_slim':''),k=>{
      const c={blue:'58b3e1',red:'b81727',green:'42d27c',yellow:'ddd244'}[name];
      const pitch=slim?8:16;
      return k.fill('fff7ed')+k.repeat(1+(slim?4:2),i=>{
        const x=(i-1)*pitch+pitch*0.31;
        return k.p([[x,0],[x+pitch/2,0],[x+pitch/2-16,16],[x-16,16]],c)+
          k.p([[x,0],[x+0.72,0],[x+0.72-16,16],[x-16,16]],k.shade(c,24));
      });
    });
  }
};

'use strict';
module.exports=function terminal(k,kind,cursor=false) {
  const {r,panel,repeat,spin,pen,disk}=k;
  const bar=r(3,0,10,3,'392f29')+panel(3.79,0.32,8.42,2.58,'286d83',0.38)+
    panel(5.29,0.86,5.42,1.59,'46c7e7',0.31)+k.gleam(6.1,1.01,3.3,1.07);
  if(kind==='back')return r(0,0,10,10,'372b25')+repeat(4,i=>spin(i*90,5,5,
    panel(3,0,4,3,'338ca3',0.4)+r(3.6,1.46,2.8,0.91,'60d2e2')))+
    panel(3,3,4,4,'2e2a29',0.48)+disk(5,5,1.38,'5de0ed',7,34);
  let glyph;
  if(kind==='storage') {
    glyph=repeat(6,i=>panel(4.92+2.16*(i%3),6.37+2.03*Math.floor(i/3),1.91,1.77,'8097a2',0.34,-24))+
      repeat(3,i=>r(5.14+2.16*i,5.44,0.6,0.51,'6d898d'));
  } else if(kind==='crafting_job') {
    glyph=repeat(3,i=>k.move(5.21,5.56+1.96*i,disk(0.38,0.49,0.54,i?'708499':'249582',6,19)+
      r(1.43,0.18,[4.21,3.07,3.79][i],0.57,'728590')));
  } else if(kind==='scripting') {
    glyph=pen('M5.29 5.64L7.64 7.67 5.29 9.73','293541',0.79)+(cursor?r(8.05,9.46,2.72,0.76,'314754'):'');
  } else throw Error(kind);
  return repeat(4,i=>spin(i*90,8,8,bar))+r(3,3,10,10,'31272a')+panel(3.33,3.33,9.34,9.34,'66554a',0.41)+
    panel(4,4,8,8,'e8ede7',0.48,-24)+k.gleam(4.52,4.52,6.84,6.71,0.46)+glyph;
};

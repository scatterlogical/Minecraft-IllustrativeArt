'use strict';
// PackerMesh uses 8 cells across. The nameplate spans two. Each arm has eighteen bearing crops.
module.exports=[{key:'block/packer_sheet',alpha:'cutout',composition:true,draw(ctx) {
  const k=ctx.use('seasonal')(ctx);
  const {r,panel,repeat,move,spin,gleam,disk,bolt,pen,shade}=k;
  const ink='37232a',gold='d69843',cream='ffe1a0',red='aa3825',bronze='ab5e31',steel='686976';
  const at=(i,s)=>move(i%8*16,Math.floor(i/8)*16,s);
  const plate=c=>k.fill(shade(c,-28))+panel(0,0,16,16,c,0.53,21)+gleam(3,0.6,7,14.8,0.075);
  const rim=c=>disk(8,8,8,ink,12)+disk(8,8,7.25,c,12,38,1.25);
  const screw=c=>rim(c)+spin(-44,8,8,panel(3,6.92,10,2.16,ink,0.42));
  const bearing=c=>rim(c)+disk(8,8,5.5,ink,10)+bolt(8,8,4.4,steel)+
    repeat(6,i=>spin(60*i,8,8,bolt(8,1.76,0.67,cream)));
  const dial=rim(gold)+disk(8,8,6.42,cream,16)+
    repeat(11,i=>spin(i*27-135,8,8,r(7.72,2.44,0.56,1.16,i>8?red:ink)))+
    pen('M4.2 7.1L8 8L11.1 4.2',ink,0.73)+bolt(8,8,1.08,red);
  const bodyColors=['43434f','908a89','979fa9','2a2831',gold,bronze,'b35326','e7bc85',
    red,'78211f','cf372b','934228','b92324','759634','40a75b','de994a',
    'faaa1b','ca5843','ebd390','925535','336858','5996a4','65443d'];
  let body=bodyColors.map((color,i)=>at(i,plate(color))).join('')+at(23,plate(ink)+dial)+
    at(24,plate('44434f')+screw('969ead'))+at(25,plate(ink)+screw(gold))+
    at(26,plate(ink)+rim(gold))+at(27,plate(gold)+panel(2,5,12,6,bronze,1)+panel(3,7,10,2,cream))+
    at(31,k.fill('fff1d6')+repeat(4,i=>r(i*4,0,2,16,'cd3e2a',0.54)+r(0,i*4,16,2,'cd3e2a',0.54)))+
    at(34,plate('3e3b46')+repeat(4,i=>panel(1.5+3.5*i,1,2.4,14,'1d1923',0.44)))+
    at(35,plate(gold)+gleam(1,3,11,8))+at(36,plate(cream))+at(40,plate('262731')+rim('62de48'))+
    at(41,plate(ink)+bearing(gold))+at(44,plate('e4b67e'))+
    at(47,plate('211d27')+panel(1,1,14,14,'12101c',0.7))+
    at(54,plate(red)+panel(1,1,14,14,'cc5837',0.68)+disk(8,8,5.9,ink,8)+k.star(8,8,4.85,gold))+
    at(60,plate('d52323')+gleam(1,1,7,6))+
    at(61,r(0,0,32,16,ink)+panel(0.35,0.35,31.3,15.3,cream,0.82)+bolt(2,8,0.9,bronze)+
      bolt(30,8,0.9,bronze)+pen('M5 12V4H8L9 5V7L8 8H5M11 12L12 4H14L15 12M11.5 9H14.5'+
        'M21 5L20 4H18L17 5V11L18 12H20L21 11M23 4V12M27 4L23 8L27 12',ink,1.03))+
    at(64,bearing(gold))+at(65,screw(gold))+at(66,screw('adb5bb'))+
    at(67,plate('55464b'))+at(68,plate('cb8646'));
  for(const start of [72,90]) {
    body+=at(start,rim(bronze)+disk(8,8,6.15,gold,10)+bolt(8,8,3.6,cream))+
      at(start+1,rim(bronze)+bolt(8,8,5.2,gold));
    body+=repeat(16,i=>at(start+i+2,r(0,0,16,16,shade(bronze,Math.round(32*Math.cos(i*k.tau/16))))+
      r(0,1,16,2,gold)+r(0,13,16,2,'773523')+gleam(2,3,8,10,0.17)));
  }
  const lamps=['ff8825','ffd276','84ea47','c7ff77','cdff76','fff4aa','ffb645','443231','594239'];
  body+=lamps.map((c,i)=>at(108+i,plate(c))).join('');
  return {w:1024,h:2048,body:k.scale(8,8,k.crop(r(0,0,128,256,ink)+body,...require('./mask.json')))};
}}];

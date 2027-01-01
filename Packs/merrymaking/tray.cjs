'use strict';
const islands=require('./islands.cjs');
const biscuit='aa5c2f',sugar='faf0df',cranberry='b01b27',carrot='f78919';
function produce(k,name) {
  const {disk,leaf,p,bauble,repeat,pen,gleam,move,r}=k;
  if(name==='apple')return r(9,8,14,16,'6f241b')+pen('M15 14L17.77 9','4c2a1c',1.21)+
    p([[10,13],[13,12],[16,13.4],[19,12.39],[22,14],[21.09,19.46],[18,22.36],[12.79,21.1]],'c81e29')+
    p([[10,15],[13.08,12.23],[16,13.4],[20,12.77],[17.91,16.19],[12.41,18.81]],'fa3540')+
    gleam(11.73,13.28,4,3,0.71);
  if(name==='beetroot')return r(10,8,14,15,'6e232d')+disk(15.69,16.99,4.41,'b14550',7)+
    pen('M16 13L19 11 18 10M16.8 13L22 11.77','983a42',1.41)+gleam(12.72,14.66,4.46,2.69);
  if(name==='potato'||name==='sweet_potato') {
    const sweet=name==='sweet_potato',c=sweet?'d26936':'dca34b';
    return r(8,8,16,16,sweet?'8b3620':'97632c')+
      k.spin(sweet?-44:-32,15.5,16.7,k.scale(1,0.75,move(15.5,22.26,disk(0,0,sweet?8.25:6.43,c,8,47,1.22))))+
      gleam(10.79,14.35,5.79,3.61)+disk(18.67,15.39,0.62,k.shade(c,-32),5)+
      disk(15.27,18.07,0.43,k.shade(c,-36),5);
  }
  if(name==='carrot')return r(9,8,16,16,'a44612')+p([[10,22.66],[15.3,12],[21.62,16]],carrot)+
    p([[10.72,21.71],[15.47,12.36],[17.79,13.61]],'ffc343')+
    pen('M13.82 15.71L15.67 16.47M17.5 16.88L19.6 17.81','ad4c14',0.56)+
    leaf(17.6,13,4.35,-4.2,1.74,'447f28')+leaf(17,13,-3,-4.63,2.49,'559435')+
    leaf(18,13,6.33,3.81,2.46,'598324');
  if(name==='wheat')return r(8,8,16,16,'9c7633')+repeat(7,i=>pen('M9 24L'+(15.81+i*1.48)+' '+(7+i*0.42),
    'f5c568',0.58))+repeat(9,i=>leaf(12.3+i,22.7-i,i%2?3:-0.3,i%2?0.21:-4.1,1.56,i%2?'d09f45':'eeca6c'))+
    pen('M10 18L15 22','825e2d',1.1);
  if(name==='sweet_berries')return r(8,8,16,16,'49211d')+
    pen('M9 21L14 16 21 13','42141d',1.91)+leaf(15,16,-5.46,-2.72,2.47,'226029')+
    leaf(17,16,6.5,1.71,2.16,'294c25')+bauble(15.41,12.36,2.83,cranberry)+
    bauble(20.28,14.03,2.41,cranberry)+bauble(15.98,19.81,2.43,cranberry);
  if(name==='corn')return r(9,8,15,16,'607322')+
    repeat(12,i=>disk(13.71+Math.floor(i/3)*1.79+(i%3)*1.13,18.4-Math.floor(i/3)*2.42+i%3,1.55,
      i%2?'ffde63':'f2c743',6,26))+leaf(10,23,12.3,-6.21,2,'75972d')+leaf(10,23,4.3,-12.6,2.17,'779337');
  throw Error(name);
}
function ginger(k) {
  const {r,pen,disk,panel,p}=k;
  return r(0,0,15,16,'703919')+disk(7.49,3.72,4.35,biscuit,8)+panel(4,6,7,6,biscuit,0.33)+
    p([[0,11],[0,6],[7,7],[15,6],[15,11],[10.46,9.11],[13,16],[9,16],[7.59,11.8],[6.27,16],
      [2.51,16],[4.98,8.98]],biscuit)+disk(5.91,2.6,0.69,sugar,6)+disk(9.07,2.6,0.69,sugar,6)+
    pen('M5 4L6.53 5.17 8.16 5.21 10 4M2 7L2.75 10M13 7L12.32 10M2.47 13L5.61 14M9 14L12.35 13',
      sugar,0.81)+disk(7.43,7.8,0.74,sugar,6)+disk(7.43,10,0.71,sugar,6);
}
function cookie(k,shape) {
  const {p,r,pen,bauble,disk,leaf}=k;
  const base=r(8,8,16,17,'c68136');
  if(shape==='mitten')return base+disk(17,15.68,6.27,sugar,9,14)+disk(12.21,18.45,3.15,sugar,8)+
    k.panel(12,18,9,5,sugar)+leaf(17,16,2.18,-4.03,1.44,'2a822a')+leaf(17,16,2,3.09,1.13,'2c791f')+
    bauble(15.9,16,1.23,cranberry);
  if(shape==='stocking')return base+disk(14,19.1,3.51,cranberry,8)+k.panel(13.31,11,7.45,10.51,cranberry)+
    k.panel(13.51,9.21,7.24,4.36,sugar)+pen('M11 17L13 18 14 21M17 22L18 18 21 17','255627',1.59)+
    k.star(16.33,16.84,1.57,sugar);
  return base+p([[15.5,8.84],[22.44,21.46],[17.14,21.6],[17,22.51],[14.66,22.56],[9,21.46]],'2a7a1e')+
    pen('M13 16L16 15.83 18.24 14.68M11.7 20L16.91 19.73 20.45 17.88',sugar,0.72)+
    bauble(15.43,13,0.89,cranberry)+bauble(16.44,17.53,0.81,cranberry)+bauble(12.69,19.37,0.87,cranberry);
}
function mug(k,mint) {
  return k.crop(k.r(1,4,15,12,'53231f')+k.tube(1,5,12,11,'8e4035',36)+k.gleam(2.1,7.88,3.73,4.38)+
    k.panel(2,4,11,3.33,'50241a')+k.pen('M12 6L14 5.94 15.2 8.6 13 11','8d4d42',1.53)+
    (mint?k.r(9,1,4,6,'b52021')+k.pen('M9 5L10.37 4M11 2L13 2.86M9 1L11 1',sugar,1.14)+
      k.disk(4,5.29,0.83,sugar,6)+k.disk(6,5.94,0.68,sugar,5):''),...islands[mint?'item/mint_cocoa':'item/mug']);
}
module.exports=(add,cut,item)=>{
  for(const name of ['apple','carrot','beetroot','potato','sweet_potato','corn','wheat','sweet_berries']) {
    cut('food/'+name,k=>k.atlas(k.crop(produce(k,name),...islands['food/'+name]),32));
  }
  for(const shape of ['mitten','tree','stocking']) {
    const name='food/christmas_cookie_'+shape;
    cut(name,k=>k.atlas(k.crop(cookie(k,shape),...islands[name]),32));
  }
  // The tray's side starts a quarter texel before the top of the standalone cookie silhouette.
  cut('food/gingerbread_cookie',k=>k.crop(ginger(k),...islands['food/gingerbread_cookie'],[4.75,0.5,0.25,0.5]));
  cut('deco/gingerbread_cookie',k=>k.atlas(k.move(8,8,k.crop(ginger(k),...islands['food/gingerbread_cookie'])),32));
  cut('food/ham_tex',k=>{
    const meat=k.r(0,8,32,8,'993c21')+k.r(8,0,16,8,'a54721')+
      k.crop(k.repeat(19,i=>k.pen('M'+(i*4-24)+' 0l17 17M'+(i*4-24)+' 0l-17 17','5f2717',0.48,0.62)),
        [8,0,16,8],[0,8,32,8])+k.panel(8,8,8,8,'c77767',0.52)+k.disk(12,12,2.68,'d69587',8);
    return k.atlas(meat,32);
  });
  add('food/chicken_dinner',k=>k.fill('b9653a')+k.tube(0,0,16,16,'c3754c',29)+
    k.p([[1,9],[3,3],[7,1],[12,5],[8,5.3],[4,11]],'eca777')+k.gleam(3,4,6,3));
  cut('food/sweet_potato_pie',k=>{
    const slice='M1 9L2.5 6 6.6 3.96 10 4.11 13.34 6.01 15 8.76 14.83 12.3 11 14.8 6 14.72 '+
      '6 10.67 3.84 10.45 3.88 12.31 1 11.63Z';
    return k.crop(k.fill('9d4a1c')+k.scale(1,0.69,k.disk(8,11.64,7,'f0b54d',10)+
      k.disk(8,11.64,5.57,'cd6726',10))+k.p([[3.8,12.4],[7.7,8.37],[6.2,14.64]],'76371a')+
      k.gleam(5.1,5.4,5.57,3.16),slice);
  });
  cut('deco/mug',k=>mug(k,false));
  item('mug',k=>mug(k,false));
  item('mint_cocoa',k=>mug(k,true));
  item('apple',k=>k.move(-8,-8,k.crop(produce(k,'apple'),...islands['food/apple'])));
  item('berry_string',k=>k.fill('6e1417')+k.disk(7.91,7.52,7.91,'821419',9,18),'opaque');
  item('potato_carrots',k=>k.crop(k.fill('88652c')+k.move(-6,-6,produce(k,'potato'))+
    k.p([[0,11],[4,0],[11,4],[3,10]],carrot)+k.leaf(6,2,5.72,-1.23,1.51,'406d27')+
    k.leaf(8,2,4.86,3.22,1.83,'317033')+k.gleam(1,2.26,6.33,5.56),...islands['item/potato_carrots']));
};

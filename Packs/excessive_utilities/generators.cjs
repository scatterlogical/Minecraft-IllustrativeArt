'use strict';
const colors={
  culinary:'867f78',death:'a2992f',disenchantment:'9d237b',ender:'156759',explosive:'ba3e37',frosty:'7e9ec9',
  furnace:'808082',halitosis:'9c6e97',heated_redstone:'d48223',magmatic:'ac3925',nether_star:'48484b',
  overclocked:'2a539e',pink:'cb67ac',potion:'7e3eb2',slimy:'78a866',survival:'7f7775'
};
module.exports=function generator(use,fuel,part,t) {
  const {shade,polygon,rectangle,bevel,move,group}=use('core');
  const {disk,bolt,strap,corners}=use('hardware');
  const {repeat,plate,sheen,pane,eye,inset,sevenSegment}=use('decor/instruments');
  const {path}=use('surface');
  const c=colors[fuel],dark=shade(c,-46),bright=shade(c,19);
  const ink='211e29',glow='ffd463';
  const casework=pane(0,0,128,128,dark,6)+pane(6,6,116,66,c,4)+sheen()+
    strap(5,73,118,49,shade(c,-18),26)+rectangle(9,76,109,4,dark);
  const studs=fuel==='heated_redstone'?corners('bb3d2a',6,9):'';
  const tunnel=(x,y,w,h)=>pane(x,y,w,h,bright,5)+bevel(x+5,y+5,w-10,h-10,4,4,dark,-33)+
    rectangle(x+10,y+10,w-20,h-20,ink);
  const altar=polygon([[19,1],[109,1],[104,24],[96,31],[69,49],[64,57],[50,41],[19,28]],'702234')+
    polygon([[29,2],[97,2],[94,25],[67,44],[32,23]],'ae3145')+bolt(64,30,7,'deab60');
  if(part==='bottom')return plate(dark)+repeat(4,i=>strap(12,13+i*26,104,25,c,22))+studs;
  if(part==='top') {
    if(fuel==='survival')return use('rock')({color:c,openPlanes:false,rounded:.22,count:16});
    if(fuel==='disenchantment')return plate(c)+disk(64,64,56,'bb3542',8)+disk(64,64,41,'782541',8,-31);
    if(fuel==='explosive')return plate(c)+disk(64,64,41,dark,10,-35)+disk(64,64,30,ink,9)+
      polygon([[42,61],[59,31],[80,32],[94,59],[81,77],[61,72]],'ad422d')+corners('dc8233',8);
    if(fuel==='slimy')return plate(c)+inset(bright,89)+sheen('eeffb5');
    return plate(c)+studs;
  }
  if(part.startsWith('front')) {
    const cold=fuel==='frosty';
    const lit=part==='front_on';
    const flame=lit?rectangle(39,76,50,23,cold?'6596df':'ff7e23')+
      repeat(3,i=>move(41+i*16,98,polygon([[0,1],[-2,-8],[4,-12],[6,-18-(i+t)%2*4],
        [16,-12],[14,1]],cold?'cefcff':glow)+polygon([[2,1],[7,-9-t*4],[12,1]],'fffad8'))):'';
    return casework+tunnel(19,21,90,35)+tunnel(29,66,70,43)+flame+
      repeat(2,i=>rectangle(53+18*i,76,5,23,dark))+studs;
  }
  if(part!=='side')throw Error(part);
  const brow=polygon([[28,22],[54,31],[52,49],[36,44]],'9b2998')+
    polygon([[34,29],[51,36],[50,42],[41,40]],'fe96fc');
  const carrot=polygon([[25,66],[46,25],[59,22],[78,37],[67,55]],'a13a1f')+
    polygon([[28,62],[50,28],[60,29],[74,36],[61,51]],'ed822c')+
    polygon([[60,24],[56,11],[70,15],[75,26],[82,14],[97,12],[88,27],[77,33],[91,35],[84,42],[65,34]],'568345');
  const skull=color=>disk(64,35,31,color,9,30)+bevel(47,49,34,17,4,3,color)+
    disk(53,34,8,ink,6)+disk(75,34,8,ink,6)+polygon([[60,50],[65,44],[69,51]],ink);
  const motifs={
    culinary:()=>carrot,
    death:()=>skull('758451'),
    disenchantment:()=>altar,
    ender:()=>eye('36aa92',64,39,29)+disk(64,39,11,'123a40',7),
    explosive:()=>pane(9,15,110,46,'e1dbce',3)+path('M20 24H44V30H36V52H28V30H20Z M50 52V24H56L68 40'+
      'V24H75V52H68L57 36V52Z M81 24H108V31H99V52H91V31H81Z',ink),
    frosty:()=>skull('cce9ff'),
    furnace:()=>'',
    halitosis:()=>pane(15,12,98,53,ink,4)+brow+group('translate(128 0) scale(-1 1)',brow),
    heated_redstone:()=>sheen('ffca4a',.18),
    magmatic:()=>repeat(3,i=>move(i*28+30,53,polygon([[0,3],[9,-17],[4,-28],[15,-39+t*5],[13,-26],
      [19,-16],[8,4]],i===t?'ffdd68':'ed8739'))),
    nether_star:()=>pane(20,13,88,51,'292a2e')+rectangle(34,27,18,7,'d0cbc6')+
      rectangle(76,27,18,7,'d0cbc6')+rectangle(48,43,32,8,'a9a9a5'),
    overclocked:()=>pane(17,13,94,51,'c19942')+pane(26,20,76,37,'22428a',4)+sevenSegment(99,43,25,42,27,'96e8ef'),
    pink:()=>path('M65 61L30 35L32 19L44 13L62 24L74 14L91 15L97 28L86 46Z','be2443')+
      path('M37 30L37 22L45 17L56 24L43 24Z','ff8896'),
    potion:()=>path('M51 11H77V18H73V31L92 49L84 64H42L36 49L55 31V18H51Z','412468')+
      polygon([[43,46],[83,43],[84,50],[79,58],[47,58]],'b673de'),
    slimy:()=>pane(24,13,80,50,'8ab258',6)+eye('749245',49,34,8)+eye('749245',83,34,8),
    survival:()=>rectangle(15,14,98,52,dark)+repeat(2,y=>repeat(3,x=>
      use('decor/geometry').ashlar(use('decor/geometry').ramp(c),15+x*33,14+y*26,33,26,x+y)))
  };
  if(!motifs[fuel])throw Error(fuel);
  return casework+motifs[fuel]()+studs;
};

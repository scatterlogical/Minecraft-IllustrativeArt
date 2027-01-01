// Pastry, roast, garnish and serving pieces for quarter pies and multi-serving feasts.
'use strict';
const {rectangle,polygon,shade,bevel,spiral,random}=require('../core.cjs');
const {fill,path}=require('../surface.cjs');
const {disk}=require('../hardware.cjs');
const {leaf,fruit}=require('../composition/grove.cjs');
const {vegetable,pose,kernel}=require('./produce.cjs');
const {within}=require('./flux.cjs');

function tile(x,y,w,h,color) {
  return rectangle(x,y,w,h,shade(color,-31))+bevel(x,y,w,h,4,3,color);
}

function scraps(seed,colors,n,bounds=[16,16,96,96]) {
  const roll=random(seed);
  const [x,y,w,h]=bounds;
  let body='';
  for(let i=0;i<n;i++) {
    const u=x+roll()*w,v=y+roll()*h;
    body+=pose(u,v,roll()*143,0.35+roll()*0.54,kernel(colors[i%colors.length]));
  }
  return body;
}

function pastry(kind,face) {
  const flavors={apple_pie:'b93720',pumpkin_pie:'eb8527',chocolate_pie:'603126',
    sweet_berry_cheesecake:'a31131',shepherds_pie:'fce296'};
  const color=flavors[kind],savory=kind==='shepherds_pie';
  if(face==='bottom')return tile(16,16,96,96,'af6c33')+bevel(22,23,81,81,8,4,'bf8044',-14);
  if(face==='side'||face==='inner') {
    const y=savory?72:96;
    let body=tile(16,y,96,128-y,face==='inner'&&savory?'743921':savory?'955132':'d79648');
    if(face==='inner') {
      const cream=kind==='sweet_berry_cheesecake'?'ffedcc':color;
      body+=tile(16,y+5,96,116-y,cream)+rectangle(16,y,96,9,color);
      if(kind==='chocolate_pie')body+=tile(48,56,32,40,'eed8ae')+spiral(64,72,14,15,2,7,'fffbd8');
    } else {
      for(let x=20;x<112;x+=14)body+=polygon([[x,y+2],[x+8,y+2],[x+4,y+12],[x+3,y+17]],'8e491c',0.42);
    }
    if(savory)body+=scraps(23,['b4642e','749033','ca963c'],19,[20,88,88,34])+
      path('M16 72H112V87L96 82L82 90L71 85L51 87L37 81L27 93L16 90Z','ffe093');
    return within(body,[[16,y,96,128-y],...(kind==='chocolate_pie'?[[48,56,32,40]]:[])]);
  }
  let body=tile(16,16,96,96,'e4a557')+bevel(22,22,84,84,6,5,color,-37);
  if(kind==='apple_pie') {
    for(const y of [34,59,84])body+=bevel(21,y,86,11,3,2,'ecb768');
    for(const x of [34,59,84])body+=bevel(x,21,11,86,3,2,'ffcb76');
    for(const i of [0,1,2])for(const j of [0,1,2])if((i+j)%2)body+=bevel(31+i*25,34+j*25,17,11,1,2,'ecb768');
  }
  if(kind==='sweet_berry_cheesecake') {
    for(const [x,y,r] of [[45,42,12],[62,57,9],[77,45,12],[49,83,11],[80,82,14]]) {
      body+=fruit(x,y,'c51630',r)+leaf(x,y-r+1,'4d842a',56,0.31);
    }
  }
  if(kind==='chocolate_pie'||kind==='pumpkin_pie') {
    body+=spiral(64,64,40,36,2.1,8,shade(color,-24))+spiral(63,62,40,35,2.1,8,shade(color,19));
    body+=scraps(71,[shade(color,-34),shade(color,31)],10,[30,30,68,68]);
  }
  if(savory)body+=spiral(64,64,39,41,2,7,'fff9d0')+scraps(47,['7f9240','99b455','cc7932'],17,[32,33,64,62]);
  return within(body,[[16,16,96,96]]);
}

function dressing(what) {
  const colors={chicken:['87401f','eb9f35','588737'],salad:['c62e29','a5164b','eab442','6c9e2f'],
    ham:['d64f24','8c1d23','72a033'],pie:['ffe5a3','b17327','ffd052']};
  const color=colors[what];
  return tile(8,8,112,112,'93502c')+disk(66,62,51,'653419',8,-17,4,0.39)+
    scraps(12+what.length,color,28,[25,25,78,78]);
}

function salad(part) {
  if(part==='details') {
    const berry=within(tile(0,0,40,40,'ffc34a')+fruit(20,19,'ff9529',12),[[0,8,40,24],[8,0,24,8],[8,32,24,8]]);
    const loose=leaf(21,93,'69ae33',-11,0.87)+leaf(42,94,'48792c',9,0.61)+leaf(62,94,'83b542',25,0.74);
    let trim=rectangle(0,84,80,12,'51862b')+rectangle(0,96,96,32,'4f8128')+loose;
    for(let x=9;x<96;x+=18)trim+=leaf(x,126,shade('61a339',x%29),-18,0.83);
    return berry+within(trim,[[0,64,80,32],[0,96,96,32]]);
  }
  if(part==='leftovers')return within(dressing('salad')+leaf(61,77,'59933b',-48,1),[[16,16,96,96]]);
  const garnish=vegetable('beetroot',78,73,-20,0.83)+vegetable('tomato',44,49,-41,0.8)+
    fruit(83,40,'d99e19',10)+leaf(46,88,'86b530',32,1.2);
  return tile(16,16,96,96,'93552d')+bevel(24,24,80,80,5,5,'4b7522',-25)+garnish;
}

function meat(chicken) {
  const brown=chicken?'c87440':'a2491f',rim=shade(brown,-32);
  let body=fill(rim);
  for(const [x,y] of [[0,0],[64,0],[0,64],[64,64]]) {
    const top=y+(chicken&&(x||y)?8:0);
    body+=tile(x,top,64,y+64-top,brown)+
      polygon([[x+5,top+5],[x+43,top+3],[x+20,top+14],[x+8,top+21]],'ffce7e',0.45);
    for(const i of [0,1,2]) {
      const u=x+6+i*15;
      body+=polygon([[u,top+36],[u+13,top+14],[u+19,top+13],[u+7,top+37],[u,top+44]],rim,0.77);
    }
  }
  if(chicken)return within(body+scraps(34,['71923c','e2cb65'],11,[6,8,51,44]),[[0,0,64,8],[0,8,128,56],[0,72,128,56]]);
  return body+tile(0,0,64,64,'d78064')+disk(33,32,23,'c04b42',7,19,3)+disk(31,32,10,'f4c9a1',6,22,2);
}

function hamDetails() {
  const meat=tile(0,0,32,88,'95411e')+tile(32,24,24,40,'842f19');
  const bone=tile(56,0,16,64,'edddb4')+tile(72,0,48,16,'d8ca96');
  return meat+bone+tile(0,88,16,32,'a21129')+fruit(8,96,'cc1424',6)+leaf(26,110,'467334',19,0.69);
}

function chickenDetails() {
  const bone='e6d9b3';
  let bones=tile(16,0,16,48,bone);
  for(const y of [0,16,32])bones+=tile(0,y,48,8,bone);
  for(const x of [0,16,32])bones+=tile(x,88,8,40,bone);
  for(const y of [48,64,80])bones+=tile(0,y,16,8,bone)+tile(32,y,16,8,bone);
  const legs=tile(80,0,32,16,'ca703b')+tile(64,16,64,24,'c87a41')+tile(80,40,32,16,'814522');
  const cut=tile(64,72,64,56,'ad643d')+disk(96,99,22,'5b2e20',6,-19,4)+
    fruit(91,101,'b0b446',9)+fruit(103,109,'d6a071',9);
  return bones+legs+cut;
}

function sideDish(chicken) {
  if(!chicken) {
    let body=tile(8,8,112,112,'955a2a')+tile(15,15,98,98,'563417');
    for(const [x,y] of [[28,34],[97,42],[62,98],[31,85],[99,101]]) {
      body+=vegetable('carrot',x,y,x*2,0.64)+fruit(x-6,y-7,'c62427',7);
    }
    return within(body,[[8,8,112,112]]);
  }
  let body=tile(0,0,56,32,'df631c')+tile(56,0,40,16,'dc9b41')+tile(56,16,24,16,'c58136');
  body+=polygon([[6,2],[34,2],[15,7],[9,13]],'ffae47')+leaf(42,15,'66942c',81,0.4);
  for(const x of [0,16,32,48,64])body+=tile(x,96,16,x>=48?16:32,x===16?'5f9136':'ed9526');
  return body+tile(80,96,8,16,'5e9038')+tile(48,112,40,16,'d58432');
}

function pumpkin(face) {
  if(face==='side') {
    let body=rectangle(16,64,96,64,'9d4613');
    for(let i=0;i<4;i++)body+=tile(16+i*24,64,24,64,i%2?'dc741c':'e27a1c');
    return body;
  }
  if(face==='details') {
    return tile(0,0,64,64,'b65627')+vegetable('beetroot',42,27,-6,0.79)+vegetable('carrot',19,32,43,0.78)+
      tile(0,64,16,64,'71411f')+leaf(43,127,'488532',42,1.01)+leaf(43,127,'376b37',-42,0.86);
  }
  let body=tile(16,16,96,96,'e38619');
  for(let i=0;i<12;i++) {
    const slice=polygon([[0,0],[-12,-55],[1,-64],[8,-52]],i%2?'b75a16':'f9a327');
    body+=pose(64,64,i*30,1,slice);
  }
  if(face==='bottom')body+=disk(64,64,14,'87501a',5,24,4);
  else {
    body+=tile(31,31,66,66,'733910');
    if(face==='top_eaten')body+=tile(34,34,60,60,'ba5d23')+scraps(71,['ffcf73','ffe1ad','d01c26','528934'],35,
      [40,40,46,46]);
  }
  return within(body,[[16,16,96,96]]);
}

function rolls() {
  let atlas=tile(0,80,24,48,'1e3123')+disk(12,92,10,'f3ebda',8,20,2)+disk(13,91,5,'d96a28',5);
  for(const [x,c] of [[0,'e77545'],[56,'e4c292']]) {
    atlas+=tile(x,0,16,40,c)+tile(x,40,16,16,'e9dfc5')+tile(x+16,0,40,16,'efdebe')+rectangle(x+16,0,40,6,c);
    for(const y of [5,16,28])atlas+=polygon([[x+2,y],[x+14,y+5],[x+14,y+8],[x+2,y+3]],'fff5d6',0.74);
  }
  return atlas;
}

module.exports={pastry,dressing,salad,meat,hamDetails,chickenDetails,sideDish,pumpkin,rolls};

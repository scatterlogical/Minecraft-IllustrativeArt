'use strict';
const paint=require('./paint.cjs');

// Draw both halves in a single plant space. Independently selected alternatives always
// use the same tangent and width at the cut, including barley and the branching crystals.
function tall(ctx,species,half,alternate) {
  const {cane,leaf,flower,move,shade,disk,polygon}=paint(ctx);
  const grass=['sea_oats','cattail','reed','barley'].includes(species);
  const lavender=species.endsWith('lavender');
  const stem={barley:'a3a3a3',reed:'8e6946',cattail:'1c591e',sea_oats:'aaa068',
    icy_iris:'5a8792',goldenrod:'818525',blue_hydrangea:'2a6626',brimstone_cluster:'dc932a'}[species]||
    (species==='tall_white_lavender'?'297454':'556d24');
  const branch=species==='brimstone_cluster';
  let plant='';
  if(branch) {
    plant+=cane([[65,266],[64,183],[64,125],[62,56,0.7]],15,stem);
    for(const [x,y] of [[32,235],[101,226],[50,177],[91,139],[47,89],[77,70]]) {
      plant+=cane([[64,y+28],[x,y],[x,y-20,0.4]],11,stem)+disk(x,y-17,6,'ffc257',5);
    }
  } else {
    const count=grass&&species!=='sea_oats'?5:3;
    for(let i=0;i<count;i++) {
      const x=64+(i-(count-1)/2)*(count===3?32:21),knee=x+(alternate?6:10)*Math.sin(i*4);
      const high=species==='sea_oats'?[53,19,156][i]:species==='cattail'?[88,35,109,54,88][i]:[56,30,69,45,62][i];
      const u=x+Math.cos(3*i)*7,y=high+(alternate?10:0);
      const color=shade(stem,12*Math.sin(i*7));
      if(species==='sea_oats'&&i===2) {
        plant+=leaf(x,257,109,8,color,0.09);
        continue;
      }
      plant+=cane([[knee,260],[x+6,172],[x,132],[x,124],[x,y+35],[u,y]],grass?6:8,color,0.26,i*9);
      for(let j=0;j<(lavender||species==='goldenrod'?5:3);j++) {
        const lean=(i+j)%2===0?1:-1;
        plant+=leaf(x+4,242-j*27,grass?64:47,lean*(grass?(alternate?9:13):35),color,grass?0.11:0.32);
      }
      if(species==='blue_hydrangea') {
        const heads=[[u,y],[x,117+18*Math.cos(i)],[knee,192]];
        for(const [a,b] of heads) {
          plant+=disk(a,b,32,'467bca',9,36,8);
          for(let p=0;p<6;p++)plant+=flower(a+16*Math.cos(1.25*p),b+14*Math.sin(1.25*p),
            12,'84c5ff','cfedff',4,p*27);
          plant+=flower(a,b,13,'6db6fc','bfedff',4,31);
        }
      } else if(species==='cattail') {
        plant+=cane([[x,y+46],[x,y+14],[u,y-12]],17,'764527',0.14)+
          cane([[u,y-11],[u-1,y-21]],4,'a78c5c');
      } else if(species==='icy_iris') {
        for(const a of [-77,-27,5,73,148])plant+=leaf(u,y,24,a,'a4c9fb',0.48);
        plant+=flower(u,y,9,'eefcff','ffecaa');
      } else if(species==='reed') {
        plant+=leaf(x,y+22,38,-33,'b99066',0.16)+leaf(x,198,80,i%2?21:-18,color,0.12);
      } else {
        const bloom=lavender?(species.includes('white')?'bfedff':'8e7cde'):
          species==='goldenrod'?'ffd641':species==='sea_oats'?'dbca96':alternate?'e1b6af':'ffd098';
        for(let j=0;j<(grass?6:8);j++) {
          const a=u+(x-u)*j/5;
          const b=y+9*j;
          if(grass) {
            for(const sign of [-1,1])plant+=leaf(a,b,17,sign*29,shade(bloom,sign*12+j*2),0.32);
          } else {
            const r=lavender?15+j:13+j;
            plant+=flower(a+Math.sin(4*j)*7,b,r,shade(bloom,18-j*6),shade(bloom,37),5,j*28);
          }
        }
      }
    }
  }
  return half==='top'?plant:move(0,-128,plant);
}

function bloom(ctx,name) {
  const {cane,leaf,flower,move,shade,disk,polygon,rectangle,spiral}=paint(ctx);
  const potted=name.startsWith('potted_');
  const kind=name.replace(/^potted_/,'');
  if(['rose','orange_cosmos','burning_blossom'].includes(kind)) {
    const rose=kind==='rose',burning=kind==='burning_blossom';
    return move(0,rose?37:4,ctx.use('vegetation')({plant:'flower',color:burning?'a78e27':'355c22',
      seed:rose?44:37,bloom:rose?'cc171d':burning?'f3661c':'ff9b27',heart:burning?'ffe856':rose?'810916':'ffcb3c',
      petals:rose?7:burning?5:11}));
  }
  if(kind==='pink_daffodil_petals')return flower(64,64,46,'ffe4fa','e473ad',6,26);
  if(kind==='pink_daffodil') {
    return cane([[62,129],[66,107],[64,91]],9,'187f42')+
      leaf(64,126,26,-42,'2b965f')+leaf(64,122,34,39,'186f40')+
      leaf(64,98,38,-23,'ff9fcd',0.48)+leaf(64,97,41,24,'f68dbc',0.38);
  }
  if(kind==='pink_hibiscus') {
    let body=cane([[72,131],[65,94],[62,48]],12,'45821f');
    for(const sign of [-1,1])for(let i=0;i<4;i++)body+=leaf(63,122-14*i,53,sign*(24+11*i),'51952b');
    return body+flower(64,62,48,'ff8980','d12b3e',6)+spiral(64,62,29,28,2.3,8,'fb4455')+
      cane([[62,63],[64,53],[56,35]],5,'ffc55c')+disk(55,34,6,'fff2b1',5);
  }
  if(kind==='glowflower'||kind==='wilted_lily') {
    const wilt=kind==='wilted_lily',c=wilt?'736035':'208c6b',b=wilt?'b19668':'fff9af';
    const y=wilt?62:21;
    let body=cane([[64,131],[85,102],[91,y+15],[65,y],[34,y+9]],8,c)+
      leaf(69,121,39,-56,c)+leaf(82,107,40,53,c);
    for(const [x,drop] of [[32,39],[60,21],[92,45]]) {
      body+=cane([[70,y],[x,y+8],[x-5,y+drop]],5,c)+leaf(x-5,y+drop-7,24,211,b)+
        leaf(x-4,y+drop-6,19,165,shade(b,16));
    }
    return body;
  }
  if(kind==='glowshroom'||kind==='toadstool') {
    const blue=kind==='glowshroom';
    function cap(x,y,r) {
      const stem=blue?'9aaebc':'d1b18d',base=blue?'4077c3':'a45225';
      return cane([[x+3,134,1.3],[x-2,y+17],[x,y]],r*0.47,stem)+
        polygon([[x-r,y],[x-r*0.56,y-r*0.71],[x+r*0.23,y-r*0.95],[x+r,y-r*0.26],[x+r*0.8,y+2],
          [x-r*0.77,y+3]],shade(base,-39))+
        polygon([[x-r+2,y-2],[x-r*0.49,y-r*0.7],[x+r*0.25,y-r],[x+r,y-r*0.33],[x+r*0.8,y]],base)+
        polygon([[x-r+3,y-4],[x-r*0.48,y-r*0.63],[x+r*0.28,y-r],[x-1,y-r*0.43]],shade(base,48));
    }
    return cap(61,65,24)+(!blue?cap(83,100,9):potted?'':cap(104,93,17)+cap(25,106,15));
  }
  if(kind==='sprout') {
    if(!potted)return cane([[64,131],[70,95],[47,72],[63,28]],8,'a6a6a6')+
      leaf(62,112,53,-55,'bdbdbd')+leaf(70,95,55,48,'aeaeae')+leaf(47,78,44,-49,'b2b2b2')+
      leaf(61,38,41,27,'cbcbcb')+leaf(58,49,37,-27,'a9a9a9');
    return cane([[64,131],[60,89],[72,63],[63,26]],10,'a6a6a6')+leaf(61,96,48,-39,'bebebe')+
      leaf(60,88,50,53,'acacac')+leaf(66,44,41,-34,'cbcbcb')+leaf(66,41,36,47,'afafaf');
  }
  const violet=kind==='violet',end=kind==='endbloom',lavender=kind.includes('lavender');
  if(!lavender&&!violet&&!end)throw Error('Unassigned bloom '+name);
  const white=kind.startsWith('white');
  const count=potted?1:kind.endsWith('alt')?4:3;
  let body='';
  for(let i=0;i<count;i++) {
    const x=64+(i-(count-1)/2)*(count===3?35:26);
    const height=lavender?108:violet?23:41;
    const y=128-height+(count>1?12*Math.sin(2*i+1):0);
    const color=white?'2d7656':end?'bb8033':violet?'284629':'557033';
    body+=cane([[x,132],[x+6,y+14],[x,y]],7,color)+leaf(x,124,25,41,color)+leaf(x,119,22,-52,color);
    if(lavender)for(let j=0;j<6;j++) {
      body+=flower(x+Math.sin(j*3+i)*5,y+j*9,(count===4?8:11)+j,shade(white?'c6edff':'877bd4',16-j*7),
        white?'f5faff':'bba3f7',5,j*28);
    } else body+=flower(x,y,violet?16:12,end?'fff6db':'6254a6',end?'ffde9a':'eba84f',violet?5:4,21);
  }
  return body;
}

function field(ctx,name) {
  const {rectangle,cane,flower,shade,leaf,disk,polygon,regular,move,wrap}=paint(ctx);
  if(name==='huge_clover_petal') {
    return polygon([[128,118],[69,122],[17,94],[3,51],[25,7],[71,2],[111,32],[124,65]],'777777')+
      leaf(128,119,156,-46,'b7b7b7',0.39)+cane([[126,118],[81,73],[48,48,0.17]],6,'ededed');
  }
  if(name.startsWith('huge_clover_stem')) {
    const x=name.endsWith('back')?0:120;
    return rectangle(x,8,8,120,'929292')+rectangle(x+1,8,3,120,'bdbdbd');
  }
  if(name.endsWith('_stem'))return rectangle(0,32,8,24,'949494')+rectangle(1,32,3,24,'c0c0c0');
  if(name.startsWith('huge_lily_pad')) {
    // A single radial drawing divided into quarters, with the cleft on the north-east quarter.
    const points=regular(128,128,124,17,0.15);
    points.splice(2,0,[136,120]);
    let body=polygon(points,'717171')+polygon(points.map(([x,y])=>[x*0.95+6,y*0.95+5]),'ababab');
    for(let i=0;i<points.length;i++) {
      const [x,y]=points[i],a=points[(i+1)%points.length];
      const edge=(f,g)=>[128+((x-128)*f+(a[0]-128)*g),128+((y-128)*f+(a[1]-128)*g)];
      body+=polygon([[128,128],edge(0.76,0),edge(0.39,0.54),edge(0.11,0.3)],shade('aaaaaa',i%2?24:-14));
      body+=polygon([[128,128],edge(0.85,0),edge(0.63,0.11)],'878787');
    }
    body+=disk(128,128,15,'989898',7,-21);
    return move(name.endsWith('east')?-128:0,name.includes('south')?-128:0,body);
  }
  if(name==='clover'||name==='wildflower'||name==='white_petals') {
    let body='';
    for(const [i,[x,y,r]] of [[42,26,22],[14,14,9],[26,99,22],[51,78,11],[88,103,23],[107,22,20],
      [77,51,11]].entries()) {
      const c=name==='clover'?'cbcbcb':name==='white_petals'?'fff7e8':['cd74d8','8975db','eb609f'][i%3];
      body+=flower(x,y,r,c,name==='clover'?'858585':'f2d688',name==='clover'?3:5,32*i);
    }
    return body;
  }
  if(name.startsWith('waterlily')) {
    let body='';
    const outer=name.endsWith('outer');
    for(const [i,a] of [-55,-31,-7,17,45].entries()) {
      body+=leaf(64,129,(outer?111:88)-Math.abs(i-2)*16,a,shade(outer?'ef806c':'fb705a',i*5),0.35);
    }
    return body+leaf(62,128,outer?72:49,11,'ffad93',0.45);
  }
  throw Error('Unknown field '+name);
}

function scrub(ctx,name) {
  const {cane,leaf,move,disk,polygon,shade,flower,spiral,rectangle,mask}=paint(ctx);
  if(name==='waterlily_stem')return cane([[64,133],[59,80],[68,47],[65,-5]],9,'245125')+
    leaf(64,82,31,-43,'287436')+leaf(65,49,25,46,'308131')+flower(65,4,21,'ffc544');
  if(name==='willow_vine')return ctx.use('vegetation')({plant:'vine',density:4,color:'a4a4a4',bend:0.78});
  if(name==='bush'||name==='bramble_leaves') {
    return ctx.use('foliage')({form:name==='bush'?'broad':'oak',density:5,color:'b3b3b3',seed:84,
      size:name==='bush'?0.91:0.68});
  }
  if(name==='bramble_thorns') {
    let body='';
    for(const a of [11,111,202,277])body+=leaf(64,64,57,a,'d0907b',0.2);
    return body;
  }
  if(name==='dead_branch')return cane([[-2,63],[38,72],[72,52],[91,62],[132,41]],12,'574131')+
    cane([[58,61],[69,93],[94,89,0.25]],8,'6b513a')+cane([[39,71],[33,49],[17,43,0.31]],9,'59452f');
  if(name.startsWith('tiny_cactus')) {
    let body=disk(66,79,49,'657222',9,41);
    for(let i=0;i<5;i++) {
      const x=(i-2)*19;
      body+=cane([[64+x*0.68,121],[64+x,68],[65+x*0.67,29]],14,'84922b',0.33,i)+
        leaf(69+x,72,11,23,'fff9c3',0.25);
    }
    return body+(name.endsWith('alt')?'':flower(76,24,22,'ae4726'));
  }
  if(name.startsWith('tundra_shrub')) {
    const c=name.endsWith('red')?'95442f':'886027';
    let body='';
    for(let i=0;i<6;i++) {
      const x=8+i*21,y=73+13*Math.sin(i*4);
      body+=cane([[58+(x-58)*0.72,130],[x+6,94],[x,y,0.5]],8,'54412a')+leaf(x,y+12,26,-16,c);
    }
    return body;
  }
  if(['dune_grass','desert_grass','dead_grass'].includes(name)) {
    const [color,stage,density]={dune_grass:['a99c57',7,14],desert_grass:['a57238',2,7],
      dead_grass:['726350',3,9]}[name];
    return ctx.use('vegetation')({plant:'grass',color,stage,density,bend:0.62});
  }
  if(name.startsWith('high_grass')||name.startsWith('spanish_moss')) {
    const plant=name.endsWith('_plant'),moss=name.startsWith('spanish');
    let body='';
    for(let i=0;i<7;i++) {
      const x=10+i*18,y=moss?64-7*Math.sin(i):60+15*Math.sin(i);
      const c=shade(moss?'91bc77':'a0a0a0',16*Math.cos(i*7));
      const end=plant?-8:i%3*17;
      const strip=cane([[x,133],[x,118],[x+9*Math.cos(i*4),y],[x,end+9],[x,end,plant?1:0.07]],moss?13:8,c);
      body+=moss?'<g transform="translate(0 128) scale(1 -1)">'+strip+
        leaf(x,67,31,i%2?17:-21,c,0.19)+'</g>':strip;
    }
    return body;
  }
  if(name==='enderphyte'||name==='brimstone_bud'||name==='blackstone_spines') {
    const c=name==='enderphyte'?'ce913c':name==='brimstone_bud'?'e0982c':'312a40';
    const h=name==='enderphyte'?110:name==='brimstone_bud'?28:60;
    let body='';
    for(const [i,x] of [18,53,83,111].entries()) {
      const y=128-h*[0.46,1,0.75,0.35][i];
      body+=cane([[x,130],[x+3,y+9],[x,y,0.38]],12,c)+leaf(x,y+23,17,-33,c);
      if(name==='enderphyte')body+=leaf(x,y+42,23,36,c)+leaf(x,y+65,21,-47,c);
    }
    return body;
  }
  if(name==='blackstone_bulb')return cane([[64,132],[62,87],[65,62]],18,'401766')+
    leaf(62,130,39,55,'322437')+leaf(63,130,45,-26,'3d2736')+disk(64,59,31,'8021c9',8,51,11)+
    spiral(64,59,19,18,2,7,'bd67ff');
  if(name.startsWith('lumaloop')) {
    const c='c08634',plant=name.includes('plant'),lit=name.endsWith('lit');
    let body=cane([[67,135],[67,122],[97,70],[67,40],[67,plant?-9:10]],23,c);
    body+=cane([[38,106],[56,103],[82,79]],15,c);
    if(plant)body+=cane([[67,24],[37,24],[24,35],[45,52],[75,45]],18,c)+
      leaf(67,57,48,65,c,0.41);
    for(const [x,y] of (plant?[[32,99],[75,29]]:[[32,99]])) {
      body+=spiral(x,y,35,27,1.34,9,'75411d')+spiral(x-1,y-3,34,26,1.34,9,c)+
        (lit?disk(x,y,20,'ffe864',6,48,6):'');
    }
    return body;
  }
  throw Error('Unknown shrub '+name);
}
module.exports={field,bloom,tall,scrub};

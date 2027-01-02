'use strict';
// Concrete, clay, fired ground, enamel and inlay.
const colors={
  black:'10111a 211712 242227 a2302b 100e16',blue:'343698 4e405f 23214d 506ed3 7caaec',
  brown:'683f24 50372b 945835 29a4b0 e2a378',cyan:'187c89 5b6161 3d454a 209ba5 d8e2e2',
  gray:'393d42 3f2f2a 42474e 808e94 212629',green:'52622b 565928 607629 a5bf45 e9e5bf',
  light_blue:'248ac4 756f8e 46badf 2452a7 f9fcfd',light_gray:'83837c 897268 b1b7b7 1a9299 f3efea',
  lime:'62aa1b 697838 96cc28 f1aa1c fff9ba',magenta:'ab32a0 9a5a71 d361c4 983785 ffbad3',
  orange:'df630a ab5728 18b5af ed7610 fbd074',pink:'d96692 a95153 e575a0 f8a7c4 fcedf2',
  purple:'69269d 78485a 852eb8 33263f d569df',red:'932624 964432 b8362f e4675d 86201b',
  white:'d6dddf d7b9a7 eceef1 238ac9 ffce36',yellow:'edae18 b9852c ecb51f fff1ac 925432'
};
const masonry={
  bricks:'904530',mud_bricks:'705245',end_stone_bricks:'e8ebb5',stone_bricks:'898787',
  nether_bricks:'35161c',red_nether_bricks:'540918',mossy_stone_bricks:'797971',
  deepslate_bricks:'48484e',tuff_bricks:'75766c',polished_blackstone_bricks:'302c37',
  quartz_bricks:'edeae3',prismarine_bricks:'589f91'
};
function lip(k,material,c,accent,inlay) {
  const {r,p,shade,repeat,spin,move}=k;
  const brick=material.endsWith('bricks'),stone=material.endsWith('concrete');
  const joints=material.includes('nether')||material==='bricks'?3:2;
  const corner=shade(c,-30);
  return repeat(4,i=>{
    const light=i===0||i===3?1:-1;
    const side=shade(c,light*5);
    let body=r(0,0,11,1,side);
    const n=brick?joints:3;
    body+=repeat(n,j=>{
      const w=11/n,phase=(3*j+i)%5/10;
      return move(w*j,0,p([[0,0.28],[w*0.58,0.39],[w*(0.33+phase),0.69],[w,0.5],[w,1],[0,1]],
        shade(side,stone?-12:-8))+
        (brick?p([[0,0],[0.17,0],[0.29,0.42],[0.2,1],[0,1]],corner)+
          p([[0.2,0],[0.51,0],[0.26,0.76]],shade(c,21)):''));
    });
    if(accent)body+=repeat(2,j=>move(1.2+5.5*j,0,
      p([[0,0],[1.85,0],[2.36,0.55],[3.14,0],[4.03,0],[2.6,1],[1.49,1]],accent)+
      p([[0.88,0],[1.37,0],[2.42,1],[1.87,1]],inlay)));
    if(material==='mossy_stone_bricks')body+=p([[4,1],[5.45,0.7],[5.55,0],[6.1,0.68],[7.3,1]],'52613a');
    body+=p([[0,0],[11,0],[11,0.16],[7,0.15],[6.6,0.29],[6.4,0.14],[0.14,0.19]],shade(c,light*22))+
      r(1,0.82,10,0.18,shade(c,-light*17));
    return spin(90*i,6,6,body);
  });
}
function rim(material,...palette) {
  return {key:'block/'+material+'_pot_top',alpha:'cutout',composition:true,draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(lip(k,material,...palette));
  }};
}
module.exports=[rim('terracotta','9e6246'),...Object.entries(masonry).map(([name,c])=>rim(name,c)),
  ...Object.entries(colors).flatMap(([dye,line])=>{
    const [concrete,clay,...glaze]=line.split(' ');
    return [rim(dye+'_concrete',concrete),rim(dye+'_terracotta',clay),rim(dye+'_glazed_terracotta',...glaze)];
  })];

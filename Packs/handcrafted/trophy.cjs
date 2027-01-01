'use strict';
// The displays are miniature models. These rectangles describe the forward-looking features in model UVs.
const mounts={
  bear:['775131','35251d',[3.5,3.5,7,7],[4,5.5,6.5,7]],
  fox:['d36a34','292229',[2.33333,5.5,5,8.5],[3,10.5,4.33333,11.5]],
  wolf:['adaba3','302b34',[1,2,2.5,5],[1,7,1.75,8.5]],
  goat:['dfd6bf','655745',[11,14,12.25,15.75]],
  phantom:['435774','9bff79',[1.25,1.25,3,2]],
  spider:['372d34','e3453d',[10,6,12,10]],
  blaze:['e89825','5b321f',[2,4,4,8]],
  pufferfish:['e8b347','292735',[4,4,8,8]],
  silverfish:['89858a','26232f',[0.75,4.5,2.25,6]],
  skeleton:['d6d2bd','292730',[2,4,4,8]],
  wither_skeleton:['43414b','191720',[2,4,4,8]],
  horse_skeleton:['cdc3ac','383340',[0,5,1.75,6.25]],
  evoker:['646069','7acb9d',[4.5,3,5.5,4.25]],
  pillager:['735448','7acb9d',[2,2,4,4.5]],
  vindicator:['655f5b','7acb9d',[1,2,2,4.5]],
  witch:['553b62','c68ddb',[2,1,4,2.25]],
  creeper:['57a746','2f2531',[2,4,3,8]],
  salmon:['b34345','262b2a',[13.5,1.5,15,3.5]],
  red_tropical_fish:['d74c3a','282533',[4,13.5,7,16]],
  orange_tropical_fish:['e3863c','272935',[0,3,3,4.5]]
};

module.exports=function mount(ctx,species,regions) {
  const {pack,scale}=ctx.use('composition/upholster');
  const {rectangle,polygon,move,bevel,shade}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  const [color,eye,face,muzzle]=mounts[species];
  const bones=species.includes('skeleton');
  const fish=species.includes('tropical')||species==='salmon';
  const villager=['evoker','vindicator','witch','pillager'].includes(species);
  const split=species==='creeper';
  const base=ctx.use('rock')({color,seed:39,depth:bones?9:16});
  let body=pack(regions,(w,h,x,y)=>{
    const c=shade(color,((x+y)%13)-7);
    if(fish&&w>12)return bevel(0,0,w,h,0,1.2,c)+
      polygon([[0,h],[w*0.47,h*0.4],[w,h*0.66],[w,h]],'e3c67d');
    return bevel(0,0,w,h,0,Math.min(w/7,h/7,1.5),c,22);
  },base);
  function place(bounds,art) {
    const [u,v,x,y]=bounds;
    return move(u*8,v*8,scale(art,8*(x-u),8*(y-v)));
  }
  if(villager) {
    const stone=ctx.use('rock')({color:'818087',seed:47,count:39,depth:24});
    const cut=bevel(0,0,128,128,2,8,'8b8a8c')+polygon([[0,25],[55,41],[124,29],[122,47],
      [58,66],[7,51]],'59575a')+polygon([[17,23],[66,32],[117,26],[64,45]],'a7a5a1');
    const plate={
      evoker:[7.125,6.875,8.125,7.5],pillager:[0.5,10.75,2.5,12],
      vindicator:[0.25,10.75,1.25,12],witch:[11.25,8.5,13.25,9.125]
    };
    const label=bevel(0,0,128,128,7,11,'9fbabd',26)+rectangle(23,41,81,14,'607f87')+
      rectangle(38,71,54,11,'739095');
    return stone+place(face,cut)+place(plate[species],label);
  }
  const hue=color;
  let mask=bevel(0,0,128,128,0,8,hue,24);
  const positions=fish||split?[53]:[34,93];
  for(const x of positions) {
    const r=bones?21:fish?17:villager?12:14;
    mask+=disk(x,53,r,'25222a',6,-21)+disk(x,53,r*0.74,eye,6,22);
    if(!bones)mask+=disk(x-3,48,4,'f4ebcd',5,13);
  }
  if(bones)mask+=polygon([[29,104],[48,92],[72,98],[97,93],[92,107],[58,104],[39,110]],eye);
  if(split)mask+=polygon([[125,65],[125,113],[70,103],[54,119],[47,84],[92,80]],eye);
  if(species==='fox') {
    const ear=rectangle(0,0,128,128,'412e31')+bevel(16,35,95,93,3,4,'ebc5ac');
    body+=place([5.33333,1,6,2],ear)+place([3,1,3.66667,2],ear);
  }
  if(species==='wolf')body+=place([4.25,7.5,4.75,8.5],bevel(0,0,128,128,1,14,'644e46'));
  if(species==='goat') {
    const horn=bevel(0,0,128,128,1,7,'756459')+rectangle(0,32,128,17,'403837');
    body+=place([3.5,14.25,4,16],horn)+place([4,14.25,4.5,16],horn);
    mask+=polygon([[0,68],[27,81],[83,76],[128,66],[128,128],[0,128]],'f1ede0')+
      bevel(40,92,48,28,6,3,'382e30');
  }
  if(species==='blaze') {
    const fire=rectangle(0,0,128,128,'fac03c')+rectangle(0,0,128,33,'ffec82')+
      polygon([[0,75],[76,92],[128,54],[128,128],[0,128]],'ba4d19');
    body+=place([0,9,0.5,13],fire);
    mask+=polygon([[1,16],[36,7],[72,24],[119,11],[104,36],[39,26]],'ffedb3');
  }
  if(species==='pufferfish')mask+=polygon([[0,86],[25,65],[63,82],[115,69],[128,91],[128,128],
    [0,128]],'ffe5ad');
  if(fish)mask+=polygon([[0,99],[66,87],[128,71],[128,128],[0,128]],'ffe0ae');
  if(species==='spider')for(let i=0;i<4;i++)mask+=disk(24+i*26,79,8,eye,5,21);
  if(species==='pufferfish')mask+=bevel(40,72,48,32,6,5,'b16c45',-22);
  body+=place(face,mask);
  if(split) {
    // The open half exposes a skull, spine, four limb bones and a primed charge.
    const bone=bevel(0,0,128,128,0,9,'b8b6b1',26);
    const joint=bone+polygon([[0,64],[44,75],[128,60],[128,87],[68,96],[0,78]],'7c7779');
    const skull=bone+polygon([[29,33],[93,25],[99,52],[89,66],[29,67]],'39373b')+
      polygon([[0,93],[91,91],[97,118],[77,107],[0,105]],'575255');
    const charge=bevel(0,0,128,128,2,10,'c33326')+rectangle(0,41,128,46,'e6dac9')+
      rectangle(29,49,17,29,'4a3936')+rectangle(60,49,29,29,'4a3936');
    for(const uv of [[14.5,0,15.25,4],[14.5,4.5,15.25,8.5],[15.5,0,16,4],
      [11.25,9.5,12.25,10.5],[13.5,9.5,14.5,10.5],[10.25,9.5,11,10.5],
      [11.25,7.5,12.25,9],[15.25,9.5,15.75,11.5]])body+=place(uv,joint);
    for(const uv of [[8.75,0,10.5,3.5],[12,0,13,3.5],[13.25,0,14.25,3.5],
      [7.5,0,8.5,3.5]])body+=place(uv,bone);
    body+=place([10.75,0,11.75,3.5],skull)+place([10.25,5,11.25,7],charge);
  }
  if(muzzle)body+=place(muzzle,bevel(0,0,128,128,1,8,species==='fox'||species==='wolf'?'efd9bc':shade(color,24))+
    polygon([[25,21],[102,21],[85,61],[64,70],[31,52]],'30242a'));
  return body;
};

// Storage Delight 26.09.17-1.21-neoforge. The north slot changes on OPEN, not the slab or side slots.
'use strict';
const entries=[];
const add=(key,draw,checks={})=>entries.push({key:'block/'+key,draw,alpha:'opaque',...checks});
function pair(base,regions,render) {
  add(base+'_front',c=>render(c,false));
  add(base+'_front_open',c=>render(c,true),{state:{other:'block/'+base+'_front',regions}});
}
const cabinet=c=>c.use('pilot/cabinet');
const species=(color,handle,style,grain,boards,seed)=>({color,handle,style,grain,boards,seed});
const woods={
  acacia:species('ad613e','767073','louver',0,4,32),
  bamboo:species('dab954','f4d77c','bamboo',90,5,91),
  birch:species('e4ce9a','77512e','birch',0,2,15),
  cherry:species('e5a6a1','f0d7ae','cherry',90,3,16),
  crimson:species('763352','ae4572','crimson',90,2,20),
  dark_oak:species('523620','dfa42a','oak',90,2,74),
  jungle:species('9c6442','987050','jungle',90,4,62),
  mangrove:species('833336','bf6759','mangrove',90,3,21),
  oak:species('a27c47','9a9290','oak',0,3,82),
  spruce:species('715031','aa998b','knot',90,4,75),
  warped:species('217570','36ae9f','warped',90,3,29)
};
const slabs={
  polished_andesite:['817d76',18,1.2,34],
  polished_blackstone:['352f3d',16,1.35,82],
  polished_deepslate:['4c4b51',11,1.95,57],
  polished_diorite:['cbc9cb',17,1.1,19],
  polished_tuff:['676f6c',14,1.45,64],
  stone_bricks:['858182',22,1,23]
};

function slab(c,name) {
  const {rectangle,shade,polygon}=c.use('core');
  const {within,inset}=c.use('pilot/flux');
  const [color,depth,stretch,seed]=slabs[name];
  const surface=name==='stone_bricks'?
    inset(0,0,128,16,c.use('masonry')({color,rows:1,columns:1,stagger:0,depth,joint:1})):
    c.use('rock')({color,depth,seed,stretch,count:18,openPlanes:false,gap:0.03,bevel:0.22});
  return within(surface,[[0,0,128,16]])+
    polygon([[0,0],[128,0],[128,3],[87,3],[76,6],[77,3],[24,2],[0,3]],shade(color,18))+
    polygon([[0,14],[32,13],[38,10],[48,14],[128,14],[128,16],[0,16]],shade(color,-22))+
    rectangle(0,16,128,3,'170f18',0.44);
}

function side(c,wood,top=false,height=128) {
  const {shell,veneer,panel}=cabinet(c);
  const {bevel}=c.use('core');
  const timber=top?{...wood,grain:['cherry','louver'].includes(wood.style)?0:wood.grain,seed:wood.seed+1}:wood;
  if(!top&&wood.style==='warped')return shell(wood,height)+panel(wood,8,8,112,112);
  return shell(wood,height)+bevel(8,8,112,height-16,3,4,wood.color,-24)+veneer(timber,12,12,104,height-24,top);
}

for(const [name,wood] of Object.entries(woods)) {
  add(name+'_cabinet_side',c=>side(c,wood));
  add(name+'_cabinet_top',c=>side(c,wood,true));

  pair(name+'_bookshelf_with_door',[[0,0,8,16]],(c,open)=>{
    const {chamber,shell,panel,books,handle,hinge}=cabinet(c);
    const {strap}=c.use('hardware');
    let body=shell(wood);
    for(const y of [9,68])body+=chamber(wood,67,y,52,51)+books(71,y+46,y===68);
    body+=strap(65,59,56,9,wood.color,23);
    if(!open)return body+panel(wood,8,8,54,112)+handle(wood,35,64);
    return body+chamber(wood,9,9,52,50)+chamber(wood,9,68,52,51)+strap(7,59,56,9,wood.color,23)+hinge(wood,5,64);
  });

  pair(name+'_cabinet_with_glass_doors',[[0,0,16,16]],(c,open)=>{
    const {shell,chamber,hinge,glass,handle}=cabinet(c);
    const {strap}=c.use('hardware');
    const {bevel}=c.use('core');
    let body=shell(wood)+chamber(wood,8,8,112,52)+chamber(wood,8,68,112,52)+strap(6,59,116,10,wood.color,24);
    if(open)return body+hinge(wood,5,94)+hinge(wood,122,94);
    const {compose}=c.use('surface');
    const {outline}=c.use('hardware');
    const {octagon}=c.use('core');
    for(const x of [8,65]) {
      const frame=bevel(x,8,55,112,6,4,wood.color,30);
      const mask=outline(octagon(x+8,16,39,88,6));
      body+=glass(x+7,15,41,90)+compose({body:frame,mask,reverse:true})+
        handle(wood,x===8?52:76,110,false,true);
    }
    return body;
  });

  for(const material of Object.keys(slabs)) {
    const base=name+'_cabinet_with_'+material+'_countertop';
    add(base+'_side',c=>side(c,wood)+slab(c,material));
    pair(base,[[0,2,16,16]],(c,open)=>{
      const {shell,panel,handle,chamber,hinge}=cabinet(c);
      const {strap}=c.use('hardware');
      let body=shell(wood)+strap(0,16,128,8,wood.color,21)+slab(c,material);
      for(const x of [8,66]) {
        const left=x===8;
        if(open)body+=chamber(wood,x,24,54,95)+hinge(wood,left?5:122,70);
        else body+=panel(wood,x,24,54,95)+handle(wood,left?51:77,name==='dark_oak'?103:71,true,name==='dark_oak');
      }
      return body;
    });
  }

  for(const withBooks of [true,false])pair(name+'_drawer'+(withBooks?'_with_books':''),[[0,0,16,8]],(c,open)=>{
    const {shell,chamber,books,drawer}=cabinet(c);
    const {strap}=c.use('hardware');
    let body=shell(wood)+drawer(wood,8,8,112,52,open)+strap(6,60,116,8,wood.color,20);
    if(!withBooks)return body+drawer(wood,8,68,112,52,false);
    return body+chamber(wood,8,68,112,52)+books(15,115,false)+books(67,115,true);
  });

  pair(name+'_drawer_with_door',[[0,6,16,16]],(c,open)=>{
    const {shell,drawer,chamber,panel,hinge,handle}=cabinet(c);
    const {strap}=c.use('hardware');
    const body=shell(wood)+drawer(wood,8,8,112,36,false)+strap(6,44,116,8,wood.color,20);
    if(open)return body+chamber(wood,8,52,112,68)+hinge(wood,122,85);
    return body+panel(wood,8,52,112,68)+handle(wood,22,85,true);
  });

  pair(name+'_single_door_cabinet',[[0,0,16,16]],(c,open)=>{
    const {shell,chamber,panel,hinge,handle}=cabinet(c);
    const {strap}=c.use('hardware');
    const body=shell(wood);
    if(!open)return body+panel(wood,8,8,112,112)+handle(wood,104,64,true);
    return body+chamber(wood,8,8,112,52)+chamber(wood,8,68,112,52)+
      strap(6,60,116,8,wood.color,24)+hinge(wood,5,64);
  });

  pair('glass_'+name+'_cabinet',[[0,0,16,16]],(c,open)=>{
    const {shell,chamber,crock,glass,handle,panel}=cabinet(c);
    const {compose}=c.use('surface');
    const body=shell(wood)+chamber(wood,8,8,112,112)+crock(39,73,30,40,'835a46')+crock(74,57,29,56,'917b5e');
    if(open)return body;
    const mask='M18 108V54L40 33H88L110 54V108Z';
    const door=compose({body:panel({...wood,style:'plain'},8,8,112,112),mask,reverse:true});
    const pane=compose({body:glass(17,32,94,94,true),mask});
    return body+pane+door+handle(wood,64,21);
  });

  pair('small_'+name+'_drawers',[[0,0,8,8]],(c,open)=>{
    const {shell,drawer}=cabinet(c);
    let body=shell(wood);
    for(const x of [8,66])for(const y of [8,66])body+=drawer(wood,x,y,54,54,open&&x===8&&y===8);
    return body;
  });
}

// The pantry uses one continuous, static sprite twice as tall as the normal door.
add('oak_pantry_cabinet_front',c=>{
  const {shell,panel,handle,hinge}=cabinet(c);
  const wood=woods.oak;
  return {body:shell(wood,256)+panel(wood,8,8,112,240)+handle(wood,100,124,true)+
    hinge(wood,8,42)+hinge(wood,8,214),w:128,h:256};
});
add('oak_pantry_cabinet_side',c=>({body:side(c,woods.oak,false,256),w:128,h:256}));
module.exports=entries;

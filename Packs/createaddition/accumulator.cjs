'use strict';
const wiring=require('./winding.cjs');

function meter(ctx,old) {
  const {brass,iron,mount,polygon,bolt,tube,rectangle}=wiring(ctx);
  const metal=old?'987249':brass;
  // East face, 10 x 8. The rotating dial has its own 3 x 1 strip at (2,11). The renderer
  // swings through a half turn about local Y=6 and Z=8, i.e. (40,40) on this dial.
  let body=mount(0,0,10,8,metal)+mount(1,1,8,6,'443536',-18)+tube(88,0,16,80,metal,29)+
    mount(0,11,2,1,iron)+mount(2,11,3,1,'ded6c3')+rectangle(32,88,8,8,'f6f3ed');
  const point=(n,r)=>[40-r*Math.cos(n*Math.PI/9),40-r*Math.sin(n*Math.PI/9)];
  const ink=['3a7fa6','4f97bd','74cde0','a6d6c9','ded79f','edb45f','dd7a3e','be3726','d32722'];
  for(let i=0;i<9;i++)body+=polygon([point(i,14),point(i,27),point(i+0.92,27),point(i+0.92,14)],ink[i]);
  for(const x of [5,75])for(const y of [5,59])body+=bolt(x,y,3.3,metal);
  return body+bolt(40,40,6,'888183');
}

function casing(ctx,variant,connectedSheet) {
  const {brass,iron,steel,shade,rectangle,surround,connected,turn,bolt,rolled,boardwalk,clip,coil}=wiring(ctx);
  const metal=variant==='_dev'?steel:variant==='_old'?'916235':brass;
  const field=variant==='_variant2'?boardwalk('523420'):
    variant==='_dev'||variant==='_old'?rolled(shade(metal,-41)):
    coil(0,0,16,16,10,variant?'da9a58':'c86945');
  function skin(mask) {
    let body=field;
    // Outer columns are structural cheeks. Exposed conductors continue across interior cells only.
    const width=(mask&10)?62:64;
    for(const i of [0,2])if(!(mask&(i===0?8:2))) {
      const cheek=clip(0,0,width,128,rolled(metal))+
        rectangle(width-10,0,10,128,shade(metal,-45))+rectangle(width-13,0,4,128,shade(metal,29))+
        rectangle(21,0,6,128,shade(metal,-25))+rectangle(27,0,3,128,shade(metal,26));
      body+=turn(i*90,cheek);
    }
    for(const i of [0,2])if(!(mask&1<<i)) {
      let beam=rectangle(0,0,128,32,shade(metal,-23))+rectangle(0,4,128,23,metal)+
        rectangle(0,5,128,3,shade(metal,25))+rectangle(0,31,128,3,iron);
      if(variant==='_variant1'||variant==='_dev')beam+=bolt(64,15,6,metal);
      body+=turn(i*90,beam);
    }
    return body+surround(mask,metal,14,true);
  }
  return connectedSheet?connected(ctx.sheet,'rectangle',skin):skin(240);
}

function lid(ctx,old,linked) {
  const {brass,copper,connected,boardwalk,surround,rolled,rectangle,disk,bolt,shade}=wiring(ctx);
  const metal=old?'956131':brass;
  const wood=boardwalk('513326');
  function skin(mask) {
    const vertical=mask&5,horizontal=mask&10;
    if(!vertical&&!horizontal) {
      return rolled(metal)+surround(0,metal,14)+disk(64,64,38,metal,8,30)+
        disk(64,64,29,'6b3e26',8,-28)+bolt(64,64,21,copper,6);
    }
    // Only square footprints can form. The six line-only slots stay clear.
    if(!vertical||!horizontal)return '';
    const bus=old?'bd674c':'d48458';
    return wood+rectangle(0,44,128,40,'522919')+rectangle(0,47,128,32,bus)+
      rectangle(0,51,128,6,shade(bus,48))+rectangle(0,73,128,7,shade(bus,-31))+
      surround(mask,metal,18,true);
  }
  return linked?connected(ctx.sheet,'rectangle',skin):skin(240);
}

function chargedCasing(ctx,charged,linked) {
  const {coil,boardwalk,surround,connected,steel,box,polygon,group,disk,bolt}=wiring(ctx);
  const conductor=charged?boardwalk('136080'):box(0,0,16,16,'512c2b')+coil(0,0,8,16,9)+coil(8,0,8,16,9);
  function draw(mask) {
    const trim=surround(mask,charged?'6acaca':steel,14,true);
    if(charged||!(mask&10))return conductor+trim;
    const across=group('matrix(0 1 1 0 0 0)',conductor);
    if(!(mask&5))return across+trim;
    // Two banks of wire meet at the mitre. Continue every open edge with its own conductor profile.
    const upper=mask&1,lower=mask&4,left=mask&8,right=mask&2;
    const corners=[[0,0],[128,0],[128,128],[0,128]];
    const path=([a,b])=>'M'+a.join(' ')+'L'+b.join(' ')+'L64 64Z';
    const cuts=[];
    if(upper&&!right&&left)cuts.push(path([corners[1],corners[2]]));
    if(lower&&!left&&right)cuts.push(path([corners[3],corners[0]]));
    if(upper)cuts.push(path([corners[0],corners[1]]));
    if(lower)cuts.push(path([corners[2],corners[3]]));
    const window='<defs><clipPath id="bend"><path d="'+cuts.join('')+'"/></clipPath></defs>';
    let joint='';
    if(upper&&lower||left&&right)joint=disk(64,64,21,steel,8,27)+bolt(64,64,12,'c56745');
    return across+window+'<g clip-path="url(#bend)">'+conductor+'</g>'+joint+trim;
  }
  if(!linked)return draw(0);
  if(!charged)return connected(ctx.sheet,'omni',draw);
  // A miniature isometric block occupies the unused slot 22 in this historical sheet.
  const icon=polygon([[6,42],[64,10],[122,43],[122,90],[64,124],[6,89]],'60e8e7')+
    polygon([[13,44],[64,17],[115,44],[64,71]],'247795')+polygon([[13,50],[61,78],[61,114],[13,85]],'15526e')+
    polygon([[67,78],[115,51],[115,86],[67,114]],'142e54');
  const wrap=rows=>{
    rows[2][6]=icon;
    return ctx.sheet(rows);
  };
  return connected(wrap,'omni',draw);
}

module.exports=add=>{
  const root='modular_accumulator/';
  add(root+'block',ctx=>casing(ctx,'',false));
  add(root+'block_top',ctx=>lid(ctx,false,false));
  for(const suffix of ['','_dev','_old','_old2','_variant1','_variant2']) {
    add(root+'block_connected'+suffix,ctx=>casing(ctx,suffix,true));
  }
  for(const suffix of ['','_old']) {
    add(root+'block_top_connected'+suffix,ctx=>lid(ctx,Boolean(suffix),true),'cutout');
    add(root+'gauge'+suffix,ctx=>meter(ctx,Boolean(suffix)),'cutout');
  }
  for(const charged of [true,false]) {
    const prefix=charged?'overcharged_casing/overcharged_casing':'copper_wire_casing/block';
    add(prefix,ctx=>chargedCasing(ctx,charged,false));
    const checks={layout:'Create',borders:true};
    if(charged)checks.blankCells=[4,5,6,7,14,15,23,31,39,47,55,59,60,61,62,63];
    add(prefix+'_connected',ctx=>chargedCasing(ctx,charged,true),charged?'mapped':'sheet',checks);
  }
};

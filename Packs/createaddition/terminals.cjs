'use strict';
const wiring=require('./winding.cjs');

function bulb(ctx,on,old) {
  const {polygon,rectangle,shade,bevel,move}=wiring(ctx);
  const glass=on?'d7ede8':'7595a0';
  const wire=on?'ffdd79':'883e2a';
  const right=on?'fffceb':'bb6850';
  let body='';
  for(let i=0;i<4;i++) {
    body+='<g transform="rotate('+90*i+' 24 24)">'+
      polygon([[0,0],[48,0],[44,4],[14,5],[4,8]],shade(glass,12-14*i))+'</g>';
  }
  body+=polygon([[5,21],[16,7],[23,7],[15,16],[7,23]],glass)+
    polygon([[40,24],[42,31],[30,42],[23,42]],glass)+polygon([[9,28],[12,23],[24,11],[20,19]],glass);
  // Crossed planes behind the glass have a second 4 by 4 sample.
  const filament=old?'fffefa':right;
  return body+move(56,16,rectangle(2,17,6,15,'8e5749')+rectangle(24,16,6,16,'8e5749')+
    polygon([[1,21],[0,8],[9,4],[15,14],[24,1],[31,6],[31,21],[25,21],[25,10],[16,23],[7,12],[7,21]],wire)+
    polygon([[2,9],[8,6],[16,16],[25,3],[29,7],[25,6],[16,20],[7,10]],filament)+
    bevel(0,24,10,8,2,2,'d18a55')+bevel(22,24,10,8,2,2,'d18a55'));
}

function terminal(ctx,mode,large) {
  const {mount,box,tube,polygon,move,disk,steel,iron,shade}=wiring(ctx);
  const active=mode==='push'||mode==='pull';
  const metal=mode==='gold'?'edb647':'dc8254';
  const w=large?6:4;
  const x=large?4:0;
  const capX=4,capY=large?4:8;
  const centreX=(capX+w/2)*8,centreY=(capY+w/2)*8;
  let body=box(0,0,4,large?5:4,metal)+box(x,large?0:4,2*w,large?16:12,iron);
  if(large)body+=tube(0,0,32,40,metal,43);
  else for(const u of [0,16])body+=tube(u,0,16,32,metal,43);
  const porcelain=mode==='passive'?'b7afa4':active?'b9b7ab':steel;
  // Push goes into the base. Pull comes out of it. These arrows belong on the two side strips
  // of the outer insulator and the centre of the upper cap.
  function indicator(u,v,scale=1) {
    if(!active)return '';
    const sign=mode==='pull'?-1:1;
    const chevron=(y,color)=>polygon([[-9,y-6],[0,y-1],[9,y-6],[9,y+1],[0,y+6],[-9,y+1]],color);
    return move(u,v,'<g transform="scale('+scale+' '+(sign*scale)+')">'+
      chevron(1,'38282d')+chevron(-1,'fffbd4')+'</g>');
  }
  for(const u of [x,x+w]) {
    const y=large?2:6;
    body+=mount(u,y,w,2,porcelain)+indicator(8*u+4*w,8*y+8);
    if(!large)body+=mount(u,4,w,1,iron);
    for(const v of large?[4,10]:[8,12]) {
      const filled=v===(large?4:8)||u===capX;
      body+=mount(u,v,w,w,shade(porcelain,v>9?-19:0));
      if(filled)body+=disk(u*8+w*4,v*8+w*4,large?16:9,metal,8,30);
    }
  }
  return body+indicator(centreX,centreY,large?1:0.68);
}

function relayPins(ctx,metal,signal=false) {
  const {box,tube,mount,steel,iron}=wiring(ctx);
  let body=box(0,0,16,8,iron)+box(0,8,12,4,steel)+mount(0,12,4,4,iron);
  for(let i=0;i<8;i++)body+=tube(i*16,0,16,32,metal,35);
  for(let x=0;x<16;x+=4)body+=mount(x,4,4,2,steel)+mount(x,6,4,2,iron);
  for(const x of [0,4,8])body+=mount(x,8,4,4,steel);
  if(signal)body+=mount(12,10,4,2,metal);
  return body;
}

function relay(ctx,on,base) {
  const {fit,rectangle,bevel,bolt,shade,disk,iron,steel}=wiring(ctx);
  const red=on?'ef2316':'610e1b';
  const stone=base?'aaa7a3':'8f8e8d';
  const field=ctx.use('rock')({color:stone,count:6,depth:13,rounded:0.1,openPlanes:true});
  let body=rectangle(0,0,128,128,stone)+bevel(0,0,128,128,5,4,stone,23)+
    fit(4,4,120,120,field)+
    rectangle(53,0,22,128,'3b2831')+rectangle(56,0,16,128,red)+rectangle(57,0,4,128,shade(red,29));
  if(base)body+=rectangle(0,56,128,16,red)+disk(64,64,8,iron,8,27)+disk(64,64,6,steel,8,24);
  else body+=bevel(0,40,128,48,5,4,shade(stone,-17),20)+bevel(30,54,68,20,5,3,iron,-23)+
    bevel(33,58,62,12,4,3,red,31);
  for(const x of [12,116])for(const y of [11,117])body+=bolt(x,y,6,steel);
  return body;
}

module.exports=add=>{
  for(const mode of ['none','passive','push','pull']) {
    add('connector/copper_'+mode,ctx=>terminal(ctx,mode,false),'cutout');
    if(mode!=='passive')add('connector/large_'+mode,ctx=>terminal(ctx,mode,true),'cutout');
  }
  add('connector/gold_none',ctx=>terminal(ctx,'gold',true),'cutout');
  add('connector/connector',ctx=>relayPins(ctx,'df8556'),'cutout');
  add('connector/connector_gold',ctx=>relayPins(ctx,'edb647'),'cutout');
  for(const variant of ['','_off','_old_lit']) {
    add('connector/bulb'+variant,ctx=>bulb(ctx,variant!=='_off',variant==='_old_lit'),'cutout');
  }
  for(const state of ['off','on']) {
    const on=state==='on',prefix='redstone_connector/redstone_connector_';
    add(prefix+state,ctx=>relayPins(ctx,on?'ef2316':'610e1b',on),'cutout');
    add(prefix+'base_'+state,ctx=>relay(ctx,on,true));
    add('redstone_relay/redstone_relay_stone'+(on?'_on':''),ctx=>relay(ctx,on,false));
  }
};

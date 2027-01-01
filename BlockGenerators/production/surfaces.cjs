'use strict';
const {shade,rectangle,bevel,polygon}=require('../core.cjs');
const seedOf=text=>[...text].reduce((n,c)=>(Math.imul(31,n)+c.charCodeAt(0))>>>0,47);
function surface(context,{ns,key,color,solid,woods,leaves,spec}) {
  const {use,tile}=context;
  const [,family,wood]=key.split('/');
  const name=key.split('/').at(-1);
  const seed=seedOf(name);
  const orchard=ns==='productivetrees';
  if(spec?.metadata||spec?.grid?.slice(2).some(x=>x!==1)) return;
  if(ns==='expandedae'&&/^exp_io_port_side(_off)?$/.test(name)) {
    const base=use('panel')({color,rim:11,studs:1,depth:26,corner:7});
    const rim=name.endsWith('_off')?'50465b':'56e5cd';
    let body=base+bevel(19,24,90,80,8,5,'42334f',-22);
    for(let y=36;y<97;y+=17)body+=bevel(29,y,70,8,2,2,rim,31);
    return body;
  }
  if(['mekanism','mekanismgenerators'].includes(ns)&&solid) {
    if(/(_factory_(bottom|back)|reactor_frame|turbine_casing|steel_casing|structural_casing)$/.test(name)) {
      return use('panel')({color,rim:11,studs:1,corner:8,depth:18,shine:0.045});
    }
    if(/^(turbine_vent|saturating_condenser)$/.test(name)) {
      let body=use('panel')({color,rim:13,studs:1,corner:6});
      for(let y=23;y<110;y+=16)body+=bevel(22,y,84,11,3,3,shade(color,-35),-22);
      return body;
    }
  }
  if(ns==='immersiveengineering'&&solid&&/^storage_/.test(name)) {
    return use('panel')({color,rim:10,studs:1,depth:22,shine:0.13,corner:4,seed});
  }
  if(ns==='immersiveengineering'&&solid&&key.includes('/wooden_device/')&&/^.*crate(_top)?$/.test(name)) {
    const base=tile('oak',{color,depth:22,boards:4});
    const face=use('frame')({color,fill:base,width:12,plates:0});
    return face+polygon([[9,100],[99,10],[118,10],[10,118]],shade(color,18));
  }
  if(name.endsWith('_ore')&&solid) return use('production/minerals').deposit(context,name,seed,color);
  if(ns==='alltheores'&&name.endsWith('_block')||solid&&/^raw_\w+_block$/.test(name)) {
    return use('production/minerals').storage(context,name,seed,color);
  }
  if(orchard&&family==='door') {
    const species=wood.replace(/_(top|bottom)$/,'');
    const grain=seedOf(species);
    const style=solid?['Manor','Barn','Lodge'][grain%3]:'Manor';
    return use('extension/furniture').door({color:woods[species],seed:grain,trim:'746355',
      boards:4,depth:21,style})[wood.endsWith('_top')?0:1][0];
  }
  if(name==='holly_leaves'||name==='edelwood_log_leaves')return;
  if((orchard&&family==='leaves')||/^[a-z_]+_leaves$/.test(name)&&!name.includes('fallen')) {
    const form=/fir|pine|redwood|cypress|larch|spruce/.test(name)?'spear':
      /maple|sycamore/.test(name)?'maple':['oak','broad','star'][seed%3];
    if(orchard)color=leaves[name]||'aaa9aa';
    return (solid?rectangle(0,0,128,128,shade(color,-55)):'')+
      use('foliage')({seed,color,form,density:5,size:form==='spear'?0.99:0.88,variation:47});
  }
  if(!solid)return;
  if((orchard&&['planks','log','log_top','stripped'].includes(family))||
      /_(planks|log|log_top|stem|stem_top)$/.test(name)&&!name.includes('connected')) {
    const species=orchard?wood.replace(/_top$/,''):
      name.replace(/_(planks|log|stem)(_top)?$/,'').replace(/^stripped_/,'');
    const endgrain=family==='log_top'||name.endsWith('_top');
    const bark=!endgrain&&family!=='planks'&&!name.endsWith('_planks');
    const stripped=family==='stripped'||name.startsWith('stripped_');
    if(orchard) color=shade(woods[species],bark&&!stripped?-36:0);
    return tile(species==='spruce'?'spruce':'oak',{seed:seedOf(species),color,bark,endgrain,
      boards:bark?7:3,depth:stripped?11:22,knot:!bark&&seed%3===0,grain:2});
  }
  if(/(_bricks|_brick_block|_brick_tiles)$/.test(name)&&!/(cracked|mossy|layered|connected)/.test(name)) {
    return use('masonry')({seed,color,mortar:shade(color,-40),rows:4,columns:2,edge:4,joint:2,depth:24});
  }
  if(/^(\w+_)?(limestone|granite|slate|basalt|jasper|marble|soapstone|scoria|gabbro|stone)$/.test(name)) {
    return tile('stone',{seed,color,depth:21});
  }
  if(/_(wool|carpet)$/.test(name))return use('textile')({seed,color,fabric:'wool'});
}
module.exports=surface;

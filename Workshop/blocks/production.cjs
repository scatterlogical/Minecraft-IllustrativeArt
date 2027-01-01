'use strict';
const fs=require('node:fs');
const path=require('node:path');
const hash=require('node:crypto').createHash;
const optional=(dir,name)=>fs.existsSync(path.join(dir,name))?require(path.join(dir,name)):{};

// Reuse each pack's authored layout and pose definitions. Only the block renderer gets the shared parts.
module.exports=function production(dir,wave,contract,options={}) {
  const ns=path.basename(dir);
  const {native={},review={}}=require(path.join(dir,'pack.json'));
  const keys=require('../../Backlog/'+wave+'.json')[ns]
    .filter(k=>/^blocks?\//.test(k)&&!native[k]&&!review[k]).sort();
  if(hash('sha256').update(keys.join('\n')).digest('hex').slice(0,16)!==contract) {
    throw Error('Block list changed, review material assignments for '+ns);
  }
  const data=optional(dir,'block-layouts.json');
  const woods=optional(dir,'wood.json'),leaves=optional(dir,'foliage.json');
  const rules=optional(dir,'behaviour.json'),playback=optional(dir,'playback.json');
  const layouts=new Map();
  for(const family of ['direct','details','alignment','accents','uvart','skins','guiart','panels']) {
    for(const [key,spec] of Object.entries(optional(dir,family+'.json'))) {
      if(/^blocks?\//.test(key))layouts.set(key,[family,spec]);
    }
  }
  const base=require('../base.cjs');
  let assemble,kit;
  const controls=data.types.join('');
  if(controls.length!==keys.length||data.colors.length!==keys.length)throw Error('Incomplete materials for '+ns);
  return keys.map((key,index)=>{
    const [family,spec]=layouts.get(key)||[];
    const mapped=controls[index];
    const solid=mapped==='s';
    const color=options.palette?.[key]||data.colors[index];
    const shape=data.masks?.[index];
    const alpha=mapped==='b'?'blank':solid?'opaque':'mapped';
    const pair=ns==='securitycraft'&&key==='block/keycard_lock_on'?'block/keycard_lock_off':
      ns==='expandedae'&&key==='block/exp_io_port_side'?'block/exp_io_port_side_off':null;
    return {key,composition:true,alpha,...(pair?{distinct:[pair]}:{}),draw(context) {
      const {use}=context;
      const core=use('core');
      if(mapped==='b')return core.rectangle(0,0,128,128,color,0);
      const params={ns,key,solid,woods,leaves,spec,color,sheet:mapped==='f'};
      const special=(!params.sheet||options.group==='c')&&use('production/'+options.group)(context,params);
      const surface=special||(!params.sheet&&use('production/surfaces')(context,params));
      if(surface) {
        const window=data.windows?.[index];
        if(window) {
          const [columns,rows,rects]=data.islands[window[0]-1];
          const glass=use('glass')({color:'bad5dd',opacity:window[1]/255,glazing:'stained',shine:0.23});
          const trim=use('production/finish').contour(rects,columns,rows,color);
          return glass+clip(surface,columns,rows,rects,128,128,trim);
        }
        if(!solid)return surface;
        const backing=core.rectangle(0,0,128,128,color);
        if(typeof surface==='string')return backing+surface;
        return {...surface,body:backing+surface.body};
      }
      const joinery=use('production/joinery'),finish=use('production/finish');
      if(!kit) {
        kit=require('../fittings.cjs')({...base,pin:joinery.pin,joinery,finish});
        if(fs.existsSync(path.join(dir,'art.cjs')))assemble=require(path.join(dir,'art.cjs'))(kit);
      }
      const rule=rules[key];
      const draw=family?require('../'+(family==='panels'?'guiart':family)+'/index.cjs'):null;
      const layer=draw?draw(kit,ns,key,spec):assemble(key,rule);
      const drawing=rule&&typeof rule!=='string'?require('../behaviour.cjs')(key,rule,layer):layer;
      const art=typeof drawing==='string'?{body:drawing}:{...drawing};
      const w=art.w||128,h=art.h||w;
      if(playback[key])art.mcmeta={...art.mcmeta,animation:playback[key]};
      const strip=use('production/strips')(context,ns,key,art,color,data.liquids?.[index]);
      if(strip)art.body=strip;
      else if(!spec?.poses||!art.body.includes('id="pose0"')) {
        art.body=finish.lacquer(art.body,spec?.kind||options.kind,options.contrast);
      }
      if(data.back?.includes(index)||shape)art.body=use('core').rectangle(0,0,w,h,color)+art.body;
      if(shape) {
        const [width,height,rects]=data.islands[shape-1];
        const trim=finish.contour(rects,width,height,color);
        art.body=clip(art.body,width,height,rects,w,h,trim);
      }
      if(ns==='securitycraft'&&key.startsWith('block/keycard_lock_')) {
        const active=key.endsWith('_on');
        art.body+=core.bevel(16,28,5,8,1,1,active?'621728':'f54844')+
          core.bevel(35,28,5,8,1,1,active?'46f877':'235339');
      }
      if(ns==='crystalix'&&key.endsWith('_top')) {
        const value=key.endsWith('color_top')?0.82:1;
        art.body=core.rectangle(0,0,w,h,color,value)+art.body;
      }
      if(ns==='ldlib2'&&key.includes('_bloom')) {
        art.body=core.rectangle(0,0,w,h,'c06d25',key.endsWith('_ctm')?0.69:0.48)+art.body;
      }
      const opacity=data.opacity?.[index];
      if(opacity)art.body='<g opacity="'+opacity/255+'">'+art.body+'</g>';
      return art;
    }};
  });
};

function clip(body,columns,rows,rects,w,h,trim) {
  const transform='scale('+w/columns+' '+h/rows+')';
  let mask='';
  for(let i=0;i<rects.length;i+=4) {
    const [x,y,a,b]=rects.slice(i,i+4);
    mask+='M'+x+' '+y+'h'+a+'v'+b+'h-'+a+'Z';
  }
  return '<defs><clipPath id="islands"><path transform="'+transform+'" d="'+mask+'"/></clipPath></defs>'+
    '<g clip-path="url(#islands)">'+body+'<g transform="'+transform+'">'+trim+'</g></g>';
}

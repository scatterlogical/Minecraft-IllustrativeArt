'use strict';
const entries=[];
const metal={
  aluminum:'c6d4d8',iridium:'988e8b',lead:'7889bb',nickel:'cdba95',osmium:'7fa3b0',
  platinum:'85dcfa',silver:'dbdcea',tin:'b3d5f3',uranium:'8cc666',zinc:'99c9c5'
};
const gems={cinnabar:'dc3448',fluorite:'a68bdb',peridot:'accb2e',ruby:'f33e77',
  salt:'f0edde',sapphire:'3b8beb',sulfur:'e5b425'};
const alloy={brass:'ddae51',bronze:'be861b',constantan:'c9ae50',copper:'c76f51',electrum:'f0df70',
  enderium:'197679',invar:'b0b4a7',lumium:'ffce54',signalum:'df6a14',steel:'646570'};
const hosts={
  stone:ctx=>ctx.tile('stone'),
  deepslate:ctx=>ctx.tile('deepslate'),
  nether:ctx=>ctx.use('timber')({seed:135,color:'702021',boards:5,bark:true,grain:1,depth:22,angle:90,bend:1.24}),
  end:ctx=>ctx.use('rock')({seed:19,color:'e0db9f',depth:24,count:18,openPlanes:false,bevel:0.14}),
  other:ctx=>ctx.use('rock')({seed:81,color:'152a2f',depth:18,stretch:1.3})
};
function add(key,draw) {
  entries.push({key:'block/'+key,draw,alpha:'opaque',composition:true});
}
for(const [index,[name,color]] of Object.entries({...metal,...gems,...alloy}).entries()) {
  const seed=41+index*17,gem=name in gems;
  if(!(name in alloy))for(const [host,ground] of Object.entries(hosts)) {
    const prefix=host==='stone'?'':host+'_';
    add(prefix+name+'_ore',ctx=>{
      const {shade}=ctx.use('core');
      const hue=name==='fluorite'?'939de3':color;
      return ctx.use('ore')({seed,host:ground(ctx),color:hue,glint:shade(hue,84),
        sides:gem?6:5,count:7+index%4,scale:1.08,aspect:0.85+index%5*0.09,tilt:index%3*28,
        patina:name==='fluorite'?'68e2e6':name==='cinnabar'?'902033':null});
    });
  }
  if(name in metal)add('raw_'+name+'_block',ctx=>ctx.use('rock')({
    color,seed,aggregate:true,count:14,variation:42,depth:47,bevel:0.29,roughness:0.63
  }));
  add(name+'_block',ctx=>{
    const k=ctx.use('seasonal')(ctx);
    if(name==='salt'||name==='sulfur')return ctx.use('rock')({color,depth:22,count:24,seed,aggregate:true});
    if(gem) {
      const frame=k.tile('panel',{color:'684635',studs:1,style:'square',rim:15,corner:5});
      const jewel=k.panel(1.68,1.68,12.64,12.64,color,1.52,47);
      return k.atlas(frame+jewel+k.gleam(3.25,3.27,5.1,4.8)+k.gleam(8.23,3.27,2.6,3.1,0.19));
    }
    const rivets=['steel','invar','iridium','aluminum','lead'].includes(name);
    const segmented=['copper','lumium','bronze'].includes(name);
    return ctx.use('panel')({color,seed,cut:segmented?2:1,corner:segmented?4:10,rim:segmented?7:14,
      studs:rivets?3:0,depth:32,shine:0.17,recess:name!=='enderium',chipping:0.21});
  });
}
for(const flow of [false,true])add('fluid/molten_metal'+(flow?'_flow':''),ctx=>{
  const count=flow?16:20;
  const timing=flow?{frametime:3}:{frametime:2,frames:Array.from({length:38},(_,i)=>Math.min(i,38-i))};
  const k=ctx.use('seasonal')(ctx);
  const strip=k.animate(count,timing,i=>k.tile('fluid',{seed:17,flow,color:'cacaca',glow:'ffffff',
    phase:i/(flow?count:40),depth:36,bands:4,bubbles:flow?5:0}));
  return flow?{...strip,body:k.scale(2,2,strip.body),w:256,h:256*count}:strip;
});
module.exports=entries;

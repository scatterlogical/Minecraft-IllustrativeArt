'use strict';

const wood={
  oak:'836239',acacia:'b3623f',birch:'c6a56b',crimson:'753d51',dark_oak:'443123',jungle:'a46844',
  mangrove:'82383a',spruce:'65452a',warped:'237570'
};
const stones={
  andesite:'8b898b',asurine:'465777',calcite:'e2dedf',crimsite:'833342',deepslate:'535158',diorite:'c3c1bf',
  dripstone:'887065',granite:'a46d5a',limestone:'c1b9a5',ochrum:'ac8051',scorchia:'303439',scoria:'4b3833',
  tuff:'707268',veridium:'246357'
};
const drawWindow=require('./windows.cjs');
const {cut,quartz}=require('./inlay.cjs');
const entries=[];

function connected(name,simple,draw) {
  entries.push({key:'block/'+name,composition:true,alpha:'sheet',draw:ctx=>{
    const layout=simple?'Simple':'Full';
    const [columns,rows,masks]=ctx.use('extension/layouts').layouts[layout];
    const fusion={type:'connecting',connections:{type:'false'}};
    if(simple)fusion.layout='simple';
    // The normal and connecting models share this resource. A regular face selects tile zero.
    const {ground='',prelude='',cell}=draw(ctx);
    const tiles=Array.from({length:rows},(_,y)=>Array.from({length:columns},(_,x)=>{
      const mask=masks[columns*y+x];
      if(mask===undefined)return '';
      return (ground?'<use xlink:href="#field"/>':'')+cell(mask);
    }));
    const atlas=ctx.sheet(tiles);
    if(ground)atlas.body='<defs><g id="field">'+ground+'</g></defs>'+atlas.body;
    atlas.body=prelude+atlas.body;
    const blankCells=Array.from(masks.keys()).filter(i=>masks[i]===undefined);
    return {...atlas,blankCells,mcmeta:{fusion}};
  }});
}
for(const [timber,color] of Object.entries(wood)) {
  for(const design of ['bars','covered','diagonal','large','panes','rounded','slim','swirling','tiles']) {
    const name=timber+'_window_'+design;
    entries.push({key:'block/'+name+'_end',composition:true,alpha:'opaque',draw:({use})=>
      use('timber')({color,boards:2,grain:2,depth:16,groove:6,chipping:0.88})});
    connected(name+'_side',design!=='tiles',ctx=>drawWindow(ctx,design,color));
  }
}
for(const [material,color] of Object.entries(stones)) {
  for(const finish of ['polished','small_brick']) {
    connected(material+'_cut_'+finish,false,ctx=>cut(ctx,material,color,finish));
  }
}
for(const finish of ['bricks','chiseled','crushed','polished_block','squares','tiles']) {
  connected('rose_quartz_'+finish,finish==='bricks',ctx=>quartz(ctx,finish));
}
module.exports=entries;

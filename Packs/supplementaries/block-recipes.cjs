'use strict';
const parts=require('./parts.cjs');
const recipes=[];
function add(name,draw,alpha='opaque') {
  recipes.push({key:'block/'+name,alpha,composition:true,draw(ctx) {
    const kit=parts(ctx),result=draw(kit);
    const sprite=typeof result==='string'?kit.atlas(result):result;
    // surface.compose derives the clip id from the mask. Repeated UV slots can share its definition.
    const seen=new Set();
    sprite.body=sprite.body.replace(/<defs><clipPath .*?<\/clipPath><\/defs>/g,definition=>{
      if(seen.has(definition))return '';
      seen.add(definition);
      return definition;
    });
    return sprite;
  }});
}
const cut=(name,draw)=>add(name,draw,'cutout');
const dyes={
  black:'28242b',blue:'293875',brown:'774323',cyan:'178987',gray:'42474d',green:'506e25',
  light_blue:'5eb8dc',light_gray:'acaaab',lime:'88bc27',magenta:'be4ab0',orange:'e36a25',
  pink:'e98ea8',purple:'642582',red:'a72c27',white:'edece3',yellow:'efb52a'
};
for(const name of ['iridescence','market','automation','construction','mechanisms','garden','lights','kitchen']) {
  require('./'+name+'.cjs')(add,cut,dyes);
}
module.exports=recipes;

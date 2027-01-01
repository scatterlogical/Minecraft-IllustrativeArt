'use strict';
const roofs=require('./roofs.cjs');
const timberFrame=require('./joinery.cjs');
const entries=[];
function add(name,draw,alpha='opaque') {
  entries.push({key:'block/'+name,composition:true,draw,alpha});
}

// The small translucent cube has holes through its two blades. The tag is only the crossed
// tools, since TagSubstitutionRenderer inserts a captured block behind the cutout overlay.
function substitution({use},mode) {
  const {polygon,move,group,facets,shade}=use('core');
  const {compose}=use('surface');
  const {outline}=use('hardware');
  const stencil=mode==='',tag=mode==='tag',fluid=mode==='fluid';
  const deck=tag?'':fluid?use('fluid')({color:'385ba3',glow:'6e98eb',depth:23,bubbles:0,bands:5}):
    use('timber')({color:stencil?'b69e66':'4a301a',depth:18,grain:2,boards:stencil?3:2,seed:54});
  const handle=stencil?'765733':'734520',edge=stencil?'b09059':tag?'968246':'8c744d';
  const face=tag?'4447de':'f7f3f1';
  let tools='',holes='';
  for(const flip of [false,true]) {
    const mirror=x=>flip?128-x:x;
    const points=list=>list.map(([x,y])=>[mirror(x),y]);
    let shovel=polygon([[47,50],[52,46],[114,113],[108,120]],shade(handle,-35))+
      polygon([[48,50],[51,47],[111,113],[107,115]],handle)+
      polygon([[48,51],[51,48],[77,79],[72,76]],shade(handle,32))+
      polygon([[89,96],[109,120],[116,113],[94,91]],shade(handle,-24));
    const head=[[12,21],[27,14],[42,17],[55,33],[52,42],[57,53],[40,57],[27,52],[12,39],[9,29]];
    const inner=[[18,25],[28,20],[39,22],[49,34],[46,41],[49,49],[40,51],[30,47],[18,37],[15,29]];
    shovel+=facets(head,inner,edge,40,face)+polygon([[29,20],[39,22],[49,34],[46,41],[31,37]],shade(face,32))+
      polygon([[16,30],[39,44],[49,44],[49,49],[40,51],[30,47],[18,37]],shade(face,-36))+
      polygon([[20,22],[30,19],[23,29],[17,32]],'ffffff',0.78)+
      polygon([[41,54],[54,41],[61,54],[54,61]],edge)+polygon([[45,51],[52,44],[56,51]],shade(edge,36));
    tools+=flip?group('translate(128 0) scale(-1 1)',shovel):shovel;
    holes+=outline(points(inner));
  }
  if(tag)return tools;
  if(stencil)return compose({body:deck+tools,mask:holes,reverse:true,opacity:183/255});
  const shadow=move(1,4,tools.replace(/fill="#[a-f0-9]+"/gi,'fill="#171524"'));
  return deck+compose({body:shadow,opacity:0.42})+tools;
}

for(const mode of ['','fluid','solid','tag']) {
  add('block'+mode+'substitution',ctx=>substitution(ctx,mode),mode==='tag'?'cutout':mode?'opaque':'translucent');
}

// The archive also retains building materials without corresponding local block models.
// These use their own historical texture slots, independent of Domum Ornamentum.
for(const [color,clay] of Object.entries({beige:'bba789',brown:'715446',cream:'e2bd8f'})) {
  add('bricks/'+color+'_bricks',({use})=>use('masonry')({rows:4,columns:2,color:clay,
    mortar:use('core').shade(clay,-39),depth:26,seed:21,edge:4,joint:2,corner:4,bend:0.62}));
  add('bricks/'+color+'_stone_bricks',({use})=>{
    const {shade}=use('core');
    return use('masonry')({color:shade(clay,-10),mortar:shade(clay,-53),depth:26,
      rows:2,columns:1,seed:83,edge:7,corner:6,chipping:0.91});
  });
}
timberFrame(add);
roofs(add);
module.exports=entries;

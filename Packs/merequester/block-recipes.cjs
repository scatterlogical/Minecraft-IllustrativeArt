// ME Requester 1.5.0. The recess behind the four-unit cheeks shares their atlas at UV 3..13.
'use strict';
function requester({use},color) {
  const {housing,iron,ceramic}=use('pilot/flux');
  const {bevel}=use('core');
  let body=housing()+bevel(21,21,86,86,8,4,iron,-25)+bevel(28,28,72,72,4,4,ceramic,-32);
  for(let x=34;x<96;x+=21)for(let y=34;y<96;y+=21)body+=bevel(x,y,18,18,3,3,color,30);
  return body;
}
const animation={interpolate:true,frames:[{index:0,time:16},{index:1,time:2}]};
module.exports=[
  {key:'block/requester',alpha:'opaque',draw:c=>requester(c,'48475d')},
  {key:'block/requester_active',alpha:'opaque',animation,frameCount:2,
    state:{other:'block/requester',regions:[[4,4,12,12]],eachFrame:true},
    draw:c=>({...c.sheet(['d96eda','ffa2ea'].map(color=>[requester(c,color)])),mcmeta:{animation}})}
];

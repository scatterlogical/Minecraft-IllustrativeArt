'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
const slots=require('./slots.json');
function paint(name,k,i,n,w){
  const {ink,iron,brass,bronze,shade,fill,r,repeat,disk,panel,bauble,pen}=k;
  const metal=name.endsWith('iron')?iron:name.endsWith('bronze')?bronze:brass;
  const dark='463b40',salt='d8a1e6',fire='ffa030';
  const model=name.replace(/incubator_vessel_.*/,'incubator_vessel').replace('incubator_gold','incubator');
  if(slots[model]){
    let body=r(0,0,w,w,ink);
    const materials={
      calcination_oven:[iron,bronze,iron,bronze,bronze,bronze,bronze,iron,iron,fire,fire],
      distiller:[...Array(8).fill('856547'),iron,iron,bronze,bronze,bronze,bronze,brass,iron,iron,'86c9d4',
        bronze,bronze,'72b7b6',brass,brass,brass,'c1e7e3','c1e7e3','c1e7e3','c1e7e3',bronze],
      incubator_vessel:[metal,...Array(12).fill(dark),'92ced0',metal,metal,dark,dark,dark,dark,metal,metal,metal,metal],
      incubator:[dark,bronze,name==='incubator_gold'?brass:iron,brass,bronze,bronze,brass],
      sal_ammoniac_tank:[bronze,'aed3da',iron,iron,iron,iron,bronze,iron,bronze,iron,bronze],
      sal_ammoniac_accumulator:[iron,bronze,iron,bronze,bronze,bronze,bronze,'aba0c4',bronze],
      mercury_catalyst:['c7c1c9',brass,brass,brass,brass],
      liquefaction_cauldron:[dark,dark,iron,iron,bronze],
      reformation_source_pedestal:[dark,iron,bronze,bronze,bronze,iron,iron,'71d8de'],
      reformation_target_pedestal:[dark,bronze,bronze,iron,iron,'d57651'],
      reformation_result_pedestal:['645974',brass,iron,iron,brass]
    };
    if(model==='mercury_catalyst')materials[model].push(...Array(20).fill(brass));
    const heat=name.endsWith('_lit');
    const used=new Set();
    slots[model].forEach((faces,index)=>{
      const c=materials[model]?.[index]??(model.includes('brazier')&&index>=16&&index<=24?
        heat?fire:'623e33':index>=25?bronze:dark);
      for(const [x,y,a,b] of faces){
        const id=[x,y,a,b].join();
        if(used.has(id))continue;
        used.add(id);
        body+=panel(x,y,a,b,c,.43);
        if((model==='incubator_vessel'&&index===13||model==='incubator'&&index===2)&&a>5&&b>4){
          body+=k.place(x,y,a,b,k.barrel('825030',model==='incubator'?metal:iron))+
            panel(x+a*.34,y+b*.39,a*.32,b*.28,metal,.4)+bauble(x+a*.5,y+b*.53,.85,'723522');
        }else if(model==='sal_ammoniac_accumulator'&&index===7&&a>5&&b>4){
          body+=k.place(x,y,a,b,k.port(8,8,6.7,iron,'345489')+k.star(8,8,3.8,'d2f6ff',4));
        }else if(a>5&&b>4){
          if(['92ced0','aed3da','aba0c4','86c9d4','c1e7e3'].includes(c))body+=k.gleam(x+.61,y+.4,a*.6,b-.8);
          else if(model.includes('pedestal')||model==='mercury_catalyst'){
            body+=k.star(x+a/2,y+b/2,Math.min(a,b)*.42,model.includes('source')?'54dcdf':brass,4);
          }else body+=repeat(2,j=>bauble(x+1+j*(a-2),y+1,.46,shade(c,28)));
        }
      }
    });
    if(model==='mercury_catalyst'){
      // Separate the transparent catalyst windows from the metalwork in source UV units.
      const glass=[[46,0,6,4],[28,14,12,12],[50,14,6,2],[50,22,6,2],[50,30,6,2],[32,26,6,2],
        [14,28,24,10],[44,32,2,6],[14,38,18,2],[38,44,8,2],[0,46,10,2],[19,46,1,2],[38,46,2,4],
        [48,46,8,2],[6,48,4,4],[15,48,5,4],[48,48,2,4],[46,49,1,6],[15,52,4,2]];
      const mask=glass.map(rect=>k.box(...rect)).join(' ');
      body=k.compose({body,mask,reverse:true},{body,mask,opacity:128/255});
    }
    return k.scale(16/w,16/w,body);
  }
  if(name.endsWith('_ore'))return k.tile('ore',{color:salt,host:k.use('rock')({
    color:name.startsWith('deep')?'48434e':'858285'}),count:6,aspect:1.35});
  if(name.startsWith('sal_ammoniac/'))return k.liquid('a09ba8','ece6ea',i/n,name.endsWith('flow'),.706);
  if(name.startsWith('fermentation')){
    const oak='c3842f';
    if(name.includes('side'))return k.barrel(oak,'744122')+(name.includes('front')?
      k.port(8,8,3.4,bronze,name.endsWith('active')?'ffe776':'603829'):'');
    if(name.endsWith('bottom'))return k.wood(oak)+k.rim('965423');
    return k.wood(oak,90)+k.ring(8,8,7.9,'955524')+(name.endsWith('open')?disk(8,8,5.6,'372018',12):
      k.crop(k.wood(oak),[2.8,2.8,10.4,10.4])+panel(6,6.8,4,2.4,iron));
  }
  if(name==='emitter_socket')return fill(ink)+panel(0,0,16,16,iron)+k.screws(dark);
  if(name.endsWith('emitter'))return r(8,0,8,8,'827c86')+
    k.compose({body:r(0,0,8,9,'827c86')+panel(0,0,8,8,name.startsWith('caloric')?'ffae77':'f2dfff'),
      opacity:168/255})+
    bauble(12,3.93,3.9,name.startsWith('caloric')?'ffd941':salt,true);
  if(name==='incubator_pipe')return fill(dark)+panel(4,0,4,16,iron)+panel(0,8,12,2,bronze);
  if(name.endsWith('filter'))return k.stone('c5c1be')+k.rim('958c85',.64);
  if(name==='logistics_node')return fill('628d27')+k.rim('3b551f',.8)+k.screws('85aa43');
  if(name.endsWith('connector')||name.endsWith('base'))return fill(dark)+k.grate(0,0,16,6,2,iron);
  if(/^logistics_(fluid|item)_/.test(name)){
    const c=name.includes('fluid')?'528da3':'b5774a',up=name.endsWith('extractor');
    return fill(c)+r(0,2,8,1.8,up?'a33129':'649338')+repeat(4,j=>panel(j*2,2,2,12,c,.3)+repeat(3,l=>
      k.move(j*2,4+4*l,k.spin(up?0:180,1,0,pen('M0 0L1 -1L2 0',up?'38252b':'ffce63',.45)))));
  }
  throw Error(name);
}

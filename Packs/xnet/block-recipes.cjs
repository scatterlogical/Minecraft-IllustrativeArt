'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const inputs=require('./model-inputs.json');

// CableColor ordinal order. Routing uses a neutral signal stripe and changes contact colour.
const jackets=['075955','902d2d','aba12b','219627','086ba7'];
const stripes=['81bdb4','eb948d','eee582','89e66c','b9c4cc'];
const ends={corner_:'nw',cross_:'nwse',end_:'w','':'we',none_:'',three_:'nws'};

function contact(ctx,type,advanced) {
  const {turn,bevel,polygon,shade}=ctx.use('core');
  const {housing}=ctx.use('composition/rftools');
  const trim=type===4?'269adb':advanced?'62ea41':'178881';
  const color=jackets[type];
  let rim=housing('open')+bevel(13,13,102,102,12,4,'77777d',-25)+bevel(17,17,94,94,9,4,'252c34',-25);
  for(const angle of [0,90,180,270]) {
    if(type===4)rim+=turn(angle,bevel(22,18,84,10,4,2,trim,27));
    else for(let i=0;i<5;i++)rim+=turn(angle,bevel(27+i*15,18,14,10,2,2,trim,27));
  }
  return rim+bevel(30,30,68,68,10,6,color,35)+
    polygon([[36,65],[65,36],[90,36],[36,90]],shade(color,21),0.5);
}

function display(ctx,model,error,i) {
  const {rectangle,bevel,polygon}=ctx.use('core');
  const {screen,ink,teeth,led}=ctx.use('composition/rftools');
  const light=error?'ffe9d3':'deffed',shadow=error?'6a1821':'133535';
  const line=(d,c,w)=>'<path d="'+d+'" stroke="#'+c+'" stroke-width="'+w+'" fill="none"/>';
  const glow=d=>line(d,shadow,9)+line(d,light,5);
  function server(x) {
    return bevel(x,30,28,68,4,3,light,15)+bevel(x+4,35,20,59,2,3,shadow,24)+
      rectangle(x+6,40,16,5,light)+rectangle(x+6,50,16,5,light)+
      rectangle(x+8,73,4,15,light,0.67)+rectangle(x+16,73,4,15,light,0.67);
  }
  switch(model) {
    case 'router':return screen({error})+server(31)+server(69);
    case 'wireless_router':return screen({error})+server(30)+led(68,64,6,light)+
      glow('M77 49L83 55V73L77 79 M85 39L96 52V76L85 89');
    case 'proxy':return screen()+bevel(56,51,16,43,3,3,'986439',25)+
      bevel(50,38,28,21,5,4,'ce3029',47)+led(64,43,10,'ff6a18');
    case 'front_template':return screen({h:66})+teeth();
    case 'controller':{
      let body=screen({error,h:58})+glow('M37 58V46L49 37H79L91 46V58')+
        led(37,57,10,light)+led(91,57,10,light)+bevel(49,27,30,20,5,3,shadow,22)+
        bevel(53,31,22,12,3,2,light,18)+bevel(16,87,96,26,5,4,ink,-24);
      for(let j=0;j<8;j++) {
        const distance=Math.abs(j-i);
        body+=bevel(21+11*j,92,9,16,2,1,error?'ec5750':'5acb96',26)+
          rectangle(21+11*j,92,9,16,'fffde8',distance===0?1:distance===1?0.45:0);
      }
      return body;
    }
    case 'terminal':return rectangle(0,0,128,128,ink)+bevel(5,5,118,118,6,5,'071510',-34)+
      line('M21 24L37 37L21 50 M45 48H66 M21 66H78 M85 66H102 M21 84H46 M52 84H69 M21 101H33','5ba969',6);
    default:throw Error(model);
  }
}

module.exports=collection(inputs,face=>{
  for(const [index,color]of jackets.entries()) {
    const prefix='cable'+index+'/';
    for(const [key,ports]of Object.entries(ends))face(prefix+'normal_'+key+'netcable','opaque',ctx=>
      ctx.use('composition/conductor')(color,stripes[index],ports));
    for(const advanced of [false,true])face(prefix+(advanced?'advanced_':'')+'connector','opaque',
      ctx=>contact(ctx,index,advanced));
  }
  for(const side of ['top','side','bottom'])face('machine_'+side,'opaque',
    ctx=>ctx.use('composition/rftools').housing(side));
  for(const model of ['controller','router','wireless_router']) {
    for(const error of [false,true])face('machine_'+model+(error?'_error':''),'opaque',
      (ctx,i)=>display(ctx,model,error,i));
  }
  for(const model of ['proxy','front_template','terminal'])face(model==='terminal'?model:'machine_'+model,
    'opaque',ctx=>display(ctx,model));
  face('connector_side','opaque',ctx=>ctx.use('composition/rftools').housing('top'));
  face('facade','opaque',ctx=>{
    const {turn,bevel}=ctx.use('core');
    return ctx.use('composition/rftools').housing('top')+
      [0,90,180,270].map(a=>turn(a,bevel(22,6,84,7,2,2,'3c4049',-18))).join('');
  });
  for(const [key,color]of Object.entries({antenna:'858789',antenna_dish:'dfdedd',netcable:'085784'}))
    face(key,'opaque',ctx=>ctx.use('composition/rftools').sheet(color));
});

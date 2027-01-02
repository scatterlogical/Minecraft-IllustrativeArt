'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
const digits=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc',
  'abcdefg','abcdfg','abcefg','cdefg','adef','bcdeg','adefg','aefg'];
function paint(name,k){
  const {ink,iron,fill,r,repeat,spin,pen,panel,shade}=k;
  const dyes=k.use('workshop-dyes');
  const part=name.split('rubrometer_')[1];
  if(part){
    if(part==='side')return fill('59505b')+repeat(6,j=>panel(0,j*8/3,16,2.45,'9c9997',.32));
    if(part==='back')return fill(ink)+k.rim(iron)+k.screws('b26544')+
      repeat(4,j=>spin(j*90,8,8,pen('M8 8V4L5 1','bf4331',1.26)))+k.port(8,8,4,iron,'ef3121');
    let body=fill('140f1d')+k.rim('353044',1.24)+k.screws('8b7574',.85,.4);
    const bars=[[8,2.5,0],[12,5.25,90],[12,10.75,90],[8,13.5,0],[4,10.75,90],[4,5.25,90],[8,8,0]];
    bars.forEach(([x,y,angle],j)=>{
      const on=digits[+part].includes('abcdefg'[j]),a=angle?2.45:3.87;
      body+=k.move(x,y,spin(angle,0,0,k.p([[-a,0],[.82-a,-.88],[a-.82,-.88],[a,0],[a-.82,.88],
        [.82-a,.88]],on?'f62b24':'45172a')+(on?r(1-a,-.61,2*a-2,.42,'ffaf66'):'')));
    });
    return body+k.gleam(2,1.36,8,13.3,.065);
  }
  if(name.includes('network_cable')||name.includes('cable_operator')){
    const c=dyes[name.replace('_network_cable','')],colors=c?[c,c,c,c]:['476ec3','5d9635','ce4933','f8bf36'];
    if(!c)return fill(ink)+repeat(3,j=>panel(0,6+2*j,16,2,colors[j],.31)+
      panel(5+j*2,0,2,6,colors[j],.31))+repeat(4,j=>panel(0,12+j,16,1,colors[j%3],.16));
    const cord=repeat(4,j=>panel(6+j,0,1,16,colors[j],.17));
    return fill(c||ink)+cord+spin(90,8,8,cord)+panel(6,6,4,4,c||'545061',.57)+panel(10,3,6,3,c||iron,.38);
  }
  if(name.startsWith('placeholder')){
    const dir=name.slice(12);
    const color={up:'81e5c1',down:'eb4441',north:'8575ff',south:'ede640',east:'40d568',west:'bc52d5',
      in:'189bf8',out:'af7070',blank:'b3a999',thonk:'ffd460'}[dir];
    if(!color)throw Error(name);
    const glyph={north:'M4 13V3L12 13V3',south:'M12 3H6L4 5V7L12 9V11L10 13H4',east:'M12 3H4V13H12M4 8H10',
      west:'M2 3L5 13L8 7L11 13L14 3',up:'M4 3V11L6 13H10L12 11V3',down:'M4 3V13H9L12 10V6L9 3Z',
      in:'M2 4H6M4 4V12M2 12H6M8 12V4L14 12V4',out:'M1 5H4V11H1ZM6 5V11H9V5M11 5H15M13 5V11'};
    if(dir==='blank')return fill('414043');
    if(dir==='thonk')return fill('414043')+k.disk(8,8,6,color,10)+pen('M4 5H6M9 6H11M5 10L11 9',ink,1.1);
    return fill('414043')+pen(glyph[dir],color,1.42);
  }
  if(name.endsWith('_symbol'))return fill('b5aba2')+r(0,0,16,6,'e0d2bc');
  if(name==='plate_overlay')return k.stone('a69f9c',9);
  if(name==='plate_torch')return fill('b67752')+panel(0,0,2,2,'ffd5a5')+k.bauble(1,1,.84,'fff6ca',true);
  if(name==='redwire_post_rod')return fill('77737b')+panel(6,0,4,16,iron);
  if(name.endsWith('overlay')||name==='red_alloy_wire'){
    return fill('d70c09')+repeat(2,j=>spin(90*j,8,8,r(7.24,0,.46,16,'ff4d30')+r(8.57,0,.43,16,'a60000')));
  }
  throw Error(name);
}

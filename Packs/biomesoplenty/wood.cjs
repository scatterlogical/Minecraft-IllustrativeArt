'use strict';
const paint=require('./paint.cjs');
// Bark, heartwood and grain direction. End spirals share the centre and pitch on both stripping states.
const hardwood={
  dead:['4e4233','91877b',35],empyreal:['bebda6','82578d',44],fir:['60513b','b6a682',15],
  hellbark:['63595b','39272a',9],jacaranda:['8c6b5e','ded5e2',34],magic:['76798c','4770bb',28],
  mahogany:['644237','b96f86',5],maple:['473424','916c4c',13],palm:['735129','c8893e',42],
  pine:['7f523e','827c39',81],redwood:['663317','bc322d',7],umbran:['242136','454669',25],
  willow:['4f532c','9aa875',16]
};

function log(ctx,species,part) {
  const [bark,color,seed]=hardwood[species];
  const timber=ctx.use('timber');
  const {rectangle,polygon,shade,disk,move,group,mask,spiral}=paint(ctx);
  const stripped=part.startsWith('stripped');
  if(part==='planks')return timber({seed,color,boards:2,grain:2,depth:17,groove:6});
  if(part.endsWith('top')) {
    const end=timber({seed,color,endgrain:true,depth:19,turns:4.2+seed%7*0.15,bend:1});
    if(!stripped)return end;
    const enlarged=group('translate(-21 -21) scale(1.33)',end);
    return enlarged+rectangle(0,0,128,128,color,0.15);
  }
  const crosswise=!stripped&&['hellbark','palm','magic'].includes(species);
  const wood=stripped?color:bark;
  let body=timber({color:wood,bark:true,angle:crosswise?0:90,seed,grain:stripped?0:1,boards:crosswise?5:6,
    depth:stripped?11:19,bend:stripped?0.83:1});
  if(part==='log_knot') {
    body+=polygon([[56,16],[80,64],[64,112],[38,75]],shade(wood,-23))+
      move(58,69,group('scale(0.82 1.21)',disk(0,0,24,wood,8,32)+spiral(0,0,21,21,2.6,10,shade(wood,-32))));
  }
  if(part==='log_holes')for(const [x,y,r] of [[39,51,13],[84,86,21],[79,29,7]]) {
    body+=disk(x,y,r,wood,7,-38)+disk(x,y-2,r*0.68,'0c0815',7,-10,2);
  }
  return body;
}

function joinery(ctx,species,part) {
  const trap=part==='trapdoor',height=trap?128:256;
  const [,color,seed]=hardwood[species];
  const {polygon,shade,move,group,rectangle,path,bevel,bolt,regular,outline,disk,mask,cane,spiral}=paint(ctx);
  const trim=shade(color,-27),light=shade(color,24);
  const panel=ctx.use('timber')({color,boards:5,grain:1,depth:12,groove:3,angle:90,seed});
  let wood=panel+(trap?'':move(0,128,panel)),inside='',holes='';
  const bar=(x,y,w,h,tone=color)=>bevel(x,y,w,h,1,Math.min(3,w/3,h/3),tone,25);
  const line=(points,width,tone)=>cane(points,width,tone,0.08);
  const rail=(x,y,w,h)=>bar(x,y,w,14,trim)+bar(x,y+h-14,w,14,trim)+bar(x,y,14,h,trim)+bar(x+w-14,y,14,h,trim);
  const centre=height/2;
  if(['mahogany','willow','palm','jacaranda','dead'].includes(species)) {
    const q=species==='jacaranda'?28:24,b=128-q,v=height-q;
    holes='M'+q+' '+q+'H'+b+'V'+v+'H'+q+'Z';
    wood+=rail(q-9,q-9,146-2*q,height+18-2*q);
    if(species==='jacaranda') {
      const glass='abe0eb';
      inside+=bar(q,q,b-q,5,glass)+bar(q,q,5,v-q,glass)+bar(b-5,q,5,v-q,glass)+bar(q,v-5,b-q,5,glass);
      inside+=polygon([[37,49],[43,38],[56,34],[50,40],[43,44]],'fffaff')+
        polygon([[87,v-20],[91,v-31],[92,v-22],[81,v-12]],'fffaff');
    } else if(species==='dead') {
      // Broken forked limbs are the grille, with no sash behind them.
      inside+=line([[23,v],[51,v-18],[67,centre+8],[49,q+38],[48,q+11],[26,q]],12,trim)+
        line([[104,v],[76,centre+18],[82,q+42],[94,q]],11,trim)+
        line([[23,centre+12],[61,centre-19],[90,q+14],[106,q]],10,color)+
        line([[51,centre-13],[75,centre+11],[104,centre+4]],9,trim);
      if(!trap) {
        inside+=line([[22,200],[44,177],[85,180],[103,150]],15,trim)+
          line([[43,177],[34,135],[56,95]],13,color)+line([[68,176],[65,199],[89,219]],9,color)+
          line([[39,197],[66,204],[67,232]],15,trim);
      }
    } else if(species==='mahogany') {
      for(const x of [35,59,83])inside+=bar(x,q,10,v-q,'e8baa6');
      for(let y=q+10;y<v-5;y+=31)inside+=bar(q,y,b-q,8,'ffdfcc');
    } else {
      let mesh='';
      const step=species==='willow'?23:32;
      for(let y=q-90;y<v+90;y+=step)for(const d of [-1,1]) {
        mesh+=line([[q-4,y],[b+4,y+d*88]],species==='willow'?6:7,color);
      }
      inside=mask(mesh,holes,'lattice');
      if(species==='willow')for(const x of [38,76])inside+=bar(x,q,11,centre-q+9,trim);
    }
  } else if(species==='magic') {
    const w=trap?23:43,h=trap?29:100;
    const diamond=[[64,centre-h],[64+w,centre-h*0.36],[64+w,centre+h*0.36],[64,centre+h],
      [64-w,centre+h*0.36],[64-w,centre-h*0.36]];
    holes=outline(diamond);
    const border=diamond.map(([x,y])=>[64+(x-64)*1.09,centre+(y-centre)*1.09]);
    wood+=polygon(border,trim);
    for(const side of [-1,1])for(const d of [-1,1]) {
      const tint=side*d===1?'639cdb':'ed78a3';
      const point=(x,y)=>[64+w*side*x,centre+h*d*y];
      const shape=polygon([point(0,0),point(0,1),point(1,0.36),point(1,0)],tint,163/255);
      inside+=mask(shape,'M0 0H128V'+height+'H0Z '+outline([point(0.27,0.29),point(0.8,0.09),point(0.8,0.35)]),
        'pane'+(side+1)+(d+1));
      inside+=polygon([point(0.27,0.29),point(0.8,0.09),point(0.8,0.35)],tint,102/255);
    }
    inside+=bar(61,centre-h,6,h*2,trim)+bar(64-w,centre-3,w*2,6,trim);
    const gap=outline(regular(64,centre,trap?8:13,5));
    inside=mask(inside+disk(64,centre,trap?13:19,trim,5,27),'M0 0H128V'+height+'H0Z '+gap,'knot');
  } else if(species==='hellbark') {
    wood+=disk(64,64,44,'42282c',9,-28,9);
    holes=outline(regular(64,64,35,9));
    if(!trap)wood+=disk(64,187,39,'452529',9,-27,8)+spiral(64,187,27,24,2.5,8,'935a46');
  } else if(species==='umbran') {
    const hood=trap?61:76;
    for(const side of [-1,1]) {
      const eye=[[64+side*6,hood],[64+side*28,hood-27],[64+side*45,hood-29],[64+side*36,hood-4],
        [64+side*14,hood+12]];
      wood+=line([...eye,eye[0]],9,trim);
      holes+=outline(eye);
      if(!trap)holes+=outline([[64+side*9,155],[64+side*34,157],[64+side*19,183]]);
    }
    wood+=disk(64,hood+13,9,'8487b7',5,26);
  } else if(species==='pine') {
    wood+=bevel(19,19,90,height-38,5,8,'dfd698',28);
    for(const x of [35,83])wood+=bar(x,20,10,height-40,trim);
    for(let y=centre;y>=30;y-=48)wood+=bar(18,y-4,92,8,trim)+bar(18,height-y-4,92,8,trim);
  } else if(species==='fir') {
    for(const y of [26,height-34])wood+=bar(0,y,43,10,'424454')+bolt(36,y+5,5,'9b9681');
  } else if(species==='empyreal') {
    wood+=spiral(64,centre,40,centre*0.78,2.4,9,trim,0.3)+spiral(62,centre-5,40,centre*0.78,2.4,9,light,0.3);
  } else if(species==='redwood') {
    for(const y of trap?[0]:[0,128])for(const d of [0,1]) {
      wood+=line([[22,y+22+84*d],[106,y+106-84*d]],15,trim);
    }
  } else if(species==='maple') {
    for(let y=21;y<height-26;y+=28)wood+=bar(21,y,86,25);
  } else throw Error(species);
  wood+=rail(0,0,128,height);
  const metal=['dead','hellbark','fir','umbran'].includes(species)?'534952':'a88854';
  for(const y of [23,height-24])wood+=bar(0,y,19,11,metal)+bolt(10,y+5,4,shade(metal,14));
  wood+=bolt(114,centre+9,8,metal);
  const door=(holes?mask(wood,'M0 0H128V'+height+'H0Z '+holes):wood)+inside;
  return part==='door_bottom'?move(0,-128,door):door;
}
module.exports={hardwood,log,joinery};

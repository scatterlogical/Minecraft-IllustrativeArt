'use strict';

// Each point is [x, y, tick]. Segments interpolate spatially between successive arrivals.
// Neighbouring face terminals differ by one tick across the seam.
const paths={
  top:[
    [[12,0,8],[12,11,9],[21,20,10]],
    [[36,0,13],[36,14,14.6],[51,25,17.2],[51,44,20]]
  ],
  side:[
    [[22,46,3.8],[21,18,5],[12,10,6],[12,0,7]],
    [[53,55,4],[53,21,8],[36,12,10.8],[36,0,12]],
    [[51,97,9],[51,128,14]]
  ],
  bottom:[[[51,0,16],[51,29,18],[46,46,20]]]
};

function dim(color,ratio=0.45) {
  return color.replace(/../g,c=>Math.round(parseInt(c,16)*ratio).toString(16).padStart(2,'0'));
}

function trace(points,width,color,opacity=1) {
  const coords=points.map(([x,y])=>[+x.toFixed(2),+y.toFixed(2)].join(',')).join(' ');
  return '<polyline stroke="#'+color+'" points="'+coords+'" stroke-width="'+width+
    '" stroke-linejoin="bevel" fill="none" opacity="'+opacity+'"/>';
}

function interval(points,lo,hi) {
  let span=[];
  for(let i=1;i<points.length;i++) {
    const [x,y,t]=points[i-1],[u,v,s]=points[i];
    if(lo>=s||hi<=t)continue;
    const at=k=>[x+(u-x)*(k-t)/(s-t),y+(v-y)*(k-t)/(s-t)];
    if(!span.length)span.push(at(Math.max(lo,t)));
    span.push(at(Math.min(hi,s)));
  }
  return span;
}

function reflect({group},body) {
  return body+group('translate(128 0) scale(-1 1)',body);
}

function quarter({turn},body) {
  return body+turn(90,body)+turn(180,body)+turn(270,body);
}

function repeat(t,face,body) {
  const pair=reflect(t,body);
  return face==='side'?pair:quarter(t,pair);
}

function faceplate(t,face,color) {
  const {bevel,bolt,disk,polygon,rectangle,shade}=t;
  let back=rectangle(0,0,128,128,'24232b');
  let front='';
  if(face==='side') {
    const bezel=[[0,23],[23,23],[53,53],[75,53],[105,23],[128,23]];
    back+=bevel(0,0,128,128,9,5,'312f38',17)+bevel(5,60,118,57,9,7,'18171e',-15);
    back+=trace([[0,72],[11,72],[27,98],[101,98],[117,72],[128,72]],12,shade(color,-28))+
      trace([[0,72],[11,72],[27,98],[101,98],[117,72],[128,72]],5,color);
    front=trace(bezel,25,'120f17')+trace(bezel,19,'959296')+
      trace(bezel.map(([x,y])=>[x,y-4]),7,'d2d0cd')+
      polygon([[13,27],[24,27],[31,38],[23,33],[18,34]],'777783')+
      reflect(t,bolt(13,21,4.9,'777677')+bevel(0,106,42,22,4,4,'909093')+bolt(18,117,5,'646468'));
  } else {
    if(face==='bottom') {
      back+=quarter(t,bevel(0,0,44,44,6,6,'787779',29)+bevel(8,8,28,28,8,5,'46464a',-21)+bolt(22,22,7,'777779'));
    } else {
      back+=quarter(t,bevel(43,0,42,17,3,4,'414049',14)+
        polygon([[51,12],[61,7],[76,7],[73,11]],'595961'));
    }
    back+=bevel(29,29,70,70,13,7,'38383d',-18)+bevel(37,37,54,54,10,5,'232228',19);
    const via=face==='top'?44:46;
    back+=quarter(t,disk(via,via,9,'17151b',6,-15));
  }
  for(const path of paths[face])back+=repeat(t,face,trace(path,11,'110f15')+trace(path,7,dim(color)));
  if(face==='top')back+=quarter(t,disk(20,20,8,'1a161b',6,-15)+disk(20,20,6,dim(color,0.66),6,12));
  if(face!=='side')back+=disk(64,64,17,'393639',6,-12)+disk(64,64,12,'454249',6,19);
  else back+=bevel(44,45,40,38,7,4,'19171e',-20)+disk(64,64,12,'484750',6,15);
  return {back,front};
}

function pulse(t,face,hue,tick) {
  const {shade,disk}=t;
  if(face==='side'&&(tick===0||tick>=17))return '';
  const light=shade(hue,63);
  let body='';
  for(const path of paths[face]) {
    const tail=face==='side'&&path.at(-1)[2]===14?2.85:3.72;
    for(const [radius,width,dye] of [[tail,7,dim(hue,0.78)],[2.18,7,hue],[1.06,5,light]]) {
      const span=interval(path,tick-radius,tick+radius);
      if(span.length)body+=trace(span,width,dye);
    }
  }
  body=repeat(t,face,body);
  if(face==='top'&&tick>=7&&tick<=11)body+=quarter(t,disk(20,20,6,shade(hue,76-29*Math.abs(9-tick)),6,21));
  if(face!=='side'&&tick>=17) {
    const arrival=shade(hue,87-31*Math.abs(20-tick));
    const via=face==='top'?45:46;
    body+=quarter(t,disk(via,via,6,arrival,6,21));
  }
  return body;
}

module.exports=function circuit(context,face,color) {
  const t={...context.use('core'),...context.use('hardware')};
  const {back,front}=faceplate(t,face,color);
  const rows=Array.from({length:24},(_,tick)=>[back+pulse(t,face,color,tick)+front]);
  return {...context.sheet(rows),mcmeta:{animation:{frametime:1}}};
};

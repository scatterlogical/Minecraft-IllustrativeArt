// Draw on the model's native UV grid. A 64-unit page exports at 128 or 64 pixels.
const group=(t,body)=>'<g transform="'+t+'">'+body+'</g>'
const at=(x,y,body)=>group('translate('+x+' '+y+')',body)
const scale=(x,y,body)=>group('scale('+x+' '+y+')',body)
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const path=(color,d)=>'<path d="'+d+'" fill="'+color+'"/>'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const mix=(a,b,t)=>'#'+repeat(3,i=>{
 const byte=s=>parseInt(s.slice(i*2+1,i*2+3),16)
 return Math.round(byte(a)*(1-t)+byte(b)*t).toString(16).padStart(2,'0')
})
const ramp=c=>[mix(c,'#120f22',.83),mix(c,'#241530',.55),mix(c,'#351e3b',.25),c,
 mix(c,'#fff4df',.34),mix(c,'#fffce6',.78)]
const sheet=(body,height=64,width=64)=>({body:scale(128/width,128/width,body),w:128,h:128*height/width})
// Box unwrap order matches the model's side strip. Zero-depth planes need separate masks.
function cube(x,y,w,h,d,draw){
 const sides=[[d,0,w,d],[d+w,0,w,d],[0,d,d,h],[d,d,w,h],[d+w,d,d,h],[d*2+w,d,w,h]]
 return at(x,y,sides.map(([u,v,a,b],i)=>at(u,v,draw(i,a,b))).join(''))
}
function bevel(m,w,h){
 return rect(0,0,w,h,m[3])+scale(w,h,path(m[2],'M0 1L1 .24V1Z')+
  path(m[4],'M0 0H1L.12 .13 0 .76Z')+path(m[1],'M0 1L.94 .89 1 .2V1Z'))
}
module.exports={group,at,scale,rect,path,repeat,mix,ramp,sheet,cube,bevel}

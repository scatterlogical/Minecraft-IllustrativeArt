// Each key is a separate sprite. The mod owns the lifetime, frame selection and in-world tint.
const {at,path,repeat,ramp,group}=require('./surface.cjs')
const alpha=(v,svg)=>'<g opacity="'+v+'">'+svg+'</g>'
const turn=(r,svg)=>group('rotate('+r+')',svg)
const size=(v,svg)=>group('scale('+v+')',svg)
const stroke=(color,width,d)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+
 '" stroke-linejoin="round" stroke-linecap="round"/>'
const dot=(color,r)=>'<circle fill="'+color+'" r="'+r+'"/>'
const halo=(color,r)=>repeat(6,i=>alpha(.055+i*.03,dot(color,r*(1-i*.145))))
const loop=(color,r,w)=>'<circle fill="none" stroke="'+color+'" r="'+r+'" stroke-width="'+w+'"/>'
const star=(color,w)=>size(w,path(color,'M0 -49L7 -9 37 0 7 8 0 46 -6 9 -36 0 -7 -8Z'))
const white='#ffffff'
module.exports=(key,[kind,hex,index,count])=>{
 if(!/^[a-f0-9]{6}$/.test(hex)||!Number.isInteger(index)||index<0||index>=count)throw Error(key)
 const t=count>1?index/(count-1):.45
 const p=Math.sin(Math.PI*t),m=ramp('#'+hex),color=m[3],pale=hex==='ffffff'?white:m[5]
 const spokes=(n,r,fn)=>repeat(n,i=>turn(360*i/n,at(0,-r,fn(i))))
 const shard=path(color,'M-5 3L-3 -13 5 -5 4 7Z')+path(pale,'M-3 1L-2 -10 1 -4Z')
 const spark=halo(color,36)+star(color,1)+star(pale,.71)
 const fade=1-.7*t,radius=12+41*t
 const ring=loop(color,radius,2+6*fade)+loop(pale,radius-2,2)
 const puff=(x,y,r)=>at(x,y,alpha(.29,dot(color,r))+alpha(.23,dot(pale,.7*r)))
 const wind=path(color,'M-57 7Q-18 -47 28 -23Q41 -16 41 -7Q20 -32 -22 -8Z')+
  path(pale,'M-42 -14Q0 -43 50 -8Q13 -31 -42 -14Z')
 const flake=stroke(color,5,'M0 0V-46M-10 -33L0 -23 10 -33')+stroke(pale,2,'M0 -3V-45')
 const motes=spokes(7,15+27*t,i=>size(.3+.11*(i%4),shard))
 const sprite=()=>{
  switch(kind){
   case 'glint':return turn(t*72,size(.25+.85*p,spark))
   case 'orb':return halo(color,47)+size(.47+.36*p,dot(color,26)+dot(pale,14))+turn(70*t,star(pale,.93))
   case 'snow':return turn(31*t,spokes(6,0,()=>flake)+loop(pale,13,3))
   case 'ice':return turn(40*t,spokes(6,15+24*t,i=>size(.6+.28*(i%3),shard))+star(pale,fade))
   case 'spore':return turn(103*t,spokes(5,24,()=>dot(color,8))+halo(color,28)+dot(pale,9))
   case 'smoke':return alpha(.92-.54*t,turn(t*38,puff(0,1,27)+
    spokes(5,13+10*t,i=>puff(i*2-5,0,16+(i*7)%11))))
   case 'flame':return turn(-9+18*t,halo(color,46)+
    path(m[2],'M-32 26L-36 -8 -22 0 -8 -55 13 -14 21 -31 36 7 23 38 -8 48Z')+
    path(color,'M-29 23L-21 4 -16 11 -6 -38 7 0 23 -13 26 16 13 37 -6 42Z')+
    at(0,21,size(.77+.2*p,path(pale,'M-16 10L-5 -32 5 -12 12 -19 14 6 3 19Z'))))
   case 'water':return at(0,(t-.5)*18,size(.78+.18*p,
    path(m[2],'M0 -51L28 -3 32 18 18 37 -4 42 -28 29 -31 3Z')+
    path(color,'M0 -43L26 3 26 20 9 32 -17 26 -25 7Z')+path(pale,'M-16 14L-18 2 -3 -24 -8 3Z')))
   case 'bubble':return alpha(fade,loop(color,26+t*18,4)+at(-12-13*t,-20-10*t,dot(pale,5))+
    (t>.55?spokes(8,radius,i=>size(.28*i/3,shard)):alpha(.2,dot(color,26+t*18))))
   case 'wind':return turn(135*t,wind+turn(180,wind))
   case 'ripple':return alpha(fade,ring+turn(t*55,spokes(6,radius,i=>size(.28+.1*(i%2),shard))))
   case 'burst':return turn(24*t,alpha(fade,spokes(9,5+32*t,i=>size(.8+.2*(i%4),shard))+ring)+
    size(1.22-t,spark))
   case 'bolt':return turn(52*t,spokes(5,0,i=>{
    const d='M0 0L-5 -16 10 -29 '+(i%2?'-9':'3')+' -41 0 -56'
    return stroke(color,7,d)+stroke(pale,2,d)
   })+star(pale,.6))
   case 'sweep':return turn(-80+t*160,path(color,'M-54 20Q-42 -53 39 -34L56 -12Q-14 -47 -54 20Z')+
    path(pale,'M-47 0Q-12 -52 55 -14Q-11 -42 -47 0Z')+at(41,-21,star(pale,.44)))
   case 'wisp':return turn(t*148,halo(color,38)+path(color,'M-26 10Q-47 -14 19 -52Q-8 -17 24 6L9 36H-16Z')+
    path(pale,'M-9 28Q-22 9 0 -13L12 14 5 27Z'))
   case 'jet':return size(.95-.33*t,halo(color,54)+path(color,'M-28 -42L29 -42 21 12 13 -3 0 56 -8 26 -21 35Z')+
    path(pale,'M-17 -42H21L1 27Z'))
   case 'sheet':return turn(213*t,key.includes('streamer')?
    stroke(color,11,'M-26 -41L19 -17 -21 7 23 42'):path(color,'M-15 -36L20 -29 13 36 -22 27Z'))
   case 'leaf':return turn(110*t,path(color,'M-28 24L-37 -10 -14 -38 36 -47 27 -4 0 23Z')+
    stroke(m[2],4,'M-39 41L17 -25M-8 5L-15 -14M-2 -3H14'))
   case 'sigil':return turn(16*t,halo(color,55)+loop(color,47,3)+
    stroke(pale,5,key.includes('algiz')?'M0 34V-33M-25 -23L0 -1 25 -23':
     key.includes('desert')?'M-26 7L0 -28 25 7 0 31ZM-16 6H18':'M0 -30L25 7 -18 19 0 -30V33')+motes)
   case 'pulse':return at(0,12-24*t,stroke(color,7,'M-43 12L0 -18 43 12')+
    stroke(pale,4,'M-33 24L0 0 33 24'))
   default:throw Error('Unknown effect '+key)
  }
 }
 return at(64,64,sprite())
}

module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, heart, belt, pulse, paint:p, rot, plate, arrow, place, stroke}=f
 const {s, b, l, r, y, q, u, h}=f.c
 const bow=draw=>pulse(4,(i,phase)=>{
  const line='M35 12L'+(33-draw*9)+' 64 35 116'
  return rot(35,stroke(line,y[0],5)+stroke(line,q[5],2)+
   p(r,[[3,'M29 10L54 11 86 33 106 63 88 95 54 117 29 118 49 98 73 85 86 63 72 43 49 29Z',4],
    [5,'M35 13L52 14 82 35 56 25Z'],[1,'M87 67L100 63 85 91 44 112 70 91Z']])+
   (draw?plate(h,32-draw*9,61,82,6,2)+arrow(s,111-draw*9,64,.47):'')+
   place(74,42,42,heart(r))+spark(b,95,55,.29+.11*phase))
 })
 const art={
  'item/blue_heartpulse_belt':()=>
   belt(u),
  'item/green_heartpulse_belt':()=>
   belt(l),
  'item/red_heartpulse_belt':()=>
   belt(r),
  'item/vigor_bow':()=>
   bow(0),
  'item/vigor_bow_pulling_0':()=>
   bow(1),
  'item/vigor_bow_pulling_1':()=>
   bow(2),
  'item/vigor_bow_pulling_2':()=>
   bow(3),
  'item/yellow_heartpulse_belt':()=>
   belt(b),
 }
 return key=>art[key]?.()
}

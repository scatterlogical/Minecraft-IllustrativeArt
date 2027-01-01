module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {terminal, filter, pulse, plate, arrow, alpha, neutral, grid}=f
 const {s, t, v, y, d, g}=f.c

 const art={
  'item/wireless_requester_terminal':()=>
   filter(v,arrow(g,64,64,1.4)),
  'part/requester_terminal':()=>
   terminal(d,grid(37,37,3,3)),
  'part/requester_terminal_bright':()=>
   neutral(alpha(1,plate(y,23,23,82,62,5,true))),
  'part/requester_terminal_dark':()=>
   neutral(alpha(0.24,plate(y,23,23,82,62,5,true))),
  'part/requester_terminal_medium':()=>
   neutral(alpha(0.58,plate(y,23,23,82,62,5,true))),
 }
 return key=>art[key]?.()
}

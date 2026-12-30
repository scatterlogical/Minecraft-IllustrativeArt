module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {plate,fill,frame,four,ramp,repeat,rot,at,group,path,paint,gem,slab,ring,glass,alpha,match,dyes,
  color,pave,repeatGrid,gear,pin,flange,vent,inset,boards}=f
 const hues={azur:'60c2f3',bitt:'383342',cray:'aaa4aa',fort:'545463',glaxx:'89cdda',iszm:'d4cbc8',
  jelt:'f3bc25',korp:'646778',kryp:'8fce42',lair:'858591',lave:'ee7527',mint:'559f8e',myst:'8057b5',
  reds:'be3332',reed:'538541',roen:'a66e65',sols:'eacf96',sync:'168d9b',tank:'73747e',vect:'f3e9db',
  vena:'c08cbf',zane:'e7ecf2',zech:'804d36',zest:'c76430',zeta:'8c898d',zion:'dedda1',zkul:'242233',
  zoea:'3949a9',zome:'c750b4',zone:'a81d2b',zorg:'ed8aa0',ztyl:'778798',zyth:'b15d4c'}
 return key=>{
  const [,kind,id]=key.split('/')
  if(kind==='xtone_tile')return slab(f.c.s)+inset(f.c.d)+rot(45,plate(f.c.t,35,35,58,58,7))
  if(kind==='lamp_flat'){
   if(id==='lamp_down')return vent(f.c.d)
   if(id==='lamp_side')return boards(f.c.s,4)
   return slab(f.c.d)+plate(id.endsWith('off')?f.c.h:f.c.a,11,11,106,106,10)
  }
  if(kind==='agon'){
   const m=color(dyes,key)
   return fill(m,3)+frame(m)+four(path(m,4,'M14 52V14H77L48 19 23 26Z'))+four(pin(18,18,.62))
  }
  const m=ramp(hues[kind])
  const grille=repeat(6,i=>plate(m,16,14+i*17,96,13,3,true))
  const rail=plate(m,0,0,128,12,3)
  const mesh=repeatGrid(4,4,i=>plate(m,0,0,32,32,5)+gem(m,16,16,.53))
  const diagonal=repeat(9,i=>at(32*i-128,0,paint(m,[
   [2,'M0 0H20L148 128H128Z',2],[4,'M1 0H6L134 128H129Z']])))
  const outer=slab(m)
  const panel=outer+inset(m,13)
  const styles=[
   ()=>panel+four(plate(m,47,3,34,6,2)),
   ()=>outer+grille,
   ()=>fill(m,1)+repeatGrid(2,2,i=>plate(m,0,0,64,64,7)+plate(m,8,8,48,48,4,true)),
   ()=>pave(m,'running_bond'),
   ()=>panel+flange(m,64,64,.84)+gear(m,64,64,.76),
   ()=>pave(m,'honeycomb_paving'),
   ()=>outer+four(path(m,1,'M0 18L38 56H57L11 9Z'))+rot(45,plate(m,32,32,64,64,6)),
   ()=>pave(m,'windmill_weave'),
   ()=>pave(m,'square_paving'),
   ()=>fill(m,3)+diagonal,
   ()=>fill(m,1)+mesh,
   ()=>fill(m,3)+four(rail)+four(plate(m,56,8,16,45,4,true))+gem(m,64,64,1.17),
   ()=>pave(m,'diamond_paving'),
   ()=>panel+rot(90,grille)+four(pin(14,14,.67)),
   ()=>pave(m,'flagstone'),
   ()=>panel+plate(m,23,23,82,82,15)+four(gem(m,64,34,.57))+ring(m,64,64,.62)
  ]
  const detail=styles[Number(id)]()
  if(kind==='glaxx')return glass(m)+alpha(.28,detail)
  return detail
 }
}

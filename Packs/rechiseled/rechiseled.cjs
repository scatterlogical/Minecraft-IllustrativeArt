module.exports=(kit,paths)=>{
  const f=require('./fittings.cjs')(kit)
  const {paint:p,group:g,at,rot,repeat,path,fill,pin,ramp,gear,gem,ring,plate,four,board,boards,alpha,
    brass,steel,leaf,tile,timber,wood,clip}=f
  const out={}
  const controls=require('./rechiseledScreen.cjs')(f)
  for(const key of paths){
    const [category,k]=key.split('/')
    if(category==='screen'){out[key]=controls[k];continue}
    if(k==='chisel'){
      out[key]=tile(rot(45,p(steel,[
        [2,'M50 10H78V28L74 38V87L79 102 73 123H55L49 102 54 87V38L50 28Z',4],
        [4,'M53 11H74L58 21 60 76 56 83V35Z'],[5,'M53 12H75L54 16Z'],
        [1,'M66 41L73 30V84L78 101 70 119H67Z'],[5,'M50 102L67 108 73 121H55Z']
      ])+plate(wood,49,34,30,49,4)+repeat(4,i=>rot(-8,plate(brass,47,34+14*i,34,6,2),64,37+14*i))))
      continue
    }
    throw Error('Unexpected menu or item '+key)
  }
  return out
}

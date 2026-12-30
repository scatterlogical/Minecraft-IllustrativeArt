module.exports=kit=>{
 const {dyes,color,fill,plate,path,four,gem}=require('../../Workshop/finishes.cjs')(kit)
 return key=>{
  const m=color(dyes,key)
  return fill(m,2)+plate(m,0,0,128,128,9)+plate(m,7,7,114,114,10,true)+
   plate(m,12,12,104,104,8)+four(path(m,4,'M18 40V19H96L47 26 27 31Z'))+
   four(gem(m,64,27,.28))+path(m,4,'M38 64L64 38 90 64 64 90Z')+gem(m,64,64,.9)
 }
}

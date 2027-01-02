'use strict';
const {strip}=require('./pose-strip.cjs');
const fs=require('node:fs');
const [dir,file]=process.argv.slice(2);
const roots=['stock','128','64'].map(key=>dir+'/'+key);
const poses=[];
for(const type of ['energy','fluid','gas','item','universal']) {
  const name=type+'_pipe';
  const {multipart}=JSON.parse(fs.readFileSync(roots[0]+'/pipez/blockstates/'+name+'.json'));
  function pipe(directions,offset) {
    return multipart.filter(p=>!p.when||directions.includes(Object.keys(p.when)[0])).map(p=>({...p.apply,offset}));
  }
  poses.push([...pipe(['west','east']),...pipe(['west','east'],[16,0,0])]);
  poses.push([...pipe(['up','north']),{model:'pipez:block/'+name+'_extract'}]);
  poses.push(multipart.map(p=>p.apply));
}
for(let i=0;i<poses.length;i+=3)strip(roots,poses.slice(i,i+3),file+i+'.png',137);

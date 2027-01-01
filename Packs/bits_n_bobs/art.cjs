'use strict';
module.exports=kit=>{
  const f=require('../../Workshop/flight.cjs')(kit);
  const {d,h}=f.c;
  return key=>{
    if(key==='item/cookie_dough')return f.round(h,64,64,1.13)+f.spin(5,f.gem(d,64,37,.48))+f.gem(d,64,64,.63);
    throw Error(key);
  };
};

'use strict';
// Rain has dedicated particle and environment records. No inventory or block fallback.
module.exports=()=>key=>{throw Error('Unregistered override '+key);};
